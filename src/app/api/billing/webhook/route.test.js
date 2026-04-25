import { describe, it, expect, vi, beforeEach } from "vitest";

const constructEvent = vi.fn();
const subscriptionsRetrieve = vi.fn();

vi.mock("@/lib/stripe", () => ({
  stripe: {
    webhooks: { constructEvent },
    subscriptions: { retrieve: subscriptionsRetrieve },
  },
}));

const createServiceClientMock = vi.fn();
vi.mock("@/lib/supabase-server", () => ({
  createServiceClient: () => createServiceClientMock(),
}));

function chain(finalValue) {
  const handler = {};
  const passthrough = ["select", "eq", "update", "delete", "in", "match"];
  for (const method of passthrough) {
    handler[method] = vi.fn(() => handler);
  }
  handler.upsert = vi.fn(() => handler);
  handler.maybeSingle = vi.fn(() => Promise.resolve(finalValue));
  handler.single = vi.fn(() => Promise.resolve(finalValue));
  handler.then = (resolve, reject) =>
    Promise.resolve(finalValue).then(resolve, reject);
  return handler;
}

function makeSupabase(tableResults) {
  const tables = {};
  for (const [name, queues] of Object.entries(tableResults)) {
    tables[name] = Array.isArray(queues) ? [...queues] : [queues];
  }
  const calls = [];
  return {
    calls,
    from: vi.fn((name) => {
      calls.push(name);
      const queue = tables[name];
      if (!queue || queue.length === 0) {
        return chain({ data: null, error: null });
      }
      const next = queue.length > 1 ? queue.shift() : queue[0];
      return chain(next);
    }),
  };
}

function makeRequest(body = "{}", signature = "sig_123") {
  return {
    text: () => Promise.resolve(body),
    headers: { get: () => signature },
  };
}

describe("Stripe webhook POST", () => {
  beforeEach(() => {
    vi.resetModules();
    constructEvent.mockReset();
    subscriptionsRetrieve.mockReset();
    createServiceClientMock.mockReset();
    process.env.STRIPE_WEBHOOK_SECRET = "whsec_test";
  });

  it("rejects requests with an invalid Stripe signature", async () => {
    constructEvent.mockImplementation(() => {
      throw new Error("bad signature");
    });

    const { POST } = await import("./route.js");
    const res = await POST(makeRequest());
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toBe("Invalid signature");
  });

  it("returns 200 with deduped:true for an already-processed event", async () => {
    constructEvent.mockReturnValue({
      id: "evt_dup",
      type: "checkout.session.completed",
      data: { object: {} },
    });
    const supabase = makeSupabase({
      stripe_webhook_events: [
        { data: null, error: null }, // upsert returns null on conflict
        { data: { processed_at: new Date().toISOString() }, error: null },
      ],
    });
    createServiceClientMock.mockReturnValue(supabase);

    const { POST } = await import("./route.js");
    const res = await POST(makeRequest());

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toEqual({ received: true, deduped: true });
  });

  it("upserts a subscription on checkout.session.completed", async () => {
    constructEvent.mockReturnValue({
      id: "evt_new",
      type: "checkout.session.completed",
      data: {
        object: {
          metadata: { supabase_user_id: "user-42" },
          subscription: "sub_123",
        },
      },
    });
    subscriptionsRetrieve.mockResolvedValue({
      id: "sub_123",
      status: "active",
      customer: "cus_xyz",
      current_period_start: 1_700_000_000,
      current_period_end: 1_702_000_000,
      items: { data: [{ price: { id: "price_abc" } }] },
    });

    const subscriptionsTable = chain({ data: null, error: null });
    const eventsTable = chain({ data: { event_id: "evt_new" }, error: null });
    const supabase = {
      from: vi.fn((name) => {
        if (name === "stripe_webhook_events") return eventsTable;
        if (name === "subscriptions") return subscriptionsTable;
        return chain({ data: null, error: null });
      }),
    };
    createServiceClientMock.mockReturnValue(supabase);

    const { POST } = await import("./route.js");
    const res = await POST(makeRequest());

    expect(res.status).toBe(200);
    expect(subscriptionsRetrieve).toHaveBeenCalledWith("sub_123");
    expect(subscriptionsTable.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        user_id: "user-42",
        product: "clearform",
        tier: "pro",
        status: "active",
        stripe_subscription_id: "sub_123",
        stripe_customer_id: "cus_xyz",
        stripe_price_id: "price_abc",
      }),
      { onConflict: "user_id,product" }
    );
  });

  it("marks the subscription past_due on invoice.payment_failed", async () => {
    constructEvent.mockReturnValue({
      id: "evt_fail",
      type: "invoice.payment_failed",
      data: { object: { subscription: "sub_abc" } },
    });

    const subscriptionsTable = chain({ data: null, error: null });
    const eventsTable = chain({ data: { event_id: "evt_fail" }, error: null });
    const supabase = {
      from: vi.fn((name) => {
        if (name === "stripe_webhook_events") return eventsTable;
        if (name === "subscriptions") return subscriptionsTable;
        return chain({ data: null, error: null });
      }),
    };
    createServiceClientMock.mockReturnValue(supabase);

    const { POST } = await import("./route.js");
    const res = await POST(makeRequest());

    expect(res.status).toBe(200);
    expect(subscriptionsTable.update).toHaveBeenCalledWith({ status: "past_due" });
    expect(subscriptionsTable.eq).toHaveBeenCalledWith("stripe_subscription_id", "sub_abc");
  });

  it("cancels subs for a deleted customer", async () => {
    constructEvent.mockReturnValue({
      id: "evt_del",
      type: "customer.deleted",
      data: { object: { id: "cus_gone" } },
    });

    const subscriptionsTable = chain({ data: null, error: null });
    const eventsTable = chain({ data: { event_id: "evt_del" }, error: null });
    const supabase = {
      from: vi.fn((name) => {
        if (name === "stripe_webhook_events") return eventsTable;
        if (name === "subscriptions") return subscriptionsTable;
        return chain({ data: null, error: null });
      }),
    };
    createServiceClientMock.mockReturnValue(supabase);

    const { POST } = await import("./route.js");
    const res = await POST(makeRequest());

    expect(res.status).toBe(200);
    expect(subscriptionsTable.update).toHaveBeenCalledWith({ status: "canceled" });
    expect(subscriptionsTable.eq).toHaveBeenCalledWith("stripe_customer_id", "cus_gone");
  });

  it("returns 500 if the handler throws", async () => {
    constructEvent.mockReturnValue({
      id: "evt_boom",
      type: "checkout.session.completed",
      data: { object: { metadata: { supabase_user_id: "u" }, subscription: "s" } },
    });
    subscriptionsRetrieve.mockRejectedValue(new Error("stripe down"));

    const eventsTable = chain({ data: { event_id: "evt_boom" }, error: null });
    const supabase = {
      from: vi.fn((name) => {
        if (name === "stripe_webhook_events") return eventsTable;
        return chain({ data: null, error: null });
      }),
    };
    createServiceClientMock.mockReturnValue(supabase);

    const { POST } = await import("./route.js");
    const res = await POST(makeRequest());

    expect(res.status).toBe(500);
  });

  it("ignores unknown event types and still returns 200", async () => {
    constructEvent.mockReturnValue({
      id: "evt_unknown",
      type: "unicorn.event",
      data: { object: {} },
    });

    const eventsTable = chain({ data: { event_id: "evt_unknown" }, error: null });
    const supabase = {
      from: vi.fn((name) => {
        if (name === "stripe_webhook_events") return eventsTable;
        return chain({ data: null, error: null });
      }),
    };
    createServiceClientMock.mockReturnValue(supabase);

    const { POST } = await import("./route.js");
    const res = await POST(makeRequest());

    expect(res.status).toBe(200);
  });
});
