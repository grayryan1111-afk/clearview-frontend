export function calculateDifficulty({
  service = "window_cleaning",
  floors = 1,
  windows = 0,
  access = "Easy",
  propertyType = "residential",
  sealCondition = "good",
  includeCaulking = false,
  affectedWindows = 0,
  problemWindows = [],
  surfaceType = null,
  areaSqFt = 0,
}) {
  let score = 0;
  const flags = [];

  /* Floors / height */
  score += Math.min(floors * 10, 40);
  if (floors >= 4) flags.push("Multi-storey height risk");

  /* Window count */
  score += Math.min(Math.round(windows / 5) * 2, 30);

  /* Access */
  if (access === "Moderate") {
    score += 10;
    flags.push("Moderate access");
  }
  if (access === "Difficult") {
    score += 22;
    flags.push("Difficult access");
  }

  /* Property type */
  if (propertyType === "commercial") {
    score += 12;
    flags.push("Commercial / strata coordination");
  }

  /* Window cleaning specifics */
  if (service === "window_cleaning") {
    if (sealCondition === "minor") {
      score += 6;
      flags.push("Minor seal wear");
    }
    if (sealCondition === "failed") {
      score += 14;
      flags.push("Seal failure risk");
    }

    if (includeCaulking && affectedWindows >= 10) {
      score += 8;
      flags.push("Extensive re-caulking");
    }

    const ladderTags = problemWindows.filter(
      (p) => p.type === "ladder"
    ).length;

    if (ladderTags > 0) {
      score += ladderTags * 10;
      flags.push("Ladder / rope access likely");
    }
  }

  /* Pressure washing specifics */
  if (service === "pressure_washing") {
    if (surfaceType === "pavers") {
      score += 12;
      flags.push("Pavers – joint erosion risk");
    }
    if (surfaceType === "siding") {
      score += 10;
      flags.push("Siding – soft wash required");
    }
    if (areaSqFt >= 1500) {
      score += 10;
      flags.push("Large surface area");
    }
    if (areaSqFt >= 3000) {
      score += 18;
      flags.push("Very large surface area");
    }
  }

  /* Clamp score */
  score = Math.max(0, Math.min(100, score));

  /* Tier */
  let tier = "Easy";
  let color = "#16a34a";

  if (score >= 35) {
    tier = "Moderate";
    color = "#ca8a04";
  }
  if (score >= 55) {
    tier = "Complex";
    color = "#ea580c";
  }
  if (score >= 75) {
    tier = "High-Risk";
    color = "#dc2626";
  }

  /* Crew & time estimate */
  const crew =
    tier === "Easy" ? 1 :
    tier === "Moderate" ? 2 :
    tier === "Complex" ? 2 : 3;

  const estHours = Math.max(1, Math.round((score / 25) * 2) / 2);

  return {
    score,
    tier,
    color,
    crew,
    estHours,
    flags: Array.from(new Set(flags)),
  };
}
