import { DGAInput, DGAResult, EfficiencyInput, ThermalInput, OilQualityInput, ShortCircuitInput, FuranInput, MoistureEquilibriumInput, DuvalPoint, HealthParameter, HealthResult } from '../types';

/**
 * Calculates basic transformer rating parameters.
 * Based on IEC 60076-1 relationships.
 */
export const calculateTransformerParams = (kVA: number, voltageHV: number, voltageLV: number) => {
  const currentHV = kVA / (Math.sqrt(3) * (voltageHV / 1000)); // kVA / kV
  const currentLV = kVA / (Math.sqrt(3) * (voltageLV / 1000)); 
  
  // Base Impedance Z_base = V^2 / S
  const zBaseHV = Math.pow(voltageHV, 2) / (kVA * 1000);

  return {
    currentHV: currentHV.toFixed(2),
    currentLV: currentLV.toFixed(2),
    impedanceOhmsHV: zBaseHV.toFixed(4)
  };
};

/**
 * IEC 60076 Efficiency Calculation
 * Efficiency = P_out / (P_out + Losses)
 */
export const calculateEfficiency = (data: EfficiencyInput) => {
  const { kva, loadFactor, pf, noLoadLoss, loadLoss } = data;
  
  const pOut = kva * loadFactor * pf; // kW
  const totalLosses = noLoadLoss + (loadLoss * Math.pow(loadFactor, 2)); // kW
  
  const efficiency = (pOut / (pOut + totalLosses)) * 100;
  
  return {
    efficiency: efficiency.toFixed(3),
    totalLosses: totalLosses.toFixed(3),
    pOut: pOut.toFixed(2)
  };
};

/**
 * IEEE C57.91 Insulation Aging Factor
 * FAA = exp(15000/383 - 15000/(HST + 273))
 */
export const calculateAgingFactor = (data: ThermalInput) => {
  const hotSpotTemp = data.ambientTemp + data.topOilTemp + data.hotSpotRise; // Simplified approximation
  // IEEE C57.91-2011 Eq 2
  const faa = Math.exp((15000 / 383) - (15000 / (hotSpotTemp + 273)));
  
  return {
    hotSpotTemp: hotSpotTemp.toFixed(1),
    agingFactor: faa.toFixed(2),
    lifeLossCategory: faa > 10 ? 'Critical' : faa > 4 ? 'Accelerated' : faa > 1 ? 'Moderate' : 'Normal'
  };
};

/**
 * Simplified Rogers Ratio Method per IEC 60599 / IEEE C57.104
 */
export const analyzeDGA = (data: DGAInput): DGAResult => {
  const { h2, ch4, c2h6, c2h4, c2h2, co } = data;
  const tcg = h2 + ch4 + c2h6 + c2h4 + c2h2 + co;

  // Ratios
  const r1 = h2 > 0 ? ch4 / h2 : 0;
  const r2 = c2h4 > 0 ? c2h2 / c2h4 : 0;
  const r5 = c2h6 > 0 ? c2h4 / c2h6 : 0;

  let diagnosis = "Normal / Inconclusive";
  let status: DGAResult['status'] = 'Normal';
  let recommendation = "Continue routine sampling.";

  // Simplified Logic based on IEC 60599 Ratio Codes
  
  if (c2h2 > 10) {
      diagnosis = "High Energy Discharge (Arcing)";
      status = "Alarm";
      recommendation = "Investigate immediately. Perform acoustic localization.";
  } else if (c2h4 > 100 && c2h6 > 50) {
      diagnosis = "Thermal Fault T3 (>700°C)";
      status = "Warning";
      recommendation = "Check cooling system, reduce load, plan for internal inspection.";
  } else if (h2 > 100 && ch4 < 50) {
      diagnosis = "Partial Discharge (Corona)";
      status = "Caution";
      recommendation = "Perform electrical PD test to confirm.";
  }

  // Duval Triangle 1 (Simplified Zone Check)
  const sumDuval = ch4 + c2h4 + c2h2;
  let duvalDiag = "Normal";
  
  if (sumDuval > 0) {
    const pCH4 = (ch4 / sumDuval) * 100;
    const pC2H4 = (c2h4 / sumDuval) * 100;
    const pC2H2 = (c2h2 / sumDuval) * 100;

    if (pC2H2 > 87) duvalDiag = "PD - Partial Discharge";
    else if (pC2H2 > 29 && pC2H4 > 23) duvalDiag = "D2 - High Energy Arcing";
    else if (pC2H2 > 13 && pC2H4 > 40) duvalDiag = "D1 - Low Energy Arcing";
    else if (pC2H4 > 50) duvalDiag = "T3 - Thermal Fault > 700°C";
    else if (pCH4 > 98) duvalDiag = "PD - Partial Discharge";
    else duvalDiag = "T1/T2 - Thermal Fault"; 
  }

  return {
    rogersDiagnosis: diagnosis,
    duvalDiagnosis: duvalDiag,
    totalCombustibleGas: tcg,
    status: tcg > 720 ? 'Warning' : status,
    recommendation
  };
};

export const reliabilityMetrics = (operatingHours: number, failures: number) => {
  const mtbf = failures > 0 ? operatingHours / failures : operatingHours;
  const failureRate = failures > 0 ? 1 / mtbf : 0;
  return {
    mtbf: mtbf.toFixed(0),
    failureRate: failureRate.toExponential(2)
  };
};

/**
 * IEC 60422 Oil Maintenance Categories
 * Enhanced to include Electrical, Chemical, Physical, and Environmental properties.
 */
export const assessOilQuality = (data: OilQualityInput) => {
  let score = 0;
  let condition = "Good";
  let action = "Continue routine monitoring.";

  // --- Electrical Properties ---
  // BDV Check (IEC 60156): Limit for Service > 50kV
  if (data.bdv < 30) score += 3;
  else if (data.bdv < 50) score += 1;

  // DDF (Tan Delta) at 90C (IEC 60247): Limit < 0.5% (New), < 1.0% (Service)
  if (data.ddf > 0.5) score += 3; // Strict service limit
  else if (data.ddf > 0.1) score += 1;

  // Resistivity at 90C (IEC 60247)
  if (data.resistivity < 0.2) score += 3;
  else if (data.resistivity < 5) score += 1;

  // --- Chemical Properties ---
  // Moisture (IEC 60814): Service Limit < 30 ppm
  if (data.moisture > 30) score += 2;
  else if (data.moisture > 20) score += 1;

  // Acidity (IEC 62021): Service Limit < 0.1 mgKOH/g
  if (data.acidity > 0.2) score += 2;
  else if (data.acidity > 0.1) score += 1;

  // --- Physical Properties ---
  // IFT (ASTM D971): Service Limit < 20 mN/m (Bad), > 40 (New)
  if (data.ift < 20) score += 2;
  else if (data.ift < 25) score += 1;

  // Flash Point (ISO 2592): Should be > 135 C
  if (data.flashPoint < 135) score += 3; // Safety Risk

  // Color (ASTM D1500)
  if (data.color > 4.0) score += 1;

  // --- Environmental ---
  // PCB (IEC 61619): Must be 0 (or < 2 ppm)
  if (data.pcb > 2) {
    score += 5; // Immediate Critical Environmental Issue
    condition = "HAZARDOUS / CRITICAL";
    action = "PCB Contamination Detected. Quarantine transformer and initiate environmental abatement protocols.";
    return { condition, action, score };
  }

  if (score >= 3) {
      condition = "Poor / Critical";
      action = "Urgent Action Required: Filtration (for moisture/particles) or Reclamation (for acidity/sludge).";
  } else if (score >= 1) {
      condition = "Marginal / Fair";
      action = "Increase sampling frequency. Plan for oil treatment (drying) if moisture is high.";
  }

  return { condition, action, score };
}

/**
 * IEC 60076-5 Short Circuit Current Estimation
 * I_sc = I_rated / Z_pu
 */
export const calculateShortCircuit = (data: ShortCircuitInput) => {
  const { kva, voltageHV, impedance } = data;
  
  // Rated Current HV
  const iRated = kva / (Math.sqrt(3) * (voltageHV / 1000)); // Amps
  
  // Symmetrical Short Circuit Current
  const zPu = impedance / 100;
  const iSc = iRated / zPu; // Amps (RMS Symmetrical)
  
  // Peak Factor (approximate for X/R > 14)
  const kFactor = 2.55; // Standard IEC peak factor for large transformers
  const iPeak = iSc * kFactor;
  
  // Force factor (proportional to square of current)
  // Reference: F ~ I^2
  const forceStress = Math.pow(iSc / iRated, 2);

  return {
    iRated: iRated.toFixed(1),
    iSc: (iSc / 1000).toFixed(2), // kA
    iPeak: (iPeak / 1000).toFixed(2), // kA
    forceMultiplier: forceStress.toFixed(0)
  };
}

/**
 * Degree of Polymerization (DP) estimation based on 2-FAL
 * Chendong Equation: DP = (1.56 - 0.19 * ln(2FAL_ppm)) / 0.0067
 */
export const calculateDP = (data: FuranInput) => {
  const furan = Math.max(data.furan, 0.001); // Prevent log(0)
  
  // Chendong Equation modified for ppm input
  // NOTE: Standard formula usually assumes mg/kg. 1 ppm = 1 mg/kg
  let dp = (Math.log10(furan) * -290) + 800; // Simplified generic correlation
  
  if (dp > 1200) dp = 1200; // Cap at new paper
  if (dp < 200) dp = 200; // End of life
  
  let condition = "Healthy";
  if (dp < 250) condition = "End of Life (Risk of failure)";
  else if (dp < 450) condition = "Extensive Aging";
  else if (dp < 700) condition = "Moderate Aging";
  
  return {
    dp: dp.toFixed(0),
    condition
  };
}

/**
 * Calculates System Reliability based on component arrangement
 * Series: R_sys = R1 * R2 ...
 * Parallel: R_sys = 1 - (1-R1)*(1-R2)...
 */
export const calculateSystemReliability = (reliabilityPercent: number, count: number, type: 'series' | 'parallel') => {
  const r = reliabilityPercent / 100;
  let rSys = 0;
  
  if (type === 'series') {
    rSys = Math.pow(r, count);
  } else {
    // Parallel Redundancy (Active)
    rSys = 1 - Math.pow((1 - r), count);
  }
  
  return (rSys * 100).toFixed(4);
}

/**
 * Oommen Equilibrium Curves approximation
 */
export const calculateMoistureEquilibrium = (data: MoistureEquilibriumInput) => {
  const { moistureInOil, temperature } = data;
  const T = temperature + 273.15;
  
  // Calculate Partition Coefficient K = C_paper / C_oil
  // Based on Oommen's curves
  const logK = -0.913 + (1370 / T);
  const K = Math.pow(10, logK);
  
  const moistureInPaper = moistureInOil * K / 100; // Result in %
  
  let status = "Dry";
  if (moistureInPaper > 4) status = "Excessively Wet (Risk of Bubble Formation)";
  else if (moistureInPaper > 2.5) status = "Wet (Aging accelerated)";
  else if (moistureInPaper > 1.5) status = "Moderately Wet";
  
  return {
    moistureInPaper: moistureInPaper.toFixed(2),
    status
  };
}

/**
 * Calculates coordinates for Duval Triangle 1
 * Vertices: Top(CH4), Bottom Right(C2H4), Bottom Left(C2H2)
 */
export const calculateDuvalCoordinates = (ch4: number, c2h4: number, c2h2: number): DuvalPoint => {
  const sum = ch4 + c2h4 + c2h2;
  if (sum === 0) return { x: 50, y: 50 }; // Center default
  
  const nCh4 = ch4 / sum;
  const nC2h4 = c2h4 / sum;
  const nC2h2 = c2h2 / sum;

  // Vertices mapping for SVG (0-100 scale)
  // CH4 (Top) @ [50, 0]
  // C2H4 (Right) @ [100, 86.6]
  // C2H2 (Left) @ [0, 86.6]
  
  const x = (50 * nCh4) + (100 * nC2h4) + (0 * nC2h2);
  const y = (0 * nCh4) + (86.6 * nC2h4) + (86.6 * nC2h2);
  
  return { x, y };
};

/**
 * Normalizes oil parameters to 0-100 score for Radar Chart
 * 100 = Excellent, 0 = Critical
 */
export const normalizeOilData = (data: OilQualityInput) => {
  // Logic: Clamp values between worst and best thresholds
  const normalize = (val: number, minBad: number, maxGood: number, invert = false) => {
    let score = 0;
    if (invert) {
      // Lower is better (e.g., Moisture)
       // val < maxGood => 100
       // val > minBad => 0
       if (val <= maxGood) score = 100;
       else if (val >= minBad) score = 0;
       else score = 100 - ((val - maxGood) / (minBad - maxGood)) * 100;
    } else {
      // Higher is better (e.g., BDV)
      // val > maxGood => 100
      // val < minBad => 0
      if (val >= maxGood) score = 100;
      else if (val <= minBad) score = 0;
      else score = ((val - minBad) / (maxGood - minBad)) * 100;
    }
    return Math.round(score);
  };

  return [
    { subject: 'BDV', A: normalize(data.bdv, 30, 60), fullMark: 100 }, // <30 bad, >60 good
    { subject: 'Moisture', A: normalize(data.moisture, 30, 10, true), fullMark: 100 }, // >30 bad, <10 good
    { subject: 'IFT', A: normalize(data.ift, 20, 35), fullMark: 100 }, // <20 bad, >35 good
    { subject: 'Acidity', A: normalize(data.acidity, 0.2, 0.05, true), fullMark: 100 }, // >0.2 bad, <0.05 good
    { subject: 'Tan Delta', A: normalize(data.ddf, 1.0, 0.1, true), fullMark: 100 }, // >1.0 bad, <0.1 good
    { subject: 'Furan', A: 85, fullMark: 100 }, // Placeholder for demo
  ];
};

/**
 * Generates mock historical data for trend graphs
 */
export const generateMockHistory = (currentValue: number, trend: 'stable' | 'degrading' | 'improving') => {
  const data = [];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  let val = currentValue;
  
  // Generate backwards from current
  for (let i = 0; i < 6; i++) {
    const factor = trend === 'degrading' ? 0.9 : trend === 'improving' ? 1.1 : 1.0;
    // Add some random noise
    const noise = (Math.random() - 0.5) * 0.1; // +/- 5%
    
    // Previous value was...
    val = val * (factor + noise); 
    
    // Store in reverse chronological order initially
    data.unshift({ date: months[5-i], value: Number(val.toFixed(2)) });
  }
  // Ensure the last point matches current input exactly
  data[5].value = currentValue;
  return data;
};

/**
 * Weighted Health Index Calculation
 * Formula: Sum(Weight * Score) / Sum(Weight * 4) * 100
 */
export const calculateHealthIndex = (params: HealthParameter[]): HealthResult => {
  let numerator = 0;
  let denominator = 0;

  params.forEach(p => {
    numerator += (p.weight * p.score);
    denominator += (p.weight * 4); // Max score is 4
  });

  const hi = (numerator / denominator) * 100;

  let condition = "Very Good";
  let expectedLife = "15 years +";
  let action = "Normal maintenance";
  let failureProb = 0.5; // Base probability

  if (hi >= 85) {
     condition = "Very Good";
     expectedLife = "> 15 years";
     action = "Normal maintenance (Condition A)";
     failureProb = 1;
  } else if (hi >= 70) {
     condition = "Good";
     expectedLife = "10 - 15 years";
     action = "Normal maintenance (Condition B)";
     failureProb = 3;
  } else if (hi >= 50) {
     condition = "Fair";
     expectedLife = "3 - 10 years";
     action = "Increase diagnostic frequency (Condition C)";
     failureProb = 12;
  } else if (hi >= 30) {
     condition = "Poor";
     expectedLife = "< 3 years";
     action = "Start planning replacement / Major Refurbishment (Condition D)";
     failureProb = 35;
  } else {
     condition = "Very Poor";
     expectedLife = "End of Life";
     action = "Immediate Risk Assessment / De-energize (Condition E)";
     failureProb = 85;
  }

  return {
    score: Math.round(hi),
    condition,
    expectedLife,
    action,
    failureProb
  };
};

/**
 * Generate Failure Probability Curve Data based on HI
 */
export const generateFailureCurve = (currentHI: number) => {
  // Typical exponential failure curve related to Health Index
  // P = A * exp(B * (100 - HI))
  const data = [];
  for (let h = 100; h >= 0; h-=10) {
     const prob = 0.5 * Math.exp(0.055 * (100 - h)); // Empirical simplified model
     data.push({ hi: h, prob: Math.min(prob, 100).toFixed(1) });
  }
  return data.reverse();
};