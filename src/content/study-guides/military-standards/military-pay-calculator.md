---
title: "Military Pay Calculator: Basic Pay, BAH and BAS for Every Grade"
slug: "military-pay-calculator"
subject: "military-standards"
volume: 60500
publishAt: "2027-02-12T16:28:00.000Z"
updated: "2027-02-12"
answer: "Military pay is basic pay for your grade and years of service, plus a housing allowance (BAH) for your duty ZIP Code and a food allowance (BAS). For example, an E-5 with over 6 years and dependents in Charleston, SC got $6,971.95 a month in 2026: $4,110.00 basic pay, $2,385 BAH and $476.95 BAS. The 2027 plan adds 7, 6 or 5 percent to basic pay by grade. The calculator does the sum for all 28 grade rows."
metaTitle: "Military Pay Calculator: Basic Pay, BAH and BAS by Rank"
metaDescription: "Military pay calculator for every grade: basic pay plus BAH and BAS, what is taxed, your next raise and drill pay. With the 2026 pay chart and 2027 plan."
products: ["cac-reader", "fireproof-box", "highlighters", "rfid-sleeves"]
figures:
  diagram: {"alt": "Diagram of how monthly military pay adds up for an E-5 over 6 years with dependents in Charleston in 2026: $4,110.00 basic pay plus $2,385 BAH plus $476.95 BAS equals $6,971.95. A table shows what sets each part, whether it is taxed and what changed for 2027", "caption": "The three parts of monthly pay with official 2026 amounts. Compiled from Executive Order 14368, MyArmyBenefits, Military Times and House Document 119-189.", "width": 1600, "height": 900}
  infographic: {"alt": "Military pay infographic: 2026 basic pay at over 4 years for seven grades; the longevity steps of an E-5 from $3,342.90 to $4,421.70; the 2027 plan of 7, 6 and 5 percent; what is taxed and what is not; the usual deductions; and drill weekend pay of $548.00 for an E-5 over 6", "caption": "Longevity steps, the 2027 plan, taxes and drill pay on one page. Compiled from Executive Order 14368, House Document 119-189, titles 26 and 37 U.S. Code and VA.", "width": 1200, "height": 4082}
widget:
  type: "formula-calculator"
  placement: "top"
  props: {"title": "Military pay calculator", "prompt": "Pick your grade and years, then add your housing allowance. The results change as you type.", "inputs": [{"id": "grade", "label": "Pay grade", "options": [{"label": "E-1, first 4 months of service", "value": "E-1s"}, {"label": "E-1, after 4 months", "value": "E-1"}, {"label": "E-2", "value": "E-2"}, {"label": "E-3", "value": "E-3"}, {"label": "E-4", "value": "E-4"}, {"label": "E-5", "value": "E-5"}, {"label": "E-6", "value": "E-6"}, {"label": "E-7", "value": "E-7"}, {"label": "E-8", "value": "E-8"}, {"label": "E-9", "value": "E-9"}, {"label": "W-1", "value": "W-1"}, {"label": "W-2", "value": "W-2"}, {"label": "W-3", "value": "W-3"}, {"label": "W-4", "value": "W-4"}, {"label": "W-5", "value": "W-5"}, {"label": "O-1", "value": "O-1"}, {"label": "O-2", "value": "O-2"}, {"label": "O-3", "value": "O-3"}, {"label": "O-1E (over 4 years enlisted or warrant)", "value": "O-1E"}, {"label": "O-2E (over 4 years enlisted or warrant)", "value": "O-2E"}, {"label": "O-3E (over 4 years enlisted or warrant)", "value": "O-3E"}, {"label": "O-4", "value": "O-4"}, {"label": "O-5", "value": "O-5"}, {"label": "O-6", "value": "O-6"}, {"label": "O-7", "value": "O-7"}, {"label": "O-8", "value": "O-8"}, {"label": "O-9", "value": "O-9"}, {"label": "O-10", "value": "O-10"}], "default": "E-5"}, {"id": "yos", "label": "Years of service for pay", "options": [{"label": "2 or less", "value": 0}, {"label": "Over 2", "value": 2}, {"label": "Over 3", "value": 3}, {"label": "Over 4", "value": 4}, {"label": "Over 6", "value": 6}, {"label": "Over 8", "value": 8}, {"label": "Over 10", "value": 10}, {"label": "Over 12", "value": 12}, {"label": "Over 14", "value": 14}, {"label": "Over 16", "value": 16}, {"label": "Over 18", "value": 18}, {"label": "Over 20", "value": 20}, {"label": "Over 22", "value": 22}, {"label": "Over 24", "value": 24}, {"label": "Over 26", "value": 26}, {"label": "Over 28", "value": 28}, {"label": "Over 30", "value": 30}, {"label": "Over 32", "value": 32}, {"label": "Over 34", "value": 34}, {"label": "Over 36", "value": 36}, {"label": "Over 38", "value": 38}, {"label": "Over 40", "value": 40}], "default": 6, "help": "Count active, Guard and Reserve time. Your LES shows it as YRS SVC."}, {"id": "year", "label": "Pay table", "options": [{"label": "2026 table (last official one)", "value": "2026"}, {"label": "2027 plan of 7, 6 or 5 percent (estimate)", "value": "2027"}], "default": "2026"}, {"id": "food", "label": "Food allowance (BAS)", "options": [{"label": "Yes, full BAS", "value": "yes"}, {"label": "No, or taken back for meals", "value": "no"}], "default": "yes", "help": "Enlisted members get no BAS during basic training."}, {"id": "bah", "label": "Your BAH per month, in dollars", "min": 0, "max": 9000, "emptyAs": 0, "placeholder": "For example 2409", "help": "From the official BAH lookup, by duty ZIP Code, grade and dependents. Leave empty in government quarters."}], "tables": {"pay": {"columns": ["0", "2", "3", "4", "6", "8", "10", "12", "14", "16", "18", "20", "22", "24", "26", "28", "30", "32", "34", "36", "38", "40"], "rows": ["E-1s 2225.7 - - - - - - - - - - - - - - - - - - - - -", "E-1 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2 2407.2", "E-2 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9 2697.9", "E-3 2836.8 3015 3198 3198 3198 3198 3198 3198 3198 3198 3198 3198 3198 3198 3198 3198 3198 3198 3198 3198 3198 3198", "E-4 3142.2 3303 3482.4 3658.5 3815.4 3815.4 3815.4 3815.4 3815.4 3815.4 3815.4 3815.4 3815.4 3815.4 3815.4 3815.4 3815.4 3815.4 3815.4 3815.4 3815.4 3815.4", "E-5 3342.9 3598.2 3775.8 3946.8 4110 4299.9 4395.3 4421.7 4421.7 4421.7 4421.7 4421.7 4421.7 4421.7 4421.7 4421.7 4421.7 4421.7 4421.7 4421.7 4421.7 4421.7", "E-6 3401.1 3743.1 3908.1 4068.9 4235.7 4612.8 4759.5 5043.3 5130.3 5193.6 5267.7 5267.7 5267.7 5267.7 5267.7 5267.7 5267.7 5267.7 5267.7 5267.7 5267.7 5267.7", "E-7 3932.1 4291.5 4456.2 4673.1 4843.8 5135.7 5300.4 5591.7 5835 6000.9 6177.3 6245.7 6475.2 6598.2 7067.4 7067.4 7067.4 7067.4 7067.4 7067.4 7067.4 7067.4", "E-8 - - - - - 5656.5 5907 6061.8 6247.2 6448.2 6811.2 6995.4 7308.3 7481.7 7908.9 7908.9 8067.3 8067.3 8067.3 8067.3 8067.3 8067.3", "E-9 - - - - - - 6910.2 7066.5 7263.6 7496.1 7730.7 8105.1 8423.1 8756.7 9267.9 9267.9 9730.2 9730.2 10217.4 10217.4 10729.2 10729.2", "W-1 4056.6 4493.7 4611 4859.1 5152.2 5584.2 5786.1 6069.3 6346.5 6564.9 6766.2 7010.1 7010.1 7010.1 7010.1 7010.1 7010.1 7010.1 7010.1 7010.1 7010.1 7010.1", "W-2 4621.8 5058.9 5193.3 5286 5585.4 6051 6282.6 6509.4 6787.5 7005 7201.5 7437 7591.5 7714.2 7714.2 7714.2 7714.2 7714.2 7714.2 7714.2 7714.2 7714.2", "W-3 5223.3 5440.5 5664.3 5736.9 5970.9 6431.1 6910.5 7136.4 7397.7 7665.9 8150.4 8476.5 8671.8 8879.7 9162.6 9162.6 9162.6 9162.6 9162.6 9162.6 9162.6 9162.6", "W-4 5719.8 6152.1 6328.5 6502.2 6801.9 7098 7398 7848.3 8243.7 8619.9 8928.6 9228.9 9669.6 10032 10445.4 10445.4 10653.6 10653.6 10653.6 10653.6 10653.6 10653.6", "W-5 - - - - - - - - - - - 10169.7 10685.7 11070.3 11495.1 11495.1 12070.8 12070.8 12673.5 12673.5 13308.3 13308.3", "O-1 4150.2 4320 5222.4 5222.4 5222.4 5222.4 5222.4 5222.4 5222.4 5222.4 5222.4 5222.4 5222.4 5222.4 5222.4 5222.4 5222.4 5222.4 5222.4 5222.4 5222.4 5222.4", "O-2 4782 5446.2 6272.4 6484.5 6617.7 6617.7 6617.7 6617.7 6617.7 6617.7 6617.7 6617.7 6617.7 6617.7 6617.7 6617.7 6617.7 6617.7 6617.7 6617.7 6617.7 6617.7", "O-3 5534.1 6273.9 6770.4 7382.7 7737 8125.5 8375.7 8788.2 9004.2 9004.2 9004.2 9004.2 9004.2 9004.2 9004.2 9004.2 9004.2 9004.2 9004.2 9004.2 9004.2 9004.2", "O-1E - - - 5222.4 5576.7 5783.1 5993.7 6200.7 6484.5 6484.5 6484.5 6484.5 6484.5 6484.5 6484.5 6484.5 6484.5 6484.5 6484.5 6484.5 6484.5 6484.5", "O-2E - - - 6484.5 6617.7 6828 7183.8 7458.9 7663.5 7663.5 7663.5 7663.5 7663.5 7663.5 7663.5 7663.5 7663.5 7663.5 7663.5 7663.5 7663.5 7663.5", "O-3E - - - 7382.7 7737 8125.5 8375.7 8788.2 9137.1 9336.9 9609.6 9609.6 9609.6 9609.6 9609.6 9609.6 9609.6 9609.6 9609.6 9609.6 9609.6 9609.6", "O-4 6294.6 7286.4 7773.6 7881 8332.2 8816.4 9420 9888.3 10214.4 10401.6 10509.9 10509.9 10509.9 10509.9 10509.9 10509.9 10509.9 10509.9 10509.9 10509.9 10509.9 10509.9", "O-5 7295.4 8218.2 8787 8894.1 9249.6 9461.4 9928.5 10271.7 10715.1 11391.3 11713.8 12032.7 12394.8 12394.8 12394.8 12394.8 12394.8 12394.8 12394.8 12394.8 12394.8 12394.8", "O-6 8751.3 9613.8 10245 10245 10284.3 10725 10783.5 10783.5 11396.4 12479.7 13115.4 13751.1 14112.9 14479.2 15188.7 15188.7 15408.3 15408.3 15408.3 15408.3 15408.3 15408.3", "O-7 11540.1 12076.2 12324.3 12522 12878.7 13231.8 13639.2 14045.7 14454.3 15735.3 16817.7 16817.7 16817.7 16817.7 16904.4 16904.4 17242.2 17242.2 17242.2 17242.2 17242.2 17242.2", "O-8 13888.5 14343.9 14645.4 14729.4 15106.5 15735.3 15882 16479.6 16651.8 17166.6 17911.8 18598.2 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9", "O-9 - - - - - - - - - - - 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9", "O-10 - - - - - - - - - - - 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9 18999.9"]}, "nexty": {"columns": ["0", "2", "3", "4", "6", "8", "10", "12", "14", "16", "18", "20", "22", "24", "26", "28", "30", "32", "34", "36", "38", "40"], "rows": ["E-1s 0 - - - - - - - - - - - - - - - - - - - - -", "E-1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0", "E-2 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0", "E-3 2 3 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0", "E-4 2 3 4 6 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0", "E-5 2 3 4 6 8 10 12 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0", "E-6 2 3 4 6 8 10 12 14 16 18 0 0 0 0 0 0 0 0 0 0 0 0", "E-7 2 3 4 6 8 10 12 14 16 18 20 22 24 26 0 0 0 0 0 0 0 0", "E-8 - - - - - 10 12 14 16 18 20 22 24 26 30 30 0 0 0 0 0 0", "E-9 - - - - - - 12 14 16 18 20 22 24 26 30 30 34 34 38 38 0 0", "W-1 2 3 4 6 8 10 12 14 16 18 20 0 0 0 0 0 0 0 0 0 0 0", "W-2 2 3 4 6 8 10 12 14 16 18 20 22 24 0 0 0 0 0 0 0 0 0", "W-3 2 3 4 6 8 10 12 14 16 18 20 22 24 26 0 0 0 0 0 0 0 0", "W-4 2 3 4 6 8 10 12 14 16 18 20 22 24 26 30 30 0 0 0 0 0 0", "W-5 - - - - - - - - - - - 22 24 26 30 30 34 34 38 38 0 0", "O-1 2 3 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0", "O-2 2 3 4 6 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0", "O-3 2 3 4 6 8 10 12 14 0 0 0 0 0 0 0 0 0 0 0 0 0 0", "O-1E - - - 6 8 10 12 14 0 0 0 0 0 0 0 0 0 0 0 0 0 0", "O-2E - - - 6 8 10 12 14 0 0 0 0 0 0 0 0 0 0 0 0 0 0", "O-3E - - - 6 8 10 12 14 16 18 0 0 0 0 0 0 0 0 0 0 0 0", "O-4 2 3 4 6 8 10 12 14 16 18 0 0 0 0 0 0 0 0 0 0 0 0", "O-5 2 3 4 6 8 10 12 14 16 18 20 22 0 0 0 0 0 0 0 0 0 0", "O-6 2 3 6 6 8 10 14 14 16 18 20 22 24 26 30 30 0 0 0 0 0 0", "O-7 2 3 4 6 8 10 12 14 16 18 26 26 26 26 30 30 0 0 0 0 0 0", "O-8 2 3 4 6 8 10 12 14 16 18 20 22 0 0 0 0 0 0 0 0 0 0", "O-9 - - - - - - - - - - - 0 0 0 0 0 0 0 0 0 0 0", "O-10 - - - - - - - - - - - 0 0 0 0 0 0 0 0 0 0 0"]}, "info": {"columns": ["first", "pct", "cap", "officer"], "rows": ["E-1s 0 7 15408.3 0", "E-1 0 7 15408.3 0", "E-2 0 7 15408.3 0", "E-3 0 7 15408.3 0", "E-4 0 7 15408.3 0", "E-5 0 7 15408.3 0", "E-6 0 6 15408.3 0", "E-7 0 6 15408.3 0", "E-8 8 6 15408.3 0", "E-9 10 6 15408.3 0", "W-1 0 6 15408.3 1", "W-2 0 6 15408.3 1", "W-3 0 6 15408.3 1", "W-4 0 6 15408.3 1", "W-5 20 6 15408.3 1", "O-1 0 6 15408.3 1", "O-2 0 6 15408.3 1", "O-3 0 6 15408.3 1", "O-1E 4 6 15408.3 1", "O-2E 4 6 15408.3 1", "O-3E 4 6 15408.3 1", "O-4 0 5 15408.3 1", "O-5 0 5 15408.3 1", "O-6 0 5 15408.3 1", "O-7 0 5 18999.9 1", "O-8 0 5 18999.9 1", "O-9 20 5 18999.9 1", "O-10 20 5 18999.9 1"]}}, "checks": [{"when": "yos < info(grade, \"first\")", "text": "The official table prints no rate for {grade} this early. Pick more years of service."}, {"when": "grade == \"E-1s\" and yos > 0", "text": "The first-4-months rate has only one box. Choose E-1, after 4 months."}], "results": [{"id": "basic", "label": "Basic pay per month", "prefix": "$", "decimals": 2, "formula": "if(year == \"2027\", min(round(round(pay(grade, yos) * (100 + info(grade, \"pct\")) / 100, 4) / 0.3) * 0.3, info(grade, \"cap\")), pay(grade, yos))", "bands": [{"when": "year == \"2027\"", "badge": "Estimate", "tone": "maybe", "text": "The 2026 amount plus {raise}, rounded to 30 cents as the official table is. The 2026 pay caps are applied. No official 2027 table was out on January 1, 2027. Without the plan the law gives 3.6 percent."}, {"badge": "Official 2026 rate", "tone": "yes", "text": "Schedule 8 of Executive Order 14368, in effect from January 1, 2026."}]}, {"id": "raise", "label": "Planned 2027 raise for this grade", "formula": "info(grade, \"pct\")", "decimals": 0, "unit": "%", "hidden": true}, {"id": "bas", "label": "BAS", "hidden": true, "prefix": "$", "decimals": 2, "formula": "if(food == \"no\", 0, if(year == \"2027\", if(info(grade, \"officer\") == 1, 335.38, 486.80), if(info(grade, \"officer\") == 1, 328.48, 476.95)))"}, {"id": "allow", "label": "Allowances per month (not taxed)", "formula": "bah + bas", "prefix": "$", "decimals": 2, "note": "The BAH you entered, plus {bas} BAS."}, {"id": "total", "label": "Total per month, before deductions", "formula": "basic + allow", "prefix": "$", "decimals": 2, "note": "{yearly} over twelve months. Special pays such as sea or flight pay come on top while they are authorized. For many of them that ended on December 31, 2026, so check with finance."}, {"id": "yearly", "label": "Per year", "formula": "total * 12", "prefix": "$", "decimals": 2, "hidden": true}, {"id": "share", "label": "Share of that total the IRS can tax", "formula": "basic / total * 100", "decimals": 0, "unit": "%", "note": "Basic pay is taxable. BAH and BAS are not."}, {"id": "fica", "label": "Social Security and Medicare taken out per month", "formula": "round(min(basic, 192300 / 12) * 0.062 + basic * 0.0145, 2)", "prefix": "$", "decimals": 2, "note": "6.2% of basic pay up to $192,300 a year (the 2027 limit), plus 1.45%. Income tax, SGLI and TSP come on top and depend on your choices."}, {"id": "after", "label": "Next longevity raise", "prefix": "+$", "decimals": 2, "unit": "a month", "formula": "if(grade == \"E-1s\", pay(\"E-1\", 0) - pay(\"E-1s\", 0), if(nexty(grade, yos) > 0, pay(grade, if(nexty(grade, yos) > 0, nexty(grade, yos), yos)) - pay(grade, yos), 0))", "bands": [{"when": "grade == \"E-1s\"", "badge": "After 4 months", "tone": "yes", "text": "Basic pay moves to $2,407.20 (2026 table) once you have served four months on active duty."}, {"when": "nexty(grade, yos) > 0", "badge": "Automatic", "tone": "yes", "text": "It comes on its own when you pass {step} years of service. Amount from the 2026 table."}, {"badge": "Top of this grade", "tone": "maybe", "text": "Time alone adds nothing more in this grade. The next raise is a promotion or the yearly increase."}]}, {"id": "step", "label": "Next step", "formula": "nexty(grade, yos)", "decimals": 0, "hidden": true}, {"id": "drill", "label": "Guard and Reserve: one drill weekend (4 drills)", "formula": "round(basic / 30 * 4, 2)", "prefix": "$", "decimals": 2, "note": "Each drill pays one thirtieth of monthly basic pay (37 U.S.C. 206)."}], "unitSwitch": false, "url": "https://www.govinfo.gov/content/pkg/FR-2025-12-23/pdf/2025-23844.pdf", "urlLabel": "Executive Order 14368 with the 2026 pay tables (PDF)", "footnote": "Practice estimate from published tables, not a government statement. Your leave and earnings statement is the record. The 2027 plan covers the armed forces; Public Health Service and NOAA officers get 3.6 percent under the same plan."}
  caption: "Built from Schedule 8 of Executive Order 14368 (all 28 grade rows), the 2027 pay plan in House Document 119-189, 37 U.S.C. 203 and 206, and the 2027 Social Security wage base."
faq:
  - q: "When will the official 2027 military pay chart be out?"
    a: "It usually comes with the pay order the President signs in December. For 2027 we found no signed order on January 1, so there was no official 2027 table yet. The law makes the raise count from January 1 of each year, even if the table comes late. Check the DFAS pay tables page for the final numbers, and compare them with BASE PAY on your next statement."
  - q: "Is BAH based on where I live or where I work?"
    a: "On where you are assigned. The ZIP Code of your permanent duty station sets the rate, not your home address. If you choose to commute from a cheaper town, you still get the duty station rate, and you keep what you save. Some cases, such as an unaccompanied tour, use the ZIP Code of your dependents."
  - q: "Do Guard and Reserve years count for basic pay?"
    a: "Yes. Under 37 U.S.C. 205, years of service for pay include time enlisted or appointed in a reserve component or the National Guard, not only active duty. That is why a new active-duty member with earlier Guard time can start in a higher column. If your LES shows fewer years, ask your personnel office to check your pay date."
  - q: "How much does an E-1 make in basic training?"
    a: "In 2026 an E-1 got $2,225.70 a month for the first four months and $2,407.20 after that. The food allowance is not paid to enlisted members during basic training, because meals are provided. Under the 2027 plan of 7 percent, the first-four-months rate would be about $2,381.40."
  - q: "Does my BAH drop if I get promoted or rates fall?"
    a: "Not while you stay eligible at the same place without a break. The law says your allowance may not be reduced because local housing costs fell or because you were promoted. A move to a new duty station or a change in dependents starts a new rate, and that one can be lower."
  - q: "Do officers and enlisted members get the same BAS?"
    a: "No. Enlisted members get more: $486.80 a month in 2027, against $335.38 for officers and warrant officers. The enlisted rate follows the Department of Agriculture food plan for a man aged 19 to 50. The officer rate rises by the same percentage. Neither one changes with rank, location or family size."
---
## How much does the military pay each month?

**Monthly military pay is three amounts added together: basic pay, a housing allowance (BAH) and a food allowance (BAS).** Basic pay depends on your grade and years of service. BAH depends on your grade, your duty ZIP Code and whether you have dependents. BAS is one flat rate for enlisted members and a lower one for officers.

Here is a full example with official 2026 numbers. An E-5 with over 6 years of service and dependents, stationed in Charleston, South Carolina:

- Basic pay: $4,110.00
- BAH: $2,385.00
- BAS: $476.95
- **Total: $6,971.95 a month** before deductions

About 59 percent of that total is taxable. The rest is allowances, which are not. Two members with the same rank can therefore be paid very differently, only because one is stationed in an expensive city.

## How do you work out your own pay?

Take four steps, or let the calculator at the top of this page do steps one, three and four for you.

1. Find your grade and years of service in the pay chart. Your leave and earnings statement lists both.
2. Look up your BAH by duty ZIP Code in the [official BAH lookup](https://www.travel.dod.mil/Allowances/Basic-Allowance-for-Housing/BAH-Rate-Lookup/).
3. Add BAS for your group.
4. Add any special pay you still receive, such as sea or flight pay. Congress let the authority for more than 30 special pays run out on December 31, 2026, hazardous duty pay among them. Ask your finance office whether yours goes on.

{{figure:diagram}}

| Part of pay | What sets it | Latest official figure | Taxed? |
|---|---|---|---|
| Basic pay | Grade and years of service | 2026 table, below | Yes |
| BAH | Grade, duty ZIP Code, dependents | 2027 rates, up 2.3% on average | No |
| BAS, enlisted | Flat rate | $476.95 in 2026, $486.80 in 2027 | No |
| BAS, officers and warrant officers | Flat rate | $328.48 in 2026, $335.38 in 2027 | No |
| Drill pay | One thirtieth of basic pay per drill | 2026 table | Yes |

Compare the result with the entitlements column of your [leave and earnings statement](/study-guides/dod-security-training/leave-and-earnings-statement). If basic pay does not match one box of the chart, your grade or pay date may be wrong in the system. To open that statement at home you need a login, or your ID card and a reader.

{{product:cac-reader}}

## What is the 2026 military pay chart?

The 2026 chart took effect on January 1, 2026, with a 3.8 percent raise. It is the last table officially published when we checked on January 1, 2027. All services use it: Army, Navy, Marine Corps, Air Force, Space Force and Coast Guard. Amounts are dollars per month.

**Enlisted basic pay, 2026**

| Grade | 2 or less | Over 2 | Over 3 | Over 4 | Over 6 | Over 8 | Over 10 | Over 14 | Over 20 |
|---|---|---|---|---|---|---|---|---|---|
| E-1, first 4 months | 2,225.70 | - | - | - | - | - | - | - | - |
| E-1 | 2,407.20 | 2,407.20 | 2,407.20 | 2,407.20 | 2,407.20 | 2,407.20 | 2,407.20 | 2,407.20 | 2,407.20 |
| E-2 | 2,697.90 | 2,697.90 | 2,697.90 | 2,697.90 | 2,697.90 | 2,697.90 | 2,697.90 | 2,697.90 | 2,697.90 |
| E-3 | 2,836.80 | 3,015.00 | 3,198.00 | 3,198.00 | 3,198.00 | 3,198.00 | 3,198.00 | 3,198.00 | 3,198.00 |
| E-4 | 3,142.20 | 3,303.00 | 3,482.40 | 3,658.50 | 3,815.40 | 3,815.40 | 3,815.40 | 3,815.40 | 3,815.40 |
| E-5 | 3,342.90 | 3,598.20 | 3,775.80 | 3,946.80 | 4,110.00 | 4,299.90 | 4,395.30 | 4,421.70 | 4,421.70 |
| E-6 | 3,401.10 | 3,743.10 | 3,908.10 | 4,068.90 | 4,235.70 | 4,612.80 | 4,759.50 | 5,130.30 | 5,267.70 |
| E-7 | 3,932.10 | 4,291.50 | 4,456.20 | 4,673.10 | 4,843.80 | 5,135.70 | 5,300.40 | 5,835.00 | 6,245.70 |
| E-8 | - | - | - | - | - | 5,656.50 | 5,907.00 | 6,247.20 | 6,995.40 |
| E-9 | - | - | - | - | - | - | 6,910.20 | 7,263.60 | 8,105.10 |

**Warrant officer and officer basic pay, 2026**

| Grade | 2 or less | Over 2 | Over 3 | Over 4 | Over 6 | Over 8 | Over 10 | Over 14 | Over 20 |
|---|---|---|---|---|---|---|---|---|---|
| W-1 | 4,056.60 | 4,493.70 | 4,611.00 | 4,859.10 | 5,152.20 | 5,584.20 | 5,786.10 | 6,346.50 | 7,010.10 |
| W-2 | 4,621.80 | 5,058.90 | 5,193.30 | 5,286.00 | 5,585.40 | 6,051.00 | 6,282.60 | 6,787.50 | 7,437.00 |
| W-3 | 5,223.30 | 5,440.50 | 5,664.30 | 5,736.90 | 5,970.90 | 6,431.10 | 6,910.50 | 7,397.70 | 8,476.50 |
| W-4 | 5,719.80 | 6,152.10 | 6,328.50 | 6,502.20 | 6,801.90 | 7,098.00 | 7,398.00 | 8,243.70 | 9,228.90 |
| W-5 | - | - | - | - | - | - | - | - | 10,169.70 |
| O-1 | 4,150.20 | 4,320.00 | 5,222.40 | 5,222.40 | 5,222.40 | 5,222.40 | 5,222.40 | 5,222.40 | 5,222.40 |
| O-2 | 4,782.00 | 5,446.20 | 6,272.40 | 6,484.50 | 6,617.70 | 6,617.70 | 6,617.70 | 6,617.70 | 6,617.70 |
| O-3 | 5,534.10 | 6,273.90 | 6,770.40 | 7,382.70 | 7,737.00 | 8,125.50 | 8,375.70 | 9,004.20 | 9,004.20 |
| O-1E | - | - | - | 5,222.40 | 5,576.70 | 5,783.10 | 5,993.70 | 6,484.50 | 6,484.50 |
| O-2E | - | - | - | 6,484.50 | 6,617.70 | 6,828.00 | 7,183.80 | 7,663.50 | 7,663.50 |
| O-3E | - | - | - | 7,382.70 | 7,737.00 | 8,125.50 | 8,375.70 | 9,137.10 | 9,609.60 |
| O-4 | 6,294.60 | 7,286.40 | 7,773.60 | 7,881.00 | 8,332.20 | 8,816.40 | 9,420.00 | 10,214.40 | 10,509.90 |
| O-5 | 7,295.40 | 8,218.20 | 8,787.00 | 8,894.10 | 9,249.60 | 9,461.40 | 9,928.50 | 10,715.10 | 12,032.70 |
| O-6 | 8,751.30 | 9,613.80 | 10,245.00 | 10,245.00 | 10,284.30 | 10,725.00 | 10,783.50 | 11,396.40 | 13,751.10 |
| O-7 | 11,540.10 | 12,076.20 | 12,324.30 | 12,522.00 | 12,878.70 | 13,231.80 | 13,639.20 | 14,454.30 | 16,817.70 |
| O-8 | 13,888.50 | 14,343.90 | 14,645.40 | 14,729.40 | 15,106.50 | 15,735.30 | 15,882.00 | 16,651.80 | 18,598.20 |

Columns here are a selection. The calculator holds all 22 columns, up to over 40 years. Three details matter:

- **O-1E, O-2E and O-3E** are for officers with more than four years of active service as an enlisted member or warrant officer.
- **O-9 and O-10** start at over 20 years, at $18,999.90. The law caps generals and admirals at level II of the Executive Schedule and everyone else at level V, which was $15,408.30 a month in 2026 (37 U.S.C. 203).
- **The senior enlisted member of each service** earns a fixed $11,166.90, whatever the years.

Rank names differ by service while the grade and the pay stay the same. See [Marine Corps ranks](/study-guides/military-standards/marine-corps-ranks), [Space Force ranks](/study-guides/military-standards/space-force-ranks) or [Coast Guard ranks](/study-guides/military-standards/coast-guard-ranks) to match a title to its grade.

## What is the 2027 military pay raise?

The plan is 7 percent for E-1 to E-5, 6 percent for E-6 to O-3 and 5 percent for O-4 and above, from January 1, 2027. The President set it in a letter to Congress on August 26, 2026, under 37 U.S.C. 1009(e). Congress did not pass a different raise. The defense bill with a 6 percent ceiling failed in the House on December 16 and in the Senate on December 20.

On January 1, 2027 a signed pay order with the new table was still missing, and news reports did not agree on what comes next. If the President's plan is not carried out, the law gives every grade 3.6 percent (37 U.S.C. 1009(c)). So the amounts below are our estimates for the plan. We took each 2026 rate, added the planned percentage and rounded to the nearest 30 cents, because every cell in the official table is a multiple of 30 cents.

| Member | Years | 2026 basic pay | 2027 plan (estimate) | Change | 2027 BAS |
|---|---|---|---|---|---|
| New recruit, E-1 | 2 or less | $2,225.70 | $2,381.40 | +$155.70 | None in training |
| E-3 | Over 2 | $3,015.00 | $3,226.20 | +$211.20 | $486.80 |
| E-4 | Over 3 | $3,482.40 | $3,726.30 | +$243.90 | $486.80 |
| E-5 | Over 6 | $4,110.00 | $4,397.70 | +$287.70 | $486.80 |
| E-6 | Over 10 | $4,759.50 | $5,045.10 | +$285.60 | $486.80 |
| E-7 | Over 16 | $6,000.90 | $6,360.90 | +$360.00 | $486.80 |
| W-2 | Over 8 | $6,051.00 | $6,414.00 | +$363.00 | $335.38 |
| New officer, O-1 | 2 or less | $4,150.20 | $4,399.20 | +$249.00 | $335.38 |
| O-3 | Over 6 | $7,737.00 | $8,201.10 | +$464.10 | $335.38 |
| O-4 | Over 12 | $9,888.30 | $10,382.70 | +$494.40 | $335.38 |

Housing and food rates did not have to wait. BAH rose 2.3 percent on average on January 1, 2027. For the Charleston E-5 above, BAH went from $2,385 to $2,409. With the planned raise, that member's total would be about $7,293.50 a month. If your area's rate went down, you keep the old amount while you stay at the same station (37 U.S.C. 403).

## What comes out of military pay?

Basic pay and most special pays are taxed. BAH and BAS stay out of federal income tax (26 U.S.C. 134) and out of Social Security and Medicare, which count basic pay alone. These are the usual deductions:

| Deduction | How much | Can you change it? |
|---|---|---|
| Social Security | 6.2% of basic pay, up to $192,300 a year in 2027 | No |
| Medicare | 1.45% of basic pay | No |
| Federal income tax | Depends on your Form W-4 | Yes, through your W-4 |
| State income tax | Depends on your state of legal residence | Sometimes |
| SGLI life insurance | $26 a month for $500,000, including injury cover | Yes, lower it or decline |
| Thrift Savings Plan | The percentage you chose | Yes |

An E-5 on $4,110.00 has $314.42 taken for Social Security and Medicare. In a combat zone, the month's pay of an enlisted member or warrant officer is free of federal income tax (26 U.S.C. 112).

Keep the paper that proves your grade, dates and housing status: promotion orders, enlistment contract, lease and marriage certificate. Finance offices ask for exactly these when pay is wrong. A lockable box keeps them safe through a move.

{{product:fireproof-box}}

## When does your pay go up?

Four things raise it, and only one needs a decision by someone else.

- **Time.** Longevity raises come at over 2, 3 and 4 years, then every two years. Each grade stops growing at some point: E-4 at over 6 years, E-5 at over 12, O-3 at over 14.
- **Promotion.** Going from E-5 to E-6 at over 8 years added $312.90 a month in 2026. Soldiers can see how that is earned on our page about [Army promotion points](/study-guides/military-standards/army-promotion-points).
- **The yearly raise.** It normally follows the Employment Cost Index, unless the President or Congress sets another figure.
- **A move or a change in the family.** Both can change BAH, up or down.

Guard and Reserve members use the same chart. One drill pays one thirtieth of monthly basic pay, and a normal weekend is four drills. For an E-5 over 6 that was $548.00 a weekend in 2026. More guides on service rules are in the [military standards section](/study-guides/military-standards).

{{figure:infographic}}

## Sources

- [Executive Order 14368, Schedule 8: 2026 basic pay and cadet pay](https://www.govinfo.gov/content/pkg/FR-2025-12-23/pdf/2025-23844.pdf) (Federal Register, December 23, 2025)
- [House Document 119-189: the 2027 pay plan](https://www.govinfo.gov/content/pkg/CDOC-119hdoc189/html/CDOC-119hdoc189.htm) (August 26, 2026)
- [Status of H.R. 11244, the 2027 defense bill](https://www.govinfo.gov/bulkdata/BILLSTATUS/119/hr/BILLSTATUS-119hr11244.xml) (GovInfo record)
- [Military Times: the raise without a defense bill](https://www.militarytimes.com/news/2026/12/23/what-happens-to-troops-raises-without-a-defense-policy-bill/) (December 23, 2026) and [special pays that end December 31](https://www.militarytimes.com/pay-benefits/2026/12/28/troops-set-to-lose-military-special-pay-this-week/) (December 28, 2026)
- [Stars and Stripes: the Senate vote of December 20](https://www.stripes.com/theaters/us/2026-12-21/defense-policy-bill-not-yet-adopted-23825154.html) (December 21, 2026)
- [37 U.S.C. 351, hazardous duty pay and its end date](https://www.law.cornell.edu/uscode/text/37/351)
- [37 U.S.C. 1009, yearly pay adjustment](https://www.law.cornell.edu/uscode/text/37/1009), [203, rates and caps](https://www.law.cornell.edu/uscode/text/37/203), [205, years of service](https://www.law.cornell.edu/uscode/text/37/205), [206, drill pay](https://www.law.cornell.edu/uscode/text/37/206), [402, BAS](https://www.law.cornell.edu/uscode/text/37/402) and [403, BAH](https://www.law.cornell.edu/uscode/text/37/403)
- [26 U.S.C. 3121(i)(2)](https://www.law.cornell.edu/uscode/text/26/3121), [134](https://www.law.cornell.edu/uscode/text/26/134) and [112](https://www.law.cornell.edu/uscode/text/26/112), tax treatment
- [MyArmyBenefits: allowances and 2026 BAS](https://myarmybenefits.us.army.mil/Benefit-Library/Federal-Benefits/Allowances?serv=122)
- [DoD military compensation: BAS rates](https://militarypay.defense.gov/Pay/Allowances/BAS.aspx) (the site refuses automated reading; the 2027 figures come from a search copy and two guides that read the page on December 31, 2026)
- [Military Times, 2027 housing allowance](https://www.militarytimes.com/news/2026/12/10/troops-will-get-an-average-2-3-boost-in-their-2027-housing-allowance/) (December 10, 2026), including the Charleston rates
- [Social Security wage base for 2027](https://www.govinfo.gov/content/pkg/FR-2026-10-26/html/2026-21796.htm) and [VA, SGLI premiums](https://www.va.gov/life-insurance/options-eligibility/sgli/)
- [DFAS pay tables](https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/), where the official 2027 table will appear

Last checked: January 1, 2027.
