export function calculateWindowCleaningPrice({
  windows,
  floors,
  access,
  propertyType,
}) {
  let price = windows * 8;

  if (floors === 2) price *= 1.2;
  if (floors >= 3) price *= 1.5;

  if (access === "Moderate") price *= 1.15;
  if (access === "Difficult") price *= 1.35;

  if (propertyType === "commercial") price *= 1.35;

  return Math.max(Math.round(price), 180);
}

export function calculateCaulking({
  sealCondition,
  affectedWindows,
}) {
  if (sealCondition === "good") return 0;

  const rate = sealCondition === "failed" ? 40 : 20;
  return Math.max(affectedWindows * rate, 120);
}

export function calculatePressureWashing({
  areaSqFt,
  surfaceType,
  propertyType,
}) {
  let rate = surfaceType === "deck" ? 0.35 : 0.25;
  let price = areaSqFt * rate;

  if (propertyType === "commercial") price *= 1.3;

  return Math.max(Math.round(price), 200);
}
