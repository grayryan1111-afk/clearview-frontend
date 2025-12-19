export function buildEquipmentPack({
  service = "window_cleaning",
  floors = 1,
  access = "Easy",
  difficultyTier = "Easy",
  surfaceType = null,
}) {
  const pack = {
    crew: 1,
    hours: 1,
    ladders: [],
    equipment: [],
    chemicals: [],
    safety: [],
  };

  /* Crew size */
  if (difficultyTier === "Moderate") pack.crew = 2;
  if (difficultyTier === "Complex") pack.crew = 2;
  if (difficultyTier === "High-Risk") pack.crew = 3;

  pack.hours =
    difficultyTier === "Easy" ? 1 :
    difficultyTier === "Moderate" ? 2 :
    difficultyTier === "Complex" ? 3 : 4;

  /* Height & access */
  if (floors >= 2) {
    pack.ladders.push("Extension ladder (24–32 ft)");
  }
  if (floors >= 4 || access === "Difficult") {
    pack.ladders.push("Rope access / roof anchors");
    pack.safety.push("Harness & fall arrest");
  }

  /* Window cleaning */
  if (service === "window_cleaning") {
    pack.equipment.push("Water-fed pole system");
    pack.equipment.push("Mop & squeegee");
    pack.equipment.push("Scrapers / bronze wool");

    pack.chemicals.push("Glass detergent");
    pack.chemicals.push("Seal-safe degreaser");

    pack.safety.push("Cut-resistant gloves");
  }

  /* Pressure washing */
  if (service === "pressure_washing") {
    pack.equipment.push("Pressure washer");

    if (surfaceType === "siding") {
      pack.equipment.push("Soft-wash nozzle");
      pack.chemicals.push("Soft-wash detergent");
    } else {
      pack.equipment.push("Surface cleaner");
      pack.chemicals.push("Concrete degreaser");
    }

    pack.safety.push("Eye protection");
    pack.safety.push("Hearing protection");
  }

  /* Universal safety */
  pack.safety.push("High-visibility vest");
  pack.safety.push("First-aid kit");

  return pack;
}
