'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "pt-mais-valias",
  "revision": "2.0.0",
  "mode": "production",
  "templates": [
    "A",
    "C",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "PT",
    "jurisdiction": "PT-National",
    "taxYear": "2025-2026",
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-01",
    "authority": "Autoridade Tributária e Aduaneira (AT) · CIRS Art. 10.º, 43.º, 50.º, 51.º, 68.º",
    "officialUrl": "https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/codigo-do-irs-indice.aspx",
    "checkedAt": "2026-12-31",
    "timeZone": "Europe/Lisbon",
    "sources": [
      "Código do IRS (CIRS) Art. 10.º, 43.º, 44.º, 46.º, 50.º, 51.º, 68.º, 68.º-A",
      "Portaria n.º 382/2025/1 (2025 sales) & Portaria n.º 457/2026/1 (2026 sales)",
      "Decreto-Lei n.º 57/2024 (HPP 12-month fiscal domicile) & Decreto-Lei n.º 442-A/88 (pre-1989 exclusion)"
    ],
    "exclusions": [
      "Temporary non-HPP mortgage payoff exemption (Lei n.º 56/2023) expired 2024-12-31",
      "Excludes municipal surtaxes, tax credits, deductions, and building-plot pre-1989 carve-outs"
    ]
  },
  "ruleSets": [
    {
      "id": "pt-mv-2025",
      "from": "2025-01-01",
      "toExclusive": "2026-01-01",
      "paramsRef": "pt2025"
    },
    {
      "id": "pt-mv-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "pt2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ",",
    "group": ".",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "buyPriceCents",
      "type": "money",
      "min": "0",
      "max": "1000000000000",
      "default": "180000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "buyDate",
      "type": "date",
      "default": "2018-05-15",
      "privacy": "private",
      "required": true
    },
    {
      "id": "sellPriceCents",
      "type": "money",
      "min": "0",
      "max": "1000000000000",
      "default": "310000",
      "privacy": "private",
      "required": true
    },
    {
      "id": "sellDate",
      "type": "date",
      "default": "2026-06-20",
      "privacy": "private",
      "required": true
    },
    {
      "id": "buyCostsCents",
      "type": "money",
      "min": "0",
      "max": "1000000000000",
      "default": "7200",
      "privacy": "private",
      "required": true
    },
    {
      "id": "sellCostsCents",
      "type": "money",
      "min": "0",
      "max": "1000000000000",
      "default": "15500",
      "privacy": "private",
      "required": true
    },
    {
      "id": "improvementCents",
      "type": "money",
      "min": "0",
      "max": "1000000000000",
      "default": "8500",
      "privacy": "private",
      "required": true
    },
    {
      "id": "regime",
      "type": "enum",
      "options": [
        "standard",
        "hpp"
      ],
      "default": "standard",
      "privacy": "private",
      "required": true
    },
    {
      "id": "mortgageAmortizedCents",
      "type": "money",
      "min": "0",
      "max": "1000000000000",
      "default": "0",
      "privacy": "private",
      "required": true
    },
    {
      "id": "reinvestedCents",
      "type": "money",
      "min": "0",
      "max": "1000000000000",
      "default": "0",
      "privacy": "private",
      "required": true
    },
    {
      "id": "hpp12MonthsMet",
      "type": "boolean",
      "default": true,
      "privacy": "private",
      "required": true
    },
    {
      "id": "pre1989Exempt",
      "type": "boolean",
      "default": true,
      "privacy": "private",
      "required": true
    },
    {
      "id": "otherIncomeCents",
      "type": "money",
      "min": "0",
      "max": "1000000000000",
      "default": "28000",
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "lisbon-standard",
      "kind": "synthetic",
      "values": {
        "buyDate": "2018-05-15",
        "sellDate": "2026-06-20",
        "buyPriceCents": "180000",
        "sellPriceCents": "310000",
        "buyCostsCents": "7200",
        "sellCostsCents": "15500",
        "improvementCents": "8500",
        "regime": "standard",
        "mortgageAmortizedCents": "0",
        "reinvestedCents": "0",
        "hpp12MonthsMet": true,
        "pre1989Exempt": true,
        "otherIncomeCents": "28000"
      }
    },
    {
      "id": "hpp-reinvest",
      "kind": "synthetic",
      "values": {
        "buyDate": "2019-03-10",
        "sellDate": "2026-07-15",
        "buyPriceCents": "210000",
        "sellPriceCents": "365000",
        "buyCostsCents": "8400",
        "sellCostsCents": "18250",
        "improvementCents": "6000",
        "regime": "hpp",
        "mortgageAmortizedCents": "95000",
        "reinvestedCents": "200000",
        "hpp12MonthsMet": true,
        "pre1989Exempt": true,
        "otherIncomeCents": "32000"
      }
    }
  ],
  "params": {
    "pt2025": {
      "tableYear": "2025",
      "portaria": "Portaria n.º 382/2025/1",
      "coefficientsX100": {
        "1970": "6689",
        "1971": "6137",
        "1972": "5682",
        "1973": "5073",
        "1974": "4059",
        "1975": "3546",
        "1976": "2979",
        "1977": "2346",
        "1978": "1923",
        "1979": "1551",
        "1980": "1268",
        "1981": "1057",
        "1982": "863",
        "1983": "688",
        "1984": "533",
        "1985": "448",
        "1986": "401",
        "1987": "367",
        "1988": "333",
        "1989": "300",
        "1990": "269",
        "1991": "238",
        "1992": "218",
        "1993": "201",
        "1994": "192",
        "1995": "184",
        "1996": "180",
        "1997": "177",
        "1998": "172",
        "1999": "170",
        "2000": "167",
        "2001": "155",
        "2002": "149",
        "2003": "145",
        "2004": "143",
        "2005": "140",
        "2006": "134",
        "2007": "132",
        "2008": "128",
        "2009": "130",
        "2010": "128",
        "2011": "124",
        "2012": "120",
        "2013": "120",
        "2014": "120",
        "2015": "120",
        "2016": "119",
        "2017": "118",
        "2018": "117",
        "2019": "117",
        "2020": "117",
        "2021": "116",
        "2022": "106",
        "2023": "102",
        "2024": "100",
        "2025": "100"
      },
      "irsBrackets": [
        {
          "upTo": "805900",
          "rateNum": "1250"
        },
        {
          "upTo": "1216000",
          "rateNum": "1600"
        },
        {
          "upTo": "1723300",
          "rateNum": "2150"
        },
        {
          "upTo": "2230600",
          "rateNum": "2440"
        },
        {
          "upTo": "2840000",
          "rateNum": "3140"
        },
        {
          "upTo": "4162900",
          "rateNum": "3490"
        },
        {
          "upTo": "4498700",
          "rateNum": "4310"
        },
        {
          "upTo": "8369600",
          "rateNum": "4460"
        },
        {
          "upTo": null,
          "rateNum": "4800"
        }
      ],
      "solidarityTiers": [
        {
          "upTo": "8000000",
          "rateNum": "0"
        },
        {
          "upTo": "25000000",
          "rateNum": "250"
        },
        {
          "upTo": null,
          "rateNum": "500"
        }
      ]
    },
    "pt2026": {
      "tableYear": "2026",
      "portaria": "Portaria n.º 457/2026/1",
      "coefficientsX100": {
        "1970": "6842",
        "1971": "6277",
        "1972": "5812",
        "1973": "5189",
        "1974": "4152",
        "1975": "3627",
        "1976": "3047",
        "1977": "2400",
        "1978": "1967",
        "1979": "1586",
        "1980": "1297",
        "1981": "1081",
        "1982": "883",
        "1983": "704",
        "1984": "545",
        "1985": "458",
        "1986": "410",
        "1987": "375",
        "1988": "341",
        "1989": "307",
        "1990": "275",
        "1991": "243",
        "1992": "223",
        "1993": "206",
        "1994": "196",
        "1995": "188",
        "1996": "184",
        "1997": "181",
        "1998": "176",
        "1999": "174",
        "2000": "171",
        "2001": "158",
        "2002": "152",
        "2003": "148",
        "2004": "146",
        "2005": "143",
        "2006": "137",
        "2007": "135",
        "2008": "131",
        "2009": "133",
        "2010": "131",
        "2011": "127",
        "2012": "123",
        "2013": "123",
        "2014": "123",
        "2015": "123",
        "2016": "122",
        "2017": "121",
        "2018": "120",
        "2019": "120",
        "2020": "120",
        "2021": "119",
        "2022": "108",
        "2023": "104",
        "2024": "102",
        "2025": "100",
        "2026": "100"
      },
      "irsBrackets": [
        {
          "upTo": "834200",
          "rateNum": "1220"
        },
        {
          "upTo": "1258700",
          "rateNum": "1520"
        },
        {
          "upTo": "1783800",
          "rateNum": "2070"
        },
        {
          "upTo": "2308900",
          "rateNum": "2360"
        },
        {
          "upTo": "2939700",
          "rateNum": "3060"
        },
        {
          "upTo": "4309000",
          "rateNum": "3460"
        },
        {
          "upTo": "4656600",
          "rateNum": "4310"
        },
        {
          "upTo": "8663400",
          "rateNum": "4460"
        },
        {
          "upTo": null,
          "rateNum": "4800"
        }
      ],
      "solidarityTiers": [
        {
          "upTo": "8000000",
          "rateNum": "0"
        },
        {
          "upTo": "25000000",
          "rateNum": "250"
        },
        {
          "upTo": null,
          "rateNum": "500"
        }
      ]
    }
  },
  "nodes": [
    {
      "id": "dateOrderCheck",
      "op": "date.days",
      "args": [
        "$in.buyDate",
        "$in.sellDate"
      ],
      "includeStart": true,
      "includeEnd": true,
      "errorField": "sellDate"
    },
    {
      "id": "holdingTenure",
      "op": "date.tenure",
      "args": [
        "$in.buyDate",
        "$in.sellDate"
      ],
      "feb29Policy": "feb28",
      "requires": [
        "$n.dateOrderCheck"
      ],
      "errorField": "sellDate"
    },
    {
      "id": "buyEpochTenure",
      "op": "date.tenure",
      "args": [
        "1900-01-01",
        "$in.buyDate"
      ],
      "feb29Policy": "feb28",
      "errorField": "buyDate"
    },
    {
      "id": "buyYear",
      "op": "math.add",
      "args": [
        {
          "int": "1900"
        },
        "$n.buyEpochTenure.fullYears"
      ]
    },
    {
      "id": "clampedBuyYear",
      "op": "math.max",
      "args": [
        "$n.buyYear",
        {
          "int": "1970"
        }
      ]
    },
    {
      "id": "isPre1989Date",
      "op": "logic.lt",
      "args": [
        "$n.buyYear",
        {
          "int": "1989"
        }
      ]
    },
    {
      "id": "pre1989Applied",
      "op": "logic.and",
      "args": [
        "$n.isPre1989Date",
        "$in.pre1989Exempt"
      ]
    },
    {
      "id": "fullMonthsGt24",
      "op": "logic.gt",
      "args": [
        "$n.holdingTenure.fullMonths",
        {
          "int": "24"
        }
      ]
    },
    {
      "id": "fullMonthsEq24",
      "op": "logic.eq",
      "args": [
        "$n.holdingTenure.fullMonths",
        {
          "int": "24"
        }
      ]
    },
    {
      "id": "remDaysPos",
      "op": "logic.gt",
      "args": [
        "$n.holdingTenure.remDays",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "eq24AndOver",
      "op": "logic.and",
      "args": [
        "$n.fullMonthsEq24",
        "$n.remDaysPos"
      ]
    },
    {
      "id": "over24Months",
      "op": "logic.or",
      "args": [
        "$n.fullMonthsGt24",
        "$n.eq24AndOver"
      ]
    },
    {
      "id": "rawCoeffStr",
      "op": "lookup.exact",
      "args": [
        "$p.coefficientsX100",
        "$n.clampedBuyYear"
      ]
    },
    {
      "id": "rawCoeffX100",
      "op": "math.add",
      "args": [
        "$n.rawCoeffStr",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "coefficientX100",
      "op": "logic.if",
      "args": [
        "$n.over24Months",
        "$n.rawCoeffX100",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "coefficientApplied",
      "op": "logic.gt",
      "args": [
        "$n.coefficientX100",
        {
          "int": "100"
        }
      ]
    },
    {
      "id": "updatedBuyCents",
      "op": "math.mulDivRound",
      "args": [
        "$in.buyPriceCents",
        "$n.coefficientX100",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "buyAndSellCosts",
      "op": "math.add",
      "args": [
        "$in.buyCostsCents",
        "$in.sellCostsCents"
      ]
    },
    {
      "id": "totalExpensesCents",
      "op": "math.add",
      "args": [
        "$n.buyAndSellCosts",
        "$in.improvementCents"
      ]
    },
    {
      "id": "totalBasisCents",
      "op": "math.add",
      "args": [
        "$n.updatedBuyCents",
        "$n.totalExpensesCents"
      ]
    },
    {
      "id": "grossGainCents",
      "op": "math.sub",
      "args": [
        "$in.sellPriceCents",
        "$n.totalBasisCents"
      ],
      "requires": [
        "$n.dateOrderCheck"
      ]
    },
    {
      "id": "posGrossGain",
      "op": "math.max",
      "args": [
        "$n.grossGainCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isPositiveGain",
      "op": "logic.gt",
      "args": [
        "$n.grossGainCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isCapitalLoss",
      "op": "logic.lt",
      "args": [
        "$n.grossGainCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "isHpp",
      "op": "logic.eq",
      "args": [
        "$in.regime",
        {
          "literal": "hpp"
        }
      ]
    },
    {
      "id": "rawAmountToReinvest",
      "op": "math.sub",
      "args": [
        "$in.sellPriceCents",
        "$in.mortgageAmortizedCents"
      ]
    },
    {
      "id": "amountToReinvestHpp",
      "op": "math.max",
      "args": [
        "$n.rawAmountToReinvest",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "notPre1989",
      "op": "logic.not",
      "args": [
        "$n.pre1989Applied"
      ]
    },
    {
      "id": "activeHppTarget",
      "op": "logic.and",
      "args": [
        "$n.notPre1989",
        "$n.isPositiveGain",
        "$n.isHpp"
      ]
    },
    {
      "id": "amountToReinvestCents",
      "op": "logic.if",
      "args": [
        "$n.activeHppTarget",
        "$n.amountToReinvestHpp",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "safeReinvestDen",
      "op": "math.max",
      "args": [
        "$n.amountToReinvestHpp",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "isZeroReinvestTarget",
      "op": "logic.eq",
      "args": [
        "$n.amountToReinvestHpp",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "reinvestCoversTarget",
      "op": "logic.gte",
      "args": [
        "$in.reinvestedCents",
        "$n.amountToReinvestHpp"
      ]
    },
    {
      "id": "isFullReinvestCond",
      "op": "logic.or",
      "args": [
        "$n.isZeroReinvestTarget",
        "$n.reinvestCoversTarget"
      ]
    },
    {
      "id": "hppEligibleGain",
      "op": "logic.and",
      "args": [
        "$n.isPositiveGain",
        "$n.isHpp",
        "$in.hpp12MonthsMet"
      ]
    },
    {
      "id": "activeHppGain",
      "op": "logic.and",
      "args": [
        "$n.notPre1989",
        "$n.hppEligibleGain"
      ]
    },
    {
      "id": "isHppFull",
      "op": "logic.and",
      "args": [
        "$n.activeHppGain",
        "$n.isFullReinvestCond"
      ]
    },
    {
      "id": "hasPositiveReinvest",
      "op": "logic.gt",
      "args": [
        "$in.reinvestedCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "notFullReinvest",
      "op": "logic.not",
      "args": [
        "$n.isFullReinvestCond"
      ]
    },
    {
      "id": "isHppPartial",
      "op": "logic.and",
      "args": [
        "$n.activeHppGain",
        "$n.notFullReinvest",
        "$n.hasPositiveReinvest"
      ]
    },
    {
      "id": "partialExemptRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.posGrossGain",
        "$in.reinvestedCents",
        "$n.safeReinvestDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "partialRatioRaw",
      "op": "math.mulDivRound",
      "args": [
        "$in.reinvestedCents",
        {
          "int": "1000"
        },
        "$n.safeReinvestDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "exemptIfPartial",
      "op": "logic.if",
      "args": [
        "$n.isHppPartial",
        "$n.partialExemptRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "exemptIfNotPre89",
      "op": "logic.if",
      "args": [
        "$n.isHppFull",
        "$n.posGrossGain",
        "$n.exemptIfPartial"
      ]
    },
    {
      "id": "exemptGainCents",
      "op": "logic.if",
      "args": [
        "$n.pre1989Applied",
        "$n.posGrossGain",
        "$n.exemptIfNotPre89"
      ]
    },
    {
      "id": "remainingGainCents",
      "op": "math.sub",
      "args": [
        "$n.posGrossGain",
        "$n.exemptGainCents"
      ]
    },
    {
      "id": "ratioIfPartial",
      "op": "logic.if",
      "args": [
        "$n.isHppPartial",
        "$n.partialRatioRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "reinvestRatioTenths",
      "op": "logic.if",
      "args": [
        "$n.isHppFull",
        {
          "int": "1000"
        },
        "$n.ratioIfPartial"
      ]
    },
    {
      "id": "taxableGainCents",
      "op": "math.divRound",
      "args": [
        "$n.remainingGainCents",
        {
          "int": "2"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "baseProgIrs",
      "op": "tier.progressive",
      "args": [
        "$in.otherIncomeCents",
        "$p.irsBrackets"
      ],
      "rateDenominator": 10000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "baseSolidarity",
      "op": "tier.progressive",
      "args": [
        "$in.otherIncomeCents",
        "$p.solidarityTiers"
      ],
      "rateDenominator": 10000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "baseTotalIrs",
      "op": "math.add",
      "args": [
        "$n.baseProgIrs",
        "$n.baseSolidarity"
      ]
    },
    {
      "id": "combinedIncomeCents",
      "op": "math.add",
      "args": [
        "$in.otherIncomeCents",
        "$n.taxableGainCents"
      ]
    },
    {
      "id": "combProgIrs",
      "op": "tier.progressive",
      "args": [
        "$n.combinedIncomeCents",
        "$p.irsBrackets"
      ],
      "rateDenominator": 10000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "combSolidarity",
      "op": "tier.progressive",
      "args": [
        "$n.combinedIncomeCents",
        "$p.solidarityTiers"
      ],
      "rateDenominator": 10000,
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "combTotalIrs",
      "op": "math.add",
      "args": [
        "$n.combProgIrs",
        "$n.combSolidarity"
      ]
    },
    {
      "id": "rawEstIrs",
      "op": "math.sub",
      "args": [
        "$n.combTotalIrs",
        "$n.baseTotalIrs"
      ]
    },
    {
      "id": "estimatedIrsCents",
      "op": "math.max",
      "args": [
        "$n.rawEstIrs",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "hasCombinedIncome",
      "op": "logic.gt",
      "args": [
        "$n.combinedIncomeCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "marginalRateBps",
      "op": "logic.if",
      "args": [
        "$n.hasCombinedIncome",
        "$n.combProgIrs.marginalRateNum",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "effectiveMortgageCents",
      "op": "logic.if",
      "args": [
        "$n.isHpp",
        "$in.mortgageAmortizedCents",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "netAfterSellCosts",
      "op": "math.sub",
      "args": [
        "$in.sellPriceCents",
        "$in.sellCostsCents"
      ]
    },
    {
      "id": "netAfterMortgage",
      "op": "math.sub",
      "args": [
        "$n.netAfterSellCosts",
        "$n.effectiveMortgageCents"
      ]
    },
    {
      "id": "netProceedsAfterTaxCents",
      "op": "math.sub",
      "args": [
        "$n.netAfterMortgage",
        "$n.estimatedIrsCents"
      ],
      "requires": [
        "$n.dateOrderCheck"
      ]
    },
    {
      "id": "safeGrossDen",
      "op": "math.max",
      "args": [
        "$n.grossGainCents",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "rawEffPctTenths",
      "op": "math.mulDivRound",
      "args": [
        "$n.estimatedIrsCents",
        {
          "int": "1000"
        },
        "$n.safeGrossDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "effectiveOnGainTenths",
      "op": "logic.if",
      "args": [
        "$n.isPositiveGain",
        "$n.rawEffPctTenths",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "stReinvOrNo",
      "op": "logic.if",
      "args": [
        "$n.hasPositiveReinvest",
        {
          "literal": "hppPartialExempt"
        },
        {
          "literal": "hppNoReinvest"
        }
      ]
    },
    {
      "id": "stHppElig",
      "op": "logic.if",
      "args": [
        "$n.isFullReinvestCond",
        {
          "literal": "hppFullExempt"
        },
        "$n.stReinvOrNo"
      ]
    },
    {
      "id": "stHpp",
      "op": "logic.if",
      "args": [
        "$in.hpp12MonthsMet",
        "$n.stHppElig",
        {
          "literal": "hppIneligible"
        }
      ]
    },
    {
      "id": "stGain",
      "op": "logic.if",
      "args": [
        "$n.isHpp",
        "$n.stHpp",
        {
          "literal": "taxable50"
        }
      ]
    },
    {
      "id": "stNonGain",
      "op": "logic.if",
      "args": [
        "$n.isCapitalLoss",
        {
          "literal": "capitalLoss"
        },
        {
          "literal": "breakEven"
        }
      ]
    },
    {
      "id": "stNotPre89",
      "op": "logic.if",
      "args": [
        "$n.isPositiveGain",
        "$n.stGain",
        "$n.stNonGain"
      ]
    },
    {
      "id": "status",
      "op": "logic.if",
      "args": [
        "$n.pre1989Applied",
        {
          "literal": "pre1989Exempt"
        },
        "$n.stNotPre89"
      ],
      "requires": [
        "$n.dateOrderCheck"
      ]
    },
    {
      "id": "portaria",
      "op": "const",
      "value": "$p.portaria"
    },
    {
      "id": "tableYear",
      "op": "const",
      "value": "$p.tableYear"
    }
  ],
  "outputs": [
    {
      "id": "fullYears",
      "ref": "$n.holdingTenure.fullYears",
      "type": "integer"
    },
    {
      "id": "fullMonths",
      "ref": "$n.holdingTenure.fullMonths",
      "type": "integer"
    },
    {
      "id": "remMonths",
      "ref": "$n.holdingTenure.remMonths",
      "type": "integer"
    },
    {
      "id": "remDays",
      "ref": "$n.holdingTenure.remDays",
      "type": "integer"
    },
    {
      "id": "over24Months",
      "ref": "$n.over24Months",
      "type": "boolean"
    },
    {
      "id": "buyYear",
      "ref": "$n.buyYear",
      "type": "integer"
    },
    {
      "id": "isPre1989Date",
      "ref": "$n.isPre1989Date",
      "type": "boolean"
    },
    {
      "id": "pre1989Applied",
      "ref": "$n.pre1989Applied",
      "type": "boolean"
    },
    {
      "id": "coefficientX100",
      "ref": "$n.coefficientX100",
      "type": "integer"
    },
    {
      "id": "coefficientApplied",
      "ref": "$n.coefficientApplied",
      "type": "boolean"
    },
    {
      "id": "portaria",
      "ref": "$n.portaria",
      "type": "text"
    },
    {
      "id": "tableYear",
      "ref": "$n.tableYear",
      "type": "text"
    },
    {
      "id": "updatedBuyCents",
      "ref": "$n.updatedBuyCents",
      "type": "money"
    },
    {
      "id": "totalExpensesCents",
      "ref": "$n.totalExpensesCents",
      "type": "money"
    },
    {
      "id": "grossGainCents",
      "ref": "$n.grossGainCents",
      "type": "money"
    },
    {
      "id": "amountToReinvestCents",
      "ref": "$n.amountToReinvestCents",
      "type": "money"
    },
    {
      "id": "reinvestRatioTenths",
      "ref": "$n.reinvestRatioTenths",
      "type": "decimal",
      "scale": 1,
      "unit": "%"
    },
    {
      "id": "exemptGainCents",
      "ref": "$n.exemptGainCents",
      "type": "money"
    },
    {
      "id": "remainingGainCents",
      "ref": "$n.remainingGainCents",
      "type": "money"
    },
    {
      "id": "taxableGainCents",
      "ref": "$n.taxableGainCents",
      "type": "money"
    },
    {
      "id": "estimatedIrsCents",
      "ref": "$n.estimatedIrsCents",
      "type": "money"
    },
    {
      "id": "marginalRateBps",
      "ref": "$n.marginalRateBps",
      "type": "integer",
      "unit": "bps"
    },
    {
      "id": "effectiveOnGainTenths",
      "ref": "$n.effectiveOnGainTenths",
      "type": "decimal",
      "scale": 1,
      "unit": "%"
    },
    {
      "id": "netProceedsAfterTaxCents",
      "ref": "$n.netProceedsAfterTaxCents",
      "type": "money"
    },
    {
      "id": "status",
      "ref": "$n.status",
      "type": "text"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "taxableGainCents",
          "estimatedIrsCents",
          "netProceedsAfterTaxCents"
        ]
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "property",
      "regime",
      "result"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "PT-MV-LAW1-NONHPP-C100",
      "PT-MV-LAW2-2022-C108",
      "PT-MV-LAW3-HPP-FULL",
      "PT-MV-LAW4-HPP-50PCT",
      "PT-MV-LAW5-CAPITAL-LOSS",
      "PT-MV-STD-2026-LISBON",
      "PT-MV-STD-2025-PORTARIA",
      "PT-MV-HPP-2026-SAMPLE",
      "PT-MV-HPP-INELIGIBLE-12M",
      "PT-MV-PRE1989-EXEMPT",
      "PT-MV-BREAKEVEN",
      "PT-MV-SOLIDARITY-HI"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": true,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
