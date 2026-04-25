"use client";

import { useMemo, useState } from "react";
import {
  FileText,
  Users,
  ClipboardList,
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  CircleAlert,
  HelpCircle,
  CheckCircle2,
  Printer,
} from "lucide-react";
import ReadAloudButton from "./ReadAloudButton";
import FieldFeedback from "./FieldFeedback";
import { localeForLanguage, serializeAnalysisForSpeech } from "@/lib/speech";

function InfoCard({ icon: Icon, title, children, color = "primary" }) {
  const colors = {
    primary: "bg-primary-50 border-primary-200 text-primary-700",
    success: "bg-emerald-50 border-emerald-200 text-emerald-700",
    warning: "bg-amber-50 border-amber-200 text-amber-700",
    blue: "bg-blue-50 border-blue-200 text-blue-700",
  };

  return (
    <div className={`rounded-xl border p-4 ${colors[color]} animate-fade-in print:break-inside-avoid`}>
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4 flex-shrink-0" />
        <h3 className="font-semibold text-sm">{title}</h3>
      </div>
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
}

function FieldCard({ field, index, analysisId, sectionName }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden print:break-inside-avoid">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 transition-colors cursor-pointer print:cursor-default"
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-primary-600 bg-primary-50 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
            {index}
          </span>
          <span className="text-sm font-medium text-gray-900">
            {field.fieldName}
          </span>
        </div>
        <span className="print:hidden">
          {expanded ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </span>
      </button>

      <div
        className={`${expanded ? "block" : "hidden"} print:block px-4 pb-4 space-y-3 border-t border-gray-100 pt-3 animate-fade-in`}
      >
        <p className="text-sm text-gray-700 leading-relaxed">
          {field.explanation}
        </p>

        {field.tips && (
          <div className="flex gap-2 text-sm text-blue-700 bg-blue-50 rounded-lg p-2.5">
            <Lightbulb className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{field.tips}</span>
          </div>
        )}

        {field.commonMistakes && (
          <div className="flex gap-2 text-sm text-amber-700 bg-amber-50 rounded-lg p-2.5">
            <CircleAlert className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{field.commonMistakes}</span>
          </div>
        )}

        {analysisId && (
          <div className="flex justify-end pt-1">
            <FieldFeedback
              analysisId={analysisId}
              sectionName={sectionName}
              fieldName={field.fieldName}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function SectionBlock({ section, sectionIndex, analysisId }) {
  const [expanded, setExpanded] = useState(sectionIndex === 0);

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm animate-fade-in print:break-inside-avoid print:shadow-none">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors cursor-pointer print:cursor-default"
        aria-expanded={expanded}
      >
        <h3 className="font-semibold text-gray-900">{section.sectionName}</h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">
            {section.fields.length} field{section.fields.length !== 1 ? "s" : ""}
          </span>
          <span className="print:hidden">
            {expanded ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </span>
        </div>
      </button>

      <div
        className={`${expanded ? "block" : "hidden"} print:block px-5 pb-5 space-y-2 border-t border-gray-100 pt-4`}
      >
        {section.fields.map((field, i) => (
          <FieldCard
            key={i}
            field={field}
            index={i + 1}
            analysisId={analysisId}
            sectionName={section.sectionName}
          />
        ))}
      </div>
    </div>
  );
}

export default function FormAnalysis({ analysis, language = "English" }) {
  const speechText = useMemo(() => serializeAnalysisForSpeech(analysis), [analysis]);

  if (!analysis) return null;

  const handlePrint = () => {
    if (typeof window !== "undefined") window.print();
  };

  return (
    <div
      lang={localeForLanguage(language)}
      className="space-y-4 animate-fade-in print:space-y-3"
      data-print-root
    >
      <div className="flex items-center justify-end gap-2 print:hidden">
        <ReadAloudButton text={speechText} language={language} />
        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors cursor-pointer"
          aria-label="Print this guide or save as PDF"
        >
          <Printer className="w-3.5 h-3.5" /> Print / Save PDF
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm print:break-inside-avoid print:shadow-none">
        <div className="flex items-start gap-3">
          <div className="bg-primary-100 text-primary-600 p-2 rounded-lg print:hidden">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900 print:text-2xl">
              {analysis.formName}
            </h2>
            <p className="text-sm text-gray-500">
              {[analysis.formCode, analysis.agency, analysis.country]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </div>
        </div>
        <p className="mt-3 text-sm text-gray-700 leading-relaxed">
          {analysis.purpose}
        </p>
      </div>

      <InfoCard icon={Users} title="Who needs this form?" color="blue">
        <p>{analysis.whoNeedsThis}</p>
      </InfoCard>

      <InfoCard icon={ClipboardList} title="What you'll need" color="success">
        <ul className="space-y-1.5">
          {analysis.whatYouNeed?.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </InfoCard>

      {analysis.importantNotes?.length > 0 && (
        <InfoCard icon={AlertTriangle} title="Important" color="warning">
          <ul className="space-y-1.5">
            {analysis.importantNotes.map((note, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-amber-500 mt-0.5">⚠</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </InfoCard>
      )}

      <div className="space-y-3">
        <h3 className="text-base font-bold text-gray-900 flex items-center gap-2 px-1">
          <ClipboardList className="w-4 h-4" />
          Field-by-field guide
        </h3>
        {analysis.sections?.map((section, i) => (
          <SectionBlock
            key={i}
            section={section}
            sectionIndex={i}
            analysisId={analysis.analysisId}
          />
        ))}
      </div>

      {analysis.nextSteps && (
        <InfoCard icon={ArrowRight} title="What to do next" color="primary">
          <p>{analysis.nextSteps}</p>
        </InfoCard>
      )}

      {analysis.helpResources?.length > 0 && (
        <InfoCard icon={HelpCircle} title="Need help?" color="blue">
          <ul className="space-y-1.5">
            {analysis.helpResources.map((resource, i) => (
              <li key={i} className="flex items-start gap-2">
                <span>→</span>
                <span>{resource}</span>
              </li>
            ))}
          </ul>
        </InfoCard>
      )}
    </div>
  );
}
