/**
 * End-to-end test client demonstrating the full Solar Sathi tool chain.
 *
 * Flow:
 * 1. get_solar_irradiance (for a location)
 * 2. calculate_solar_capacity (based on bill & roof)
 * 3. estimate_installation_cost
 * 4. calculate_subsidy
 * 5. calculate_roi
 * 6. calculate_environmental_impact
 * 7. generate_homeowner_report (LLM-based or fallback)
 *
 * Run: npm run test:full-chain
 */

import * as solarTools from "../src/modules/solar/tools.js";
import { generateHomeownerReportPrompt, generateHomeownerReportFallback } from "../src/modules/solar/prompts.js";
import { llmService } from "../src/services/llm.service.js";

async function runFullChain() {
  console.log("🌞 Solar Sathi - Full Tool Chain Test\n");

  try {
    // Step 1: Get solar irradiance for Kochi, Kerala
    console.log("📍 Step 1: Fetching solar irradiance for Kochi, Kerala...");
    const irradianceData = await solarTools.getSolarIrradiance(9.9312, 76.2673);
    console.log("✅ Irradiance Data:", JSON.stringify(irradianceData, null, 2));

    // Step 2: Calculate capacity
    console.log("\n📊 Step 2: Calculating recommended solar capacity...");
    const state = "Kerala";
    const monthlyBill = 8000; // ₹
    const tariffPerKwh = 7.5; // ₹/kWh
    const capacityData = solarTools.calculateSolarCapacity(monthlyBill, tariffPerKwh, 400);
    console.log("✅ Capacity Data:", JSON.stringify(capacityData, null, 2));

    // Step 3: Estimate installation cost
    console.log("\n💰 Step 3: Estimating installation cost...");
    const costData = solarTools.estimateInstallationCost(capacityData.capacity_kw);
    console.log("✅ Cost Data:", JSON.stringify(costData, null, 2));

    // Step 4: Calculate subsidy
    console.log("\n🎁 Step 4: Calculating PM Surya Ghar subsidy...");
    const subsidyData = solarTools.calculateSubsidy(capacityData.capacity_kw);
    console.log("✅ Subsidy Data:", JSON.stringify(subsidyData, null, 2));

    // Step 5: Calculate ROI
    console.log("\n📈 Step 5: Calculating ROI metrics...");
    const roiData = solarTools.calculateROI(costData.total_cost_inr, subsidyData.total_subsidy_inr, monthlyBill);
    console.log("✅ ROI Data:", JSON.stringify(roiData, null, 2));

    // Step 6: Calculate environmental impact
    console.log("\n🌱 Step 6: Calculating environmental impact...");
    const environmentalData = solarTools.calculateEnvironmentalImpact(capacityData.capacity_kw);
    console.log("✅ Environmental Data:", JSON.stringify(environmentalData, null, 2));

    // Step 7: Generate homeowner report
    console.log("\n📄 Step 7: Generating homeowner report...");

    // Map all six tool outputs into the single flat object the report functions expect.
    // Roof area comes in as sqft from the tools; convert to sqm for the report (1 sqft = 0.0929 sqm).
    const reportData = {
      roofAreaSqm: capacityData.required_roof_area_sqft * 0.0929,
      systemSizeKw: capacityData.capacity_kw,
      annualEnergyKwh: environmentalData.annual_energy_kwh,
      co2ReductionKgPerYear: environmentalData.co2_reduction_kg,
      installationCostInr: costData.total_cost_inr,
      subsidyInr: subsidyData.total_subsidy_inr,
      netCostInr: roiData.final_cost_after_subsidy,
      electricityTariffPerKwhInr: tariffPerKwh,
      annualSavingsInr: roiData.annual_savings,
      paybackYears: roiData.payback_period_years,
      lifetimeSavings25YrInr: roiData.lifetime_savings_25yr,
      state,
      monthlyBillInr: monthlyBill,
    };

    const promptText = generateHomeownerReportPrompt(reportData);

    console.log(process.env.OPENAI_API_KEY ? "🤖 Using live LLM..." : "⚠️  No API key found, will fall back if needed...");
    const llmResult = await llmService.generateHomeownerReport(promptText);

    const report = llmResult.success ? llmResult.content : generateHomeownerReportFallback(reportData);

    console.log("\n✅ Report Generated:\n");
    console.log(report);

    console.log("\n✨ Full chain completed successfully!");
  } catch (error) {
    console.error("❌ Error:", error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}

runFullChain();
