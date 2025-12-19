export const defaultRates = {
  baseCalloutFee: 25,
  windowBase: 4.0,
  windowInsideMultiplier: 0.6,
  windowSecondFloorMultiplier: 1.3,
  windowThirdFloorMultiplier: 1.6,
  windowFourthPlusMultiplier: 2.0,
  guttersPerLinearFoot: 1.5,
  screensPerScreen: 2.0,
  patioGlassPerPanel: 8.0,
  skylightPerUnit: 15.0,
  houseWashPerSqFt: 0.35,
  taxRate: 0.05
};

export function calculateQuote(input, rates = defaultRates) {
  const {
    floors,
    windowCount,
    inside,
    outside,
    services // { guttersFt, screens, patioPanels, skylights, houseSqFt }
  } = input;

  let total = 0;

  // 1. Base fee
  total += rates.baseCalloutFee;

  // 2. Windows
  if (outside) {
    let floorMultiplier = 1;
    if (floors === 2) floorMultiplier = rates.windowSecondFloorMultiplier;
    if (floors === 3) floorMultiplier = rates.windowThirdFloorMultiplier;
    if (floors >= 4) floorMultiplier = rates.windowFourthPlusMultiplier;

    total += windowCount * rates.windowBase * floorMultiplier;
  }

  if (inside) {
    total += windowCount * rates.windowBase * rates.windowInsideMultiplier;
  }

  // 3. Add-ons
  if (services.guttersFt) {
    total += services.guttersFt * rates.guttersPerLinearFoot;
  }

  if (services.screens) {
    total += services.screens * rates.screensPerScreen;
  }

  if (services.patioPanels) {
    total += services.patioPanels * rates.patioGlassPerPanel;
  }

  if (services.skylights) {
    total += services.skylights * rates.skylightPerUnit;
  }

  if (services.houseSqFt) {
    total += services.houseSqFt * rates.houseWashPerSqFt;
  }

  const subtotal = Math.round(total * 100) / 100;
  const tax = Math.round(subtotal * rates.taxRate * 100) / 100;
  const grandTotal = Math.round((subtotal + tax) * 100) / 100;

  return { subtotal, tax, total: grandTotal };
}
