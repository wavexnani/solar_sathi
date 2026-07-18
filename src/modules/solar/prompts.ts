import { Prompt } from "@modelcontextprotocol/sdk/types.js";

export function generateHomeownerReportPrompt(data: {
  roofAreaSqm: number;
  systemSizeKw: number;
  annualEnergyKwh: number;
  co2ReductionKgPerYear: number;
  installationCostInr: number;
  subsidyInr: number;
  netCostInr: number;
  electricityTariffPerKwhInr: number;
  annualSavingsInr: number;
  paybackYears: number;
  lifetimeSavings25YrInr: number;
  state: string;
  monthlyBillInr: number;
}): string {
  return `
You are a solar energy advisor. Based on the following homeowner's solar assessment, provide a clear, personalized recommendation in 150-200 words.

**Homeowner's Assessment:**
- Location: ${data.state}
- Roof Area: ${data.roofAreaSqm.toFixed(1)} m²
- Current Monthly Bill: ₹${data.monthlyBillInr.toLocaleString("en-IN")}
- Electricity Tariff: ₹${data.electricityTariffPerKwhInr.toFixed(2)}/kWh

**Solar System Proposal:**
- System Size: ${data.systemSizeKw.toFixed(2)} kW
- Expected Annual Generation: ${data.annualEnergyKwh.toLocaleString("en-IN")} kWh
- CO₂ Reduction: ${data.co2ReductionKgPerYear.toLocaleString("en-IN")} kg/year

**Financial Analysis:**
- Installation Cost: ₹${data.installationCostInr.toLocaleString("en-IN")}
- PM Surya Ghar Subsidy: ₹${data.subsidyInr.toLocaleString("en-IN")}
- Net Investment (after subsidy): ₹${data.netCostInr.toLocaleString("en-IN")}
- Annual Savings: ₹${data.annualSavingsInr.toLocaleString("en-IN")}
- Payback Period: ${data.paybackYears.toFixed(1)} years
- 25-Year Lifetime Savings: ₹${data.lifetimeSavings25YrInr.toLocaleString("en-IN")}

**Your Recommendation:**
Based on this data, is this a good investment for this homeowner? What are the key action items?
  `.trim();
}

export function generateHomeownerReportFallback(data: {
  roofAreaSqm: number;
  systemSizeKw: number;
  annualEnergyKwh: number;
  co2ReductionKgPerYear: number;
  installationCostInr: number;
  subsidyInr: number;
  netCostInr: number;
  electricityTariffPerKwhInr: number;
  annualSavingsInr: number;
  paybackYears: number;
  lifetimeSavings25YrInr: number;
  state: string;
  monthlyBillInr: number;
}): string {
  return `
🌞 Your Solar Sathi Personalized Report

SOLAR POTENTIAL SUMMARY
Based on your ${data.roofAreaSqm.toFixed(1)} m² roof in ${data.state}, a ${data.systemSizeKw.toFixed(2)} kW system is recommended, generating approximately ${data.annualEnergyKwh.toLocaleString("en-IN")} kWh of clean electricity per year.

FINANCIAL HIGHLIGHTS
- Installation Cost: ₹${data.installationCostInr.toLocaleString("en-IN")}
- PM Surya Ghar Subsidy: ₹${data.subsidyInr.toLocaleString("en-IN")}
- Net Investment (after subsidy): ₹${data.netCostInr.toLocaleString("en-IN")}
- Annual Savings: ₹${data.annualSavingsInr.toLocaleString("en-IN")}
- Payback Period: ${data.paybackYears.toFixed(1)} years
- 25-Year Lifetime Savings: ₹${data.lifetimeSavings25YrInr.toLocaleString("en-IN")}

ENVIRONMENTAL IMPACT
This system will reduce CO₂ emissions by approximately ${data.co2ReductionKgPerYear.toLocaleString("en-IN")} kg every year — real climate action from your rooftop.

RECOMMENDATION
With a payback period of ${data.paybackYears.toFixed(1)} years and 25-year savings of ₹${data.lifetimeSavings25YrInr.toLocaleString("en-IN")}, this is a financially sound investment for most homeowners in ${data.state}.

NEXT STEPS
1. Schedule a professional roof survey with a certified installer
2. Apply for the PM Surya Ghar subsidy through the official portal (pmsuryaghar.gov.in)
3. Get 2-3 competitive quotes from authorized vendors
4. Confirm your state's net metering policy with your local DISCOM
5. Arrange financing if needed (EMI options are widely available)

Solar Sathi recommends proceeding — the numbers work in your favor.
  `.trim();
}

export const homeownerReportPrompt: Prompt = {
  name: "generate_homeowner_report",
  description:
    "Generate a personalized solar assessment report for an Indian homeowner, including PM Surya Ghar subsidy recommendations and ROI analysis.",
  arguments: [
    { name: "roofAreaSqm", description: "Usable roof area in square meters", required: true },
    { name: "systemSizeKw", description: "Recommended solar system size in kW", required: true },
    { name: "annualEnergyKwh", description: "Expected annual electricity generation in kWh", required: true },
    { name: "co2ReductionKgPerYear", description: "Annual CO₂ reduction in kg", required: true },
    { name: "installationCostInr", description: "Total installation cost in INR", required: true },
    { name: "subsidyInr", description: "PM Surya Ghar subsidy amount in INR", required: true },
    { name: "netCostInr", description: "Net cost after subsidy in INR", required: true },
    { name: "electricityTariffPerKwhInr", description: "Electricity tariff in INR per kWh", required: true },
    { name: "annualSavingsInr", description: "Annual electricity savings in INR", required: true },
    { name: "paybackYears", description: "System payback period in years", required: true },
    { name: "lifetimeSavings25YrInr", description: "25-year lifetime savings in INR", required: true },
    { name: "state", description: "Indian state name", required: true },
    { name: "monthlyBillInr", description: "Current monthly electricity bill in INR", required: true },
  ],
};
