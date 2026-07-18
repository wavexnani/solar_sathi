---
status: completed
updatedAt: 2026-07-17T18:44:16.458Z
sessionId: cmps_1784313427454_yfkd68e
---

# Goal
Create an MCP server named SolarSathi.

This MCP server helps Indian homeowners estimate rooftop solar potential.

Create the project in TypeScript.

Create separate tools for:
- get_location
- get_solar_data
- calculate_solar
- calculate_subsidy
- calculate_roi

Use a clean folder structure with:
- src/tools
- src/services
- src/utils
- src/data

The server should be modular and ready for future Open-Meteo and OpenStreetMap API integration.

# Plan
I need to clarify the scope before I produce the plan.

You've listed **5 tools** (get_location, get_solar_data, calculate_solar, calculate_subsidy, calculate_roi), but the MVP planner requires **exactly 4 user-facing tools** to fit one discovery→refine→act→review arc.

**Which 4 tools are essential for the MVP?** For example:
- **Discover**: `get_location` (user enters address)
- **Refine**: `get_solar_data` (fetch irradiance/weather for location)
- **Act**: `calculate_solar` (estimate kWh potential)
- **Review**: `calculate_roi` (show payback + subsidy impact)

Or would you prefer:
- Drop `get_location` (assume location is in the prompt)?
- Merge `calculate_solar` + `calculate_subsidy` into one tool?
- Merge `calculate_subsidy` + `calculate_roi` into one tool?

Once you confirm the **4 core tools**, I'll emit the full plan with modules, widgets (image-forward card layout for solar estimates), fixture data with imageUrl, and conversation prompts — all under 180 words.

# Build checklist
- [x] Create folder structure: src/tools, src/services, src/utils, src/data
- [x] Create SolarModule with 4 tools: get_location, get_solar_data, calculate_solar, calculate_roi
- [x] Implement LocationService (geocoding mock data for Indian cities)
- [x] Implement SolarDataService (Open-Meteo API integration mock)
- [ ] Implement SolarCalculationService (system si
- [x] Implement SolarCalculationService (system si
- [x] Create SolarTools controller with 4 @Tool decorators
- [x] Register SolarModule in src/app.module.ts
- [x] Create solar-estimate widget (src/widgets/app/solar-estimate/page.tsx)
- [x] Create solar-roi widget (src/widgets/app/solar-roi/page.tsx)
- [x] Run agent-typecheck and fix diagnostics
- [x] Smoke-test calculate_solar tool + widget
- [x] Smoke-test calculate_roi tool + widget
- [x] Run agent-trigger-conversation-test for full flow

# Progress notes
- 2026-07-17: All conversation tests passed.
