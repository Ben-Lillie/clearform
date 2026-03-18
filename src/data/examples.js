export const EXAMPLE_ANALYSES = [
  {
    id: "w4-tax-withholding",
    name: "W-4 Tax Withholding",
    country: "🇺🇸 United States",
    description: "Employee tax withholding certificate — filled out when starting a new job",
    analysis: {
      formName: "Form W-4 Employee's Withholding Certificate",
      formCode: "W-4",
      country: "United States",
      agency: "Internal Revenue Service (IRS)",
      purpose: "This form tells your employer how much federal income tax to take out of your paycheck. You fill it out when you start a new job or when your life situation changes (marriage, new baby, etc.).",
      whoNeedsThis: "Anyone starting a new job in the United States, or any employee who wants to change how much tax is taken from their paycheck.",
      whatYouNeed: [
        "Your Social Security Number (SSN)",
        "Your most recent pay stub (helpful but not required)",
        "Information about other jobs you or your spouse hold",
        "Estimated deductions if you plan to itemize on your tax return"
      ],
      sections: [
        {
          sectionName: "Step 1: Personal Information",
          fields: [
            {
              fieldName: "First name and middle initial",
              explanation: "Write your first name (and middle initial if you have one). This should match what's on your Social Security card.",
              tips: "Use your legal name, not a nickname.",
              commonMistakes: "Using a name that doesn't match your Social Security records can cause problems."
            },
            {
              fieldName: "Last name",
              explanation: "Write your family name / surname. Again, match your Social Security card.",
              tips: "If you recently changed your name (marriage, etc.), update your Social Security card first."
            },
            {
              fieldName: "Social Security number",
              explanation: "Your 9-digit Social Security Number (SSN). Format: XXX-XX-XXXX.",
              tips: "Double-check every digit — a wrong SSN can delay your tax refund.",
              commonMistakes: "Transposing digits is the most common error on this field."
            },
            {
              fieldName: "Address",
              explanation: "Your current home address where you receive mail.",
              tips: "Use the address where you'll file your tax return from."
            },
            {
              fieldName: "Filing status",
              explanation: "Check ONE box: Single (or Married filing separately), Married filing jointly, or Head of household. This affects how much tax is withheld.",
              tips: "Most married couples save money by choosing 'Married filing jointly'. Head of household is for unmarried people who pay more than half the cost of keeping up a home for a qualifying person.",
              commonMistakes: "Choosing the wrong filing status is common — if unsure, 'Single' withholds the most tax (safest if you're not sure)."
            }
          ]
        },
        {
          sectionName: "Step 2: Multiple Jobs or Spouse Works",
          fields: [
            {
              fieldName: "Multiple jobs checkbox",
              explanation: "Only complete this step if you (a) hold more than one job at the same time, OR (b) you're married filing jointly and your spouse also works. If this doesn't apply, skip to Step 3.",
              tips: "If both jobs pay roughly the same, you can just check the box in option (c). For more accuracy, use the IRS Tax Withholding Estimator at irs.gov.",
              commonMistakes: "Skipping this step when you have multiple jobs often leads to owing money at tax time."
            }
          ]
        },
        {
          sectionName: "Step 3: Claim Dependents",
          fields: [
            {
              fieldName: "Qualifying children under 17",
              explanation: "Multiply the number of children under 17 by $2,000 and write the total. For example, 2 children = $4,000.",
              tips: "The child must live with you for more than half the year and be under 17 at the end of the year."
            },
            {
              fieldName: "Other dependents",
              explanation: "Multiply the number of other dependents by $500 and write the total. Other dependents include children 17+ or qualifying relatives.",
              tips: "A qualifying relative generally must live with you and earn less than $5,050/year."
            }
          ]
        },
        {
          sectionName: "Step 4: Other Adjustments (optional)",
          fields: [
            {
              fieldName: "Other income",
              explanation: "Enter income you expect to receive this year that won't have tax withheld — like interest, dividends, or retirement income.",
              tips: "This helps prevent a surprise tax bill. Don't include income from jobs listed in Steps 1-2."
            },
            {
              fieldName: "Deductions",
              explanation: "If you expect to claim deductions other than the standard deduction, enter the amount here. This reduces your withholding.",
              tips: "Most people use the standard deduction ($14,600 for single, $29,200 for married filing jointly in 2024). Only fill this in if you'll itemize."
            },
            {
              fieldName: "Extra withholding",
              explanation: "Enter any additional amount you want taken out of each paycheck. This is useful if you've owed taxes in the past.",
              tips: "Even a small extra amount per paycheck (like $25) can prevent a tax bill in April."
            }
          ]
        },
        {
          sectionName: "Step 5: Sign Here",
          fields: [
            {
              fieldName: "Signature and date",
              explanation: "Sign your name and write today's date. Your employer cannot process the form without your signature.",
              tips: "Make sure the form is signed before giving it to your employer.",
              commonMistakes: "Forgetting to sign — unsigned forms will be returned to you."
            }
          ]
        }
      ],
      importantNotes: [
        "You do NOT send this form to the IRS — give it to your employer only.",
        "You can submit a new W-4 at any time if your situation changes.",
        "If you don't submit a W-4, your employer will withhold tax as if you're single with no adjustments (maximum withholding).",
        "This form is for federal tax only. Your state may have a separate withholding form."
      ],
      nextSteps: "Give the completed form to your employer's payroll or HR department. They'll adjust your tax withholding starting with your next paycheck. Keep a copy for your records.",
      helpResources: [
        "IRS Tax Withholding Estimator: https://www.irs.gov/individuals/tax-withholding-estimator",
        "IRS toll-free help: 1-800-829-1040",
        "Free tax preparation (VITA): https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers"
      ]
    }
  },
  {
    id: "uk-universal-credit",
    name: "Universal Credit Application",
    country: "🇬🇧 United Kingdom",
    description: "Benefits claim for housing, income, and living costs support",
    analysis: {
      formName: "Universal Credit Application",
      formCode: "UC1",
      country: "United Kingdom",
      agency: "Department for Work and Pensions (DWP)",
      purpose: "Universal Credit is a monthly payment to help with living costs if you're on a low income, out of work, or unable to work. It replaces several older benefits including Housing Benefit, Income Support, and Jobseeker's Allowance.",
      whoNeedsThis: "UK residents aged 18+ who are on a low income or out of work. You can claim whether you're employed, self-employed, or unemployed.",
      whatYouNeed: [
        "National Insurance number",
        "Bank, building society, or credit union account details",
        "Email address and phone number",
        "Details of your housing costs (rent amount, landlord info)",
        "Details of any savings or investments over £6,000",
        "Proof of identity (passport, driving licence, or other ID)",
        "Details of any income (wages, other benefits)",
        "Childcare costs if applicable"
      ],
      sections: [
        {
          sectionName: "About You",
          fields: [
            {
              fieldName: "Full name",
              explanation: "Your legal full name as it appears on your ID documents.",
              tips: "Use the exact name on your National Insurance records."
            },
            {
              fieldName: "Date of birth",
              explanation: "Your date of birth in DD/MM/YYYY format.",
              tips: "You must be at least 18 and under State Pension age to claim."
            },
            {
              fieldName: "National Insurance number",
              explanation: "Your NI number (format: AB 12 34 56 C). Find it on payslips, tax letters, or your personal tax account.",
              tips: "If you don't know your NI number, you can still start your claim. Call the National Insurance helpline: 0300 200 3500.",
              commonMistakes: "Don't confuse this with your NHS number — they're different."
            },
            {
              fieldName: "Immigration status",
              explanation: "Confirm you have the right to live and work in the UK. You'll need settled status, pre-settled status, or British/Irish citizenship.",
              tips: "If you have pre-settled status, you may still be eligible but should get advice from Citizens Advice first."
            }
          ]
        },
        {
          sectionName: "Your Housing",
          fields: [
            {
              fieldName: "Where you live",
              explanation: "Your current address. If you're homeless, you can still claim — use a care-of address or speak to your Jobcentre.",
              tips: "Your postcode determines which Jobcentre Plus you'll be assigned to."
            },
            {
              fieldName: "Rent or mortgage",
              explanation: "How much you pay and how often (weekly/monthly). Universal Credit can help with rent but NOT mortgage interest payments (that's a separate loan scheme).",
              commonMistakes: "Include service charges if they're part of your tenancy agreement, but not council tax."
            },
            {
              fieldName: "Landlord details",
              explanation: "Your landlord's name, address, and contact details. If you rent from a housing association or council, include their details.",
              tips: "UC housing payments are usually paid to you, not directly to your landlord, unless you request it."
            }
          ]
        },
        {
          sectionName: "Your Financial Situation",
          fields: [
            {
              fieldName: "Bank account details",
              explanation: "Sort code and account number where you want your UC paid. Must be a UK bank, building society, or credit union account.",
              tips: "If you don't have a bank account, your Jobcentre can help you open a basic bank account.",
              commonMistakes: "You cannot use someone else's account. The account must be in your name (or joint names if claiming as a couple)."
            },
            {
              fieldName: "Savings and investments",
              explanation: "Any savings, ISAs, premium bonds, shares, or property you own (other than your home). If over £16,000, you cannot claim UC. Between £6,000-£16,000, your payment will be reduced.",
              tips: "Be honest — DWP can check your bank accounts and will recover overpayments."
            },
            {
              fieldName: "Other income",
              explanation: "Any other money you receive: wages, self-employment income, other benefits, pensions, maintenance payments.",
              tips: "UC is calculated monthly. Report your income for each monthly assessment period through your online journal."
            }
          ]
        },
        {
          sectionName: "Your Circumstances",
          fields: [
            {
              fieldName: "Health conditions or disabilities",
              explanation: "Tell them about any physical or mental health conditions that affect your ability to work. You may need to provide a fit note (sick note) from your GP.",
              tips: "You may be referred for a Work Capability Assessment. This determines if you have limited capability for work, which increases your payment."
            },
            {
              fieldName: "Children and childcare",
              explanation: "Details of any children living with you, including their dates of birth. You may get extra UC for each child, plus help with childcare costs if you're working.",
              tips: "UC can cover up to 85% of childcare costs for registered childcare if you're working."
            },
            {
              fieldName: "Partner details",
              explanation: "If you live with a partner, you must make a joint claim. You'll both need to set up accounts and attend appointments.",
              commonMistakes: "If you live together as a couple, you cannot claim as a single person — this counts as fraud."
            }
          ]
        }
      ],
      importantNotes: [
        "Your first payment takes about 5 weeks. If you need money sooner, you can request an Advance Payment (which is repaid from future UC).",
        "You must accept a 'Claimant Commitment' — an agreement about what you'll do to find work or increase your earnings.",
        "Report ALL changes in circumstances through your online journal immediately (moving, new job, etc.).",
        "You'll have a regular Jobcentre appointment with a work coach.",
        "The benefit cap limits total benefits to £22,020/year (single) or £25,323/year (couples/families) outside London."
      ],
      nextSteps: "Apply online at gov.uk/apply-universal-credit. You'll need to verify your identity (online or at the Jobcentre), then attend an initial appointment at your local Jobcentre Plus within 7 days.",
      helpResources: [
        "Apply online: https://www.gov.uk/apply-universal-credit",
        "Universal Credit helpline: 0800 328 5644 (free, Mon-Fri 8am-6pm)",
        "Citizens Advice: https://www.citizensadvice.org.uk/benefits/universal-credit/",
        "Turn2us benefits calculator: https://www.turn2us.org.uk/benefits-calculator"
      ]
    }
  },
  {
    id: "us-i130-petition",
    name: "I-130 Family Immigration Petition",
    country: "🇺🇸 United States",
    description: "Petition to sponsor a relative for a US green card",
    analysis: {
      formName: "Form I-130 Petition for Alien Relative",
      formCode: "I-130",
      country: "United States",
      agency: "U.S. Citizenship and Immigration Services (USCIS)",
      purpose: "This form is used by a U.S. citizen or lawful permanent resident (green card holder) to establish a family relationship with a relative who wants to immigrate to the United States. It's the first step in the family-based green card process.",
      whoNeedsThis: "U.S. citizens or permanent residents who want to help a family member (spouse, parent, child, or sibling) get a green card to live permanently in the United States.",
      whatYouNeed: [
        "Your proof of U.S. citizenship or permanent residence (birth certificate, passport, naturalization certificate, or green card)",
        "Your relative's passport and birth certificate",
        "Marriage certificate (if petitioning for a spouse)",
        "Divorce decrees for any prior marriages (yours and your relative's)",
        "Passport-style photos of both you and your relative",
        "Filing fee: $535 (check current fee on USCIS website)",
        "Evidence of bona fide relationship (photos together, shared finances, communications)"
      ],
      sections: [
        {
          sectionName: "Part 1: Relationship",
          fields: [
            {
              fieldName: "Who are you filing for?",
              explanation: "Check the box that describes your relative: spouse, parent, brother/sister, or child. This determines the visa category and wait time.",
              tips: "Spouses and minor children of U.S. citizens have no wait time (immediate relatives). Other categories may have waits of several years.",
              commonMistakes: "Don't confuse 'child' (unmarried, under 21) with 'son/daughter' (married or over 21) — they're different visa categories with very different wait times."
            }
          ]
        },
        {
          sectionName: "Part 2: Information About You (Petitioner)",
          fields: [
            {
              fieldName: "Full legal name",
              explanation: "Your complete legal name exactly as it appears on your immigration or citizenship documents.",
              tips: "If your name has changed, include all previous names used."
            },
            {
              fieldName: "Alien Registration Number (A-Number)",
              explanation: "If you're a permanent resident, your A-Number is on your green card (format: A followed by 8-9 digits). U.S. citizens born in the U.S. usually don't have one.",
              tips: "Find this on your green card or any USCIS notices you've received."
            },
            {
              fieldName: "Date and place of birth",
              explanation: "Your date of birth and the city/country where you were born.",
              tips: "Must match your birth certificate or passport exactly."
            },
            {
              fieldName: "Current address",
              explanation: "Where you live right now. USCIS will send important notices to this address.",
              tips: "If you move, update your address with USCIS immediately using Form AR-11 or online."
            },
            {
              fieldName: "Marital status and history",
              explanation: "Your current marital status and information about ALL previous marriages, including dates and how they ended (divorce, death, annulment).",
              commonMistakes: "Failing to list ALL previous marriages is a common reason for denial. USCIS will check records."
            }
          ]
        },
        {
          sectionName: "Part 3: Information About Your Relative (Beneficiary)",
          fields: [
            {
              fieldName: "Full legal name",
              explanation: "Your relative's complete legal name as shown on their passport.",
              tips: "Ensure the name matches their passport exactly — inconsistencies cause delays."
            },
            {
              fieldName: "Date and place of birth",
              explanation: "Your relative's date of birth and city/country of birth.",
              tips: "Must match their birth certificate."
            },
            {
              fieldName: "Current address",
              explanation: "Where your relative currently lives, whether in the U.S. or abroad."
            },
            {
              fieldName: "Immigration status",
              explanation: "Your relative's current immigration status. If they're in the U.S., note their visa type. If abroad, write 'None' or their current visa status in their country."
            },
            {
              fieldName: "Marital history",
              explanation: "All previous marriages of your relative, with dates and how they ended."
            }
          ]
        },
        {
          sectionName: "Part 4: Additional Information",
          fields: [
            {
              fieldName: "Have you filed this petition before?",
              explanation: "Indicate if you've ever filed an I-130 for this person or anyone else before.",
              tips: "Be truthful — USCIS has records of all previous petitions."
            },
            {
              fieldName: "Supporting evidence",
              explanation: "Attach proof of your relationship: marriage certificate, birth certificates showing parent-child relationship, photos of you together, shared financial documents, etc.",
              tips: "For spouse petitions, include plenty of evidence your marriage is genuine: joint bank statements, lease/mortgage, photos from different occasions, travel records, etc.",
              commonMistakes: "Not providing enough evidence of a bona fide relationship is the #1 reason for Requests for Evidence (RFEs)."
            }
          ]
        }
      ],
      importantNotes: [
        "Filing fee is $535 (as of 2024). Check USCIS.gov for current fees.",
        "Processing time varies: 5-12+ months depending on the service center and category.",
        "The I-130 alone does NOT grant a green card. It only establishes the family relationship. Your relative will need further processing (consular interview or adjustment of status).",
        "If you're petitioning for a spouse you married while they were in removal proceedings, additional scrutiny applies.",
        "USCIS may request an interview to verify the relationship."
      ],
      nextSteps: "File Form I-130 with USCIS by mail or online at uscis.gov. After approval, the case moves to the National Visa Center (NVC) for further processing if your relative is abroad, or your relative can file Form I-485 (Adjustment of Status) if eligible and already in the U.S.",
      helpResources: [
        "USCIS website: https://www.uscis.gov/i-130",
        "USCIS Contact Center: 1-800-375-5283",
        "Free/low-cost legal help: https://www.immigrationadvocates.org/nonprofit/legaldirectory/",
        "Case status check: https://egov.uscis.gov/casestatus/"
      ]
    }
  },
  {
    id: "canada-pr-application",
    name: "Permanent Residence Application",
    country: "🇨🇦 Canada",
    description: "Application for Canadian permanent resident status through Express Entry",
    analysis: {
      formName: "Application for Permanent Residence — Express Entry",
      formCode: "IMM 5002",
      country: "Canada",
      agency: "Immigration, Refugees and Citizenship Canada (IRCC)",
      purpose: "This application is for people who have received an Invitation to Apply (ITA) through Canada's Express Entry system. It's the final step to become a Canadian permanent resident, allowing you to live and work anywhere in Canada permanently.",
      whoNeedsThis: "Foreign nationals who have received an Invitation to Apply through Express Entry (Federal Skilled Worker, Canadian Experience Class, or Federal Skilled Trades programs).",
      whatYouNeed: [
        "Valid passport (not expiring within 6 months)",
        "Language test results (IELTS or CELPIP for English, TEF or TCF for French)",
        "Educational Credential Assessment (ECA) for foreign education",
        "Proof of work experience (reference letters from employers)",
        "Police clearance certificates from every country you've lived 6+ months since age 18",
        "Medical exam results from a designated panel physician",
        "Proof of funds (bank statements showing settlement funds)",
        "Digital photos meeting IRCC specifications",
        "Processing fee: CAD $1,365 per adult"
      ],
      sections: [
        {
          sectionName: "Personal Details",
          fields: [
            {
              fieldName: "Full name",
              explanation: "Your name exactly as it appears on your passport. Include all given names and family name.",
              tips: "If your name uses non-Latin characters, include both the transliteration from your passport and the original script."
            },
            {
              fieldName: "UCI (Unique Client Identifier)",
              explanation: "Your IRCC client ID number. You received this when you created your Express Entry profile. Find it on any correspondence from IRCC.",
              tips: "Format is typically 8 or 10 digits."
            },
            {
              fieldName: "Country of citizenship",
              explanation: "The country (or countries) where you hold citizenship. List all if you have dual/multiple citizenship."
            },
            {
              fieldName: "Current country of residence",
              explanation: "Where you are living right now. Include your immigration status in that country."
            }
          ]
        },
        {
          sectionName: "Education History",
          fields: [
            {
              fieldName: "Highest level of education",
              explanation: "Your highest completed degree or diploma. You must have an Educational Credential Assessment (ECA) that shows your foreign credential is equivalent to a Canadian one.",
              tips: "Get your ECA from WES (World Education Services) — it's the most commonly accepted agency. Processing takes 4-6 weeks.",
              commonMistakes: "ECA reports expire after 5 years. Make sure yours is still valid when you submit."
            },
            {
              fieldName: "Education details",
              explanation: "List ALL post-secondary education: institution name, country, field of study, dates attended, and credential received.",
              tips: "Include any Canadian education separately — it earns extra CRS points."
            }
          ]
        },
        {
          sectionName: "Work Experience",
          fields: [
            {
              fieldName: "Employment history",
              explanation: "List all work experience from the last 10 years. Include: employer name, job title, NOC code, dates, hours per week, and main duties.",
              tips: "Your NOC (National Occupation Classification) code is critical — it must match your actual job duties, not just your job title. Check the NOC 2021 system at canada.ca.",
              commonMistakes: "Using the wrong NOC code is a very common mistake that can result in refusal. Verify duties match the NOC description."
            },
            {
              fieldName: "Reference letters",
              explanation: "Get a reference letter from each employer on company letterhead. It must include: your job title, duties, dates, hours worked per week, and salary.",
              tips: "If you can't get a letter from a past employer, provide an explanation and supporting documents (pay stubs, tax records, contracts)."
            }
          ]
        },
        {
          sectionName: "Language Ability",
          fields: [
            {
              fieldName: "Language test results",
              explanation: "Provide your IELTS General or CELPIP-General scores for English, and/or TEF/TCF scores for French. Scores must be less than 2 years old at time of ITA.",
              tips: "Higher language scores dramatically improve your CRS score. CLB 9+ in all abilities gives maximum points.",
              commonMistakes: "IELTS Academic is NOT accepted — you need IELTS General Training for immigration."
            }
          ]
        },
        {
          sectionName: "Settlement Funds",
          fields: [
            {
              fieldName: "Proof of funds",
              explanation: "Show you have enough money to support yourself and your family when you arrive in Canada. The amount depends on family size (e.g., single applicant needs ~CAD $14,690; family of 4 needs ~CAD $27,514).",
              tips: "Provide 6 months of consecutive bank statements. Funds must be transferable and available to you (not loans or borrowed money).",
              commonMistakes: "Large, unexplained deposits right before applying raise red flags. Maintain consistent balances."
            }
          ]
        }
      ],
      importantNotes: [
        "You have 60 days from receiving your ITA to submit the complete application. This deadline is strict.",
        "All documents not in English or French must include certified translations.",
        "Police certificates take weeks to months depending on the country — start early!",
        "The medical exam is valid for 12 months. Time it carefully.",
        "Processing time is typically 6-8 months after submission.",
        "Do NOT travel while biometrics or medical exams are pending."
      ],
      nextSteps: "Submit your complete application through your IRCC online account before the 60-day deadline. After submission, you'll receive a request for biometrics. Attend your biometrics appointment, complete the medical exam, and wait for a decision. Once approved, you'll receive a Confirmation of Permanent Residence (COPR) and can travel to Canada.",
      helpResources: [
        "IRCC Express Entry: https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html",
        "Check processing times: https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html",
        "Find a licensed immigration consultant: https://college-ic.ca/",
        "NOC code finder: https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/find-national-occupation-code.html"
      ]
    }
  },
  {
    id: "au-tfn-declaration",
    name: "Tax File Number Declaration",
    country: "🇦🇺 Australia",
    description: "Employee tax declaration form for starting a new job in Australia",
    analysis: {
      formName: "Tax File Number Declaration",
      formCode: "NAT 3092",
      country: "Australia",
      agency: "Australian Taxation Office (ATO)",
      purpose: "This form tells your employer your Tax File Number (TFN) and how much tax to withhold from your pay. You must complete it when you start a new job. Without it, your employer must withhold the highest rate of tax from your pay.",
      whoNeedsThis: "Anyone starting a new job, receiving a government payment, or opening a bank account in Australia. Every employee must give this to their employer within 28 days of starting work.",
      whatYouNeed: [
        "Your Tax File Number (TFN) — a unique 9-digit number",
        "Your employer's Australian Business Number (ABN) — your employer provides this",
        "Details of any HELP/VSL/SSL debt (student loan)",
        "Your residency status for tax purposes"
      ],
      sections: [
        {
          sectionName: "Section A: To be completed by the payee (you)",
          fields: [
            {
              fieldName: "Tax File Number (TFN)",
              explanation: "Your 9-digit Tax File Number. If you don't have one yet, you can apply at the ATO website or at a Tax Office. Write your TFN in the boxes provided.",
              tips: "If you've applied for a TFN but haven't received it yet, tick the box that says so. You have 28 days to provide it after you receive it.",
              commonMistakes: "Not providing your TFN means your employer must withhold 47% tax from your pay (the highest rate)!"
            },
            {
              fieldName: "Name",
              explanation: "Your surname (family name) and given names. Write them exactly as they appear on your official documents.",
              tips: "If your name has changed recently, update it with the ATO first."
            },
            {
              fieldName: "Date of birth",
              explanation: "Your date of birth in DD/MM/YYYY format."
            },
            {
              fieldName: "Home address",
              explanation: "Your current residential address in Australia. This is not your postal address — it's where you actually live.",
              tips: "This helps determine your tax residency status."
            },
            {
              fieldName: "Are you an Australian resident for tax purposes?",
              explanation: "This is about TAX residency, not visa status. If Australia is your permanent home (or you've been here 183+ days), you're generally a tax resident. Tax residents get the tax-free threshold.",
              tips: "Most people living and working in Australia are tax residents, even if they're on a temporary visa.",
              commonMistakes: "Tax residency is different from immigration status. You can be a tax resident on a temporary visa."
            },
            {
              fieldName: "Do you want to claim the tax-free threshold?",
              explanation: "Tick YES if this is your main job (or your only job). The tax-free threshold means you don't pay tax on the first $18,200 you earn each year.",
              tips: "Only claim this from ONE employer. If you have two jobs, claim it from the one that pays you the most.",
              commonMistakes: "Claiming the tax-free threshold from multiple employers means you'll owe money at tax time."
            },
            {
              fieldName: "HELP, VSL, FS, SSL or TSL debt",
              explanation: "Tick YES if you have a student loan debt from Higher Education (HELP/HECS), VET Student Loans, or similar schemes. This means extra will be withheld from your pay to repay the loan.",
              tips: "If you're not sure, check your myGov account linked to the ATO — it shows your loan balance."
            }
          ]
        },
        {
          sectionName: "Section B: To be completed by the payer (employer)",
          fields: [
            {
              fieldName: "Employer's ABN",
              explanation: "Your employer fills this in with their Australian Business Number. You don't need to do anything here.",
              tips: "If your employer doesn't have an ABN, that's a red flag — legitimate employers always have one."
            },
            {
              fieldName: "Employer's name and address",
              explanation: "Your employer fills in their business name and address."
            }
          ]
        }
      ],
      importantNotes: [
        "You have 28 days from starting a job to provide this form to your employer.",
        "If you don't provide your TFN, you'll be taxed at the highest rate (47% + Medicare levy).",
        "The tax-free threshold should only be claimed from ONE employer (your main job).",
        "This form is kept by your employer — it is NOT sent to the ATO.",
        "If your circumstances change (e.g., you get a student loan or change residency status), give your employer a new declaration."
      ],
      nextSteps: "Fill in Section A, sign and date the form, then give it to your employer on or before your first payday. Your employer completes Section B and keeps the form on file. They'll use the information to calculate how much tax to withhold from your pay.",
      helpResources: [
        "Apply for a TFN: https://www.ato.gov.au/Individuals/Tax-file-number/",
        "ATO phone help: 13 28 61 (within Australia)",
        "Tax residency tool: https://www.ato.gov.au/Individuals/Coming-to-Australia-or-going-overseas/Your-tax-residency/",
        "myGov (check your tax and loan info): https://my.gov.au/"
      ]
    }
  }
];
