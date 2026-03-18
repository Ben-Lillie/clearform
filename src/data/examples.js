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
            { fieldName: "First name and middle initial", explanation: "Write your first name (and middle initial if you have one). This should match what's on your Social Security card.", tips: "Use your legal name, not a nickname.", commonMistakes: "Using a name that doesn't match your Social Security records can cause problems." },
            { fieldName: "Last name", explanation: "Write your family name / surname. Again, match your Social Security card.", tips: "If you recently changed your name (marriage, etc.), update your Social Security card first." },
            { fieldName: "Social Security number", explanation: "Your 9-digit Social Security Number (SSN). Format: XXX-XX-XXXX.", tips: "Double-check every digit — a wrong SSN can delay your tax refund.", commonMistakes: "Transposing digits is the most common error on this field." },
            { fieldName: "Address", explanation: "Your current home address where you receive mail.", tips: "Use the address where you'll file your tax return from." },
            { fieldName: "Filing status", explanation: "Check ONE box: Single (or Married filing separately), Married filing jointly, or Head of household. This affects how much tax is withheld.", tips: "Most married couples save money by choosing 'Married filing jointly'.", commonMistakes: "Choosing the wrong filing status is common — if unsure, 'Single' withholds the most tax (safest)." }
          ]
        },
        {
          sectionName: "Step 2: Multiple Jobs or Spouse Works",
          fields: [
            { fieldName: "Multiple jobs checkbox", explanation: "Only complete this step if you hold more than one job at the same time, OR you're married filing jointly and your spouse also works.", tips: "If both jobs pay roughly the same, just check the box in option (c). For more accuracy, use the IRS Tax Withholding Estimator.", commonMistakes: "Skipping this step when you have multiple jobs often leads to owing money at tax time." }
          ]
        },
        {
          sectionName: "Step 3: Claim Dependents",
          fields: [
            { fieldName: "Qualifying children under 17", explanation: "Multiply the number of children under 17 by $2,000 and write the total. For example, 2 children = $4,000.", tips: "The child must live with you for more than half the year and be under 17 at the end of the year." },
            { fieldName: "Other dependents", explanation: "Multiply the number of other dependents by $500 and write the total.", tips: "A qualifying relative generally must live with you and earn less than $5,050/year." }
          ]
        },
        {
          sectionName: "Step 4: Other Adjustments (optional)",
          fields: [
            { fieldName: "Other income", explanation: "Enter income you expect this year that won't have tax withheld — like interest, dividends, or retirement income.", tips: "This helps prevent a surprise tax bill." },
            { fieldName: "Deductions", explanation: "If you expect to claim deductions other than the standard deduction, enter the amount here.", tips: "Most people use the standard deduction ($14,600 single, $29,200 married joint in 2024). Only fill this if you'll itemize." },
            { fieldName: "Extra withholding", explanation: "Enter any additional amount you want taken out of each paycheck.", tips: "Even a small extra amount (like $25) per paycheck can prevent a tax bill in April." }
          ]
        },
        {
          sectionName: "Step 5: Sign Here",
          fields: [
            { fieldName: "Signature and date", explanation: "Sign your name and write today's date. Your employer cannot process the form without your signature.", tips: "Make sure the form is signed before giving it to your employer.", commonMistakes: "Forgetting to sign — unsigned forms will be returned to you." }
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
            { fieldName: "Full name", explanation: "Your legal full name as it appears on your ID documents.", tips: "Use the exact name on your National Insurance records." },
            { fieldName: "Date of birth", explanation: "Your date of birth in DD/MM/YYYY format.", tips: "You must be at least 18 and under State Pension age to claim." },
            { fieldName: "National Insurance number", explanation: "Your NI number (format: AB 12 34 56 C). Find it on payslips, tax letters, or your personal tax account.", tips: "If you don't know your NI number, you can still start your claim. Call: 0300 200 3500.", commonMistakes: "Don't confuse this with your NHS number — they're different." },
            { fieldName: "Immigration status", explanation: "Confirm you have the right to live and work in the UK. You'll need settled status, pre-settled status, or British/Irish citizenship.", tips: "If you have pre-settled status, you may still be eligible but should get advice from Citizens Advice first." }
          ]
        },
        {
          sectionName: "Your Housing",
          fields: [
            { fieldName: "Where you live", explanation: "Your current address. If you're homeless, you can still claim — use a care-of address or speak to your Jobcentre.", tips: "Your postcode determines which Jobcentre Plus you'll be assigned to." },
            { fieldName: "Rent or mortgage", explanation: "How much you pay and how often. Universal Credit can help with rent but NOT mortgage interest payments.", commonMistakes: "Include service charges if part of your tenancy, but not council tax." },
            { fieldName: "Landlord details", explanation: "Your landlord's name, address, and contact details.", tips: "UC housing payments are usually paid to you, not directly to your landlord, unless you request it." }
          ]
        },
        {
          sectionName: "Your Financial Situation",
          fields: [
            { fieldName: "Bank account details", explanation: "Sort code and account number where you want UC paid. Must be a UK bank, building society, or credit union account.", tips: "If you don't have a bank account, your Jobcentre can help you open a basic one.", commonMistakes: "The account must be in your name (or joint names if claiming as a couple)." },
            { fieldName: "Savings and investments", explanation: "Any savings, ISAs, premium bonds, shares, or property you own (other than your home). If over £16,000, you cannot claim UC.", tips: "Be honest — DWP can check your bank accounts." },
            { fieldName: "Other income", explanation: "Any other money you receive: wages, self-employment income, other benefits, pensions, maintenance payments.", tips: "UC is calculated monthly. Report income each assessment period through your online journal." }
          ]
        },
        {
          sectionName: "Your Circumstances",
          fields: [
            { fieldName: "Health conditions or disabilities", explanation: "Any physical or mental health conditions that affect your ability to work. You may need a fit note from your GP.", tips: "You may be referred for a Work Capability Assessment, which can increase your payment." },
            { fieldName: "Children and childcare", explanation: "Details of children living with you. You may get extra UC for each child, plus help with childcare costs if working.", tips: "UC can cover up to 85% of childcare costs for registered childcare if you're working." },
            { fieldName: "Partner details", explanation: "If you live with a partner, you must make a joint claim. You'll both need to set up accounts and attend appointments.", commonMistakes: "If you live together as a couple, you cannot claim as a single person — this counts as fraud." }
          ]
        }
      ],
      importantNotes: [
        "Your first payment takes about 5 weeks. Request an Advance Payment if you need money sooner.",
        "You must accept a 'Claimant Commitment' about what you'll do to find work.",
        "Report ALL changes in circumstances through your online journal immediately.",
        "The benefit cap limits total benefits to £22,020/year (single) or £25,323/year (couples/families) outside London."
      ],
      nextSteps: "Apply online at gov.uk/apply-universal-credit. Verify your identity, then attend an initial Jobcentre Plus appointment within 7 days.",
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
      purpose: "This form is used by a U.S. citizen or lawful permanent resident to establish a family relationship with a relative who wants to immigrate to the United States. It's the first step in the family-based green card process.",
      whoNeedsThis: "U.S. citizens or permanent residents who want to help a family member (spouse, parent, child, or sibling) get a green card.",
      whatYouNeed: [
        "Proof of U.S. citizenship or permanent residence",
        "Your relative's passport and birth certificate",
        "Marriage certificate (if petitioning for a spouse)",
        "Divorce decrees for any prior marriages",
        "Passport-style photos of both you and your relative",
        "Filing fee: $535",
        "Evidence of bona fide relationship"
      ],
      sections: [
        {
          sectionName: "Part 1: Relationship",
          fields: [
            { fieldName: "Who are you filing for?", explanation: "Check the box that describes your relative: spouse, parent, brother/sister, or child. This determines the visa category and wait time.", tips: "Spouses and minor children of U.S. citizens have no wait time (immediate relatives).", commonMistakes: "Don't confuse 'child' (unmarried, under 21) with 'son/daughter' (married or over 21) — very different wait times." }
          ]
        },
        {
          sectionName: "Part 2: Information About You (Petitioner)",
          fields: [
            { fieldName: "Full legal name", explanation: "Your complete legal name as it appears on your immigration or citizenship documents.", tips: "Include all previous names used." },
            { fieldName: "Alien Registration Number (A-Number)", explanation: "If you're a permanent resident, your A-Number is on your green card (A followed by 8-9 digits). U.S. citizens born in the U.S. usually don't have one." },
            { fieldName: "Date and place of birth", explanation: "Your date of birth and city/country where you were born. Must match your birth certificate." },
            { fieldName: "Marital status and history", explanation: "Current marital status and information about ALL previous marriages.", commonMistakes: "Failing to list ALL previous marriages is a common reason for denial." }
          ]
        },
        {
          sectionName: "Part 3: Information About Your Relative (Beneficiary)",
          fields: [
            { fieldName: "Full legal name", explanation: "Your relative's complete legal name as shown on their passport.", tips: "Inconsistencies between documents cause delays." },
            { fieldName: "Date and place of birth", explanation: "Your relative's date of birth and city/country of birth." },
            { fieldName: "Current address", explanation: "Where your relative currently lives, whether in the U.S. or abroad." },
            { fieldName: "Immigration status", explanation: "Your relative's current immigration status." }
          ]
        },
        {
          sectionName: "Part 4: Supporting Evidence",
          fields: [
            { fieldName: "Proof of relationship", explanation: "Attach evidence: marriage certificate, birth certificates, photos together, shared financial documents, etc.", tips: "For spouse petitions, include joint bank statements, lease/mortgage, photos from different occasions, travel records.", commonMistakes: "Not providing enough evidence is the #1 reason for Requests for Evidence (RFEs)." }
          ]
        }
      ],
      importantNotes: [
        "Filing fee is $535 (check USCIS.gov for current fees).",
        "Processing time: 5-12+ months depending on category.",
        "The I-130 alone does NOT grant a green card — it only establishes the family relationship.",
        "Your relative will need further processing (consular interview or adjustment of status)."
      ],
      nextSteps: "File Form I-130 with USCIS by mail or online. After approval, the case moves to the National Visa Center for further processing.",
      helpResources: [
        "USCIS website: https://www.uscis.gov/i-130",
        "USCIS Contact Center: 1-800-375-5283",
        "Free legal help: https://www.immigrationadvocates.org/nonprofit/legaldirectory/",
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
      purpose: "This application is for people who have received an Invitation to Apply (ITA) through Canada's Express Entry system. It's the final step to become a Canadian permanent resident.",
      whoNeedsThis: "Foreign nationals who have received an Invitation to Apply through Express Entry (Federal Skilled Worker, Canadian Experience Class, or Federal Skilled Trades programs).",
      whatYouNeed: [
        "Valid passport (not expiring within 6 months)",
        "Language test results (IELTS or CELPIP for English, TEF or TCF for French)",
        "Educational Credential Assessment (ECA)",
        "Proof of work experience (reference letters)",
        "Police clearance certificates from every country you've lived 6+ months since age 18",
        "Medical exam results from a designated panel physician",
        "Proof of settlement funds (bank statements)",
        "Processing fee: CAD $1,365 per adult"
      ],
      sections: [
        {
          sectionName: "Personal Details",
          fields: [
            { fieldName: "Full name", explanation: "Your name exactly as it appears on your passport. Include all given names and family name." },
            { fieldName: "UCI (Unique Client Identifier)", explanation: "Your IRCC client ID number from your Express Entry profile. Format is typically 8 or 10 digits." },
            { fieldName: "Country of citizenship", explanation: "The country (or countries) where you hold citizenship. List all if you have dual citizenship." }
          ]
        },
        {
          sectionName: "Education History",
          fields: [
            { fieldName: "Highest level of education", explanation: "Your highest completed degree or diploma with an Educational Credential Assessment (ECA).", tips: "Get your ECA from WES (World Education Services) — most commonly accepted. Processing takes 4-6 weeks.", commonMistakes: "ECA reports expire after 5 years. Make sure yours is still valid." },
            { fieldName: "Education details", explanation: "List ALL post-secondary education: institution name, country, field of study, dates, and credential received." }
          ]
        },
        {
          sectionName: "Work Experience",
          fields: [
            { fieldName: "Employment history", explanation: "All work experience from the last 10 years. Include: employer name, job title, NOC code, dates, hours per week, and main duties.", tips: "Your NOC code must match your actual job duties, not just your title.", commonMistakes: "Wrong NOC code is a very common mistake that can result in refusal." },
            { fieldName: "Reference letters", explanation: "Get a letter from each employer on company letterhead with: job title, duties, dates, hours worked per week, and salary." }
          ]
        },
        {
          sectionName: "Language Ability",
          fields: [
            { fieldName: "Language test results", explanation: "IELTS General or CELPIP-General scores for English, and/or TEF/TCF for French. Scores must be less than 2 years old.", tips: "Higher scores dramatically improve your CRS score. CLB 9+ gives maximum points.", commonMistakes: "IELTS Academic is NOT accepted — you need IELTS General Training." }
          ]
        },
        {
          sectionName: "Settlement Funds",
          fields: [
            { fieldName: "Proof of funds", explanation: "Show you have enough money to support yourself (single: ~CAD $14,690; family of 4: ~CAD $27,514). Provide 6 months of bank statements.", tips: "Funds must be transferable and available (not loans).", commonMistakes: "Large, unexplained deposits right before applying raise red flags." }
          ]
        }
      ],
      importantNotes: [
        "You have 60 days from receiving your ITA to submit — this deadline is strict.",
        "All documents not in English or French must include certified translations.",
        "Police certificates take weeks to months depending on the country — start early!",
        "Processing time is typically 6-8 months after submission."
      ],
      nextSteps: "Submit your complete application through your IRCC online account before the 60-day deadline. After submission, complete biometrics and medical exam, then wait for a decision.",
      helpResources: [
        "IRCC Express Entry: https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html",
        "Check processing times: https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-processing-times.html",
        "Find a licensed immigration consultant: https://college-ic.ca/"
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
      purpose: "This form tells your employer your Tax File Number (TFN) and how much tax to withhold from your pay. You must complete it when you start a new job. Without it, your employer must withhold the highest rate of tax.",
      whoNeedsThis: "Anyone starting a new job in Australia. Every employee must give this to their employer within 28 days of starting work.",
      whatYouNeed: [
        "Your Tax File Number (TFN) — a unique 9-digit number",
        "Your employer's Australian Business Number (ABN)",
        "Details of any HELP/VSL/SSL debt (student loan)",
        "Your residency status for tax purposes"
      ],
      sections: [
        {
          sectionName: "Section A: Your Details",
          fields: [
            { fieldName: "Tax File Number (TFN)", explanation: "Your 9-digit Tax File Number. If you don't have one, apply at the ATO website.", tips: "If you've applied but haven't received it yet, tick that box. You have 28 days to provide it after receiving.", commonMistakes: "Not providing your TFN means 47% tax withheld from your pay!" },
            { fieldName: "Name", explanation: "Your surname and given names exactly as on your official documents." },
            { fieldName: "Date of birth", explanation: "Your date of birth in DD/MM/YYYY format." },
            { fieldName: "Home address", explanation: "Your current residential address in Australia (where you live, not postal address)." },
            { fieldName: "Are you an Australian resident for tax purposes?", explanation: "This is about TAX residency, not visa status. If Australia is your permanent home (or you've been here 183+ days), you're generally a tax resident.", tips: "Most people living and working in Australia are tax residents, even on a temporary visa.", commonMistakes: "Tax residency is different from immigration status." },
            { fieldName: "Tax-free threshold", explanation: "Tick YES if this is your main (or only) job. You don't pay tax on the first $18,200 you earn each year.", tips: "Only claim this from ONE employer. Choose the one that pays you the most.", commonMistakes: "Claiming from multiple employers means you'll owe money at tax time." },
            { fieldName: "HELP/student loan debt", explanation: "Tick YES if you have a HELP, VET Student Loan, or similar debt. Extra will be withheld to repay the loan.", tips: "Check your myGov account linked to the ATO for your loan balance." }
          ]
        },
        {
          sectionName: "Section B: Employer Details",
          fields: [
            { fieldName: "Employer's ABN", explanation: "Your employer fills this in with their Australian Business Number. You don't need to do anything here.", tips: "If your employer doesn't have an ABN, that's a red flag." },
            { fieldName: "Employer's name and address", explanation: "Your employer fills in their business name and address." }
          ]
        }
      ],
      importantNotes: [
        "You have 28 days from starting to provide this form.",
        "Without your TFN, you'll be taxed at 47% + Medicare levy.",
        "Only claim the tax-free threshold from ONE employer.",
        "This form is kept by your employer — it's NOT sent to the ATO.",
        "Submit a new declaration if your circumstances change."
      ],
      nextSteps: "Fill in Section A, sign and date it, then give it to your employer on or before your first payday. They'll use it to calculate your tax withholding.",
      helpResources: [
        "Apply for a TFN: https://www.ato.gov.au/Individuals/Tax-file-number/",
        "ATO phone help: 13 28 61 (within Australia)",
        "Tax residency tool: https://www.ato.gov.au/Individuals/Coming-to-Australia-or-going-overseas/Your-tax-residency/",
        "myGov: https://my.gov.au/"
      ]
    }
  }
];
