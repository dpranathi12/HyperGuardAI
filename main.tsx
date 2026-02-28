import { PatientData, AssessmentResult } from '../types';

export function calculateBMI(weight: number, height: number): number {
  const heightInMeters = height / 100;
  return parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(2));
}

export function classifyHypertension(systolic: number, diastolic: number): string {
  if (systolic >= 180 || diastolic >= 120) {
    return 'Hypertensive Crisis';
  } else if (systolic >= 140 || diastolic >= 90) {
    return 'Stage 2 Hypertension';
  } else if (systolic >= 130 || diastolic >= 80) {
    return 'Stage 1 Hypertension';
  } else if (systolic >= 120 && systolic < 130 && diastolic < 80) {
    return 'Elevated';
  } else {
    return 'Normal';
  }
}

export function calculateRiskPercentage(patientData: PatientData, bmi: number): number {
  let risk = 0;

  const stage = classifyHypertension(patientData.systolicBP, patientData.diastolicBP);

  if (stage === 'Hypertensive Crisis') risk += 40;
  else if (stage === 'Stage 2 Hypertension') risk += 30;
  else if (stage === 'Stage 1 Hypertension') risk += 20;
  else if (stage === 'Elevated') risk += 10;
  else risk += 5;

  if (patientData.age > 65) risk += 15;
  else if (patientData.age > 50) risk += 10;
  else if (patientData.age > 40) risk += 5;

  if (bmi >= 30) risk += 10;
  else if (bmi >= 25) risk += 5;

  if (patientData.cholesterol === 'High') risk += 10;
  else if (patientData.cholesterol === 'Borderline') risk += 5;

  if (patientData.smoking) risk += 10;

  if (patientData.alcoholUse === 'Heavy') risk += 8;
  else if (patientData.alcoholUse === 'Moderate') risk += 4;

  if (patientData.physicalActivity === 'Sedentary') risk += 8;
  else if (patientData.physicalActivity === 'Light') risk += 4;

  if (patientData.saltIntake === 'High') risk += 7;
  else if (patientData.saltIntake === 'Moderate') risk += 3;

  if (patientData.stressLevel === 'High') risk += 7;
  else if (patientData.stressLevel === 'Moderate') risk += 3;

  if (patientData.familyHistory) risk += 10;

  return Math.min(Math.round(risk), 100);
}

export function classifyRiskLevel(riskPercentage: number): string {
  if (riskPercentage >= 60) return 'High';
  if (riskPercentage >= 30) return 'Moderate';
  return 'Low';
}

export function generateRecommendations(patientData: PatientData, bmi: number, stage: string): string[] {
  const recommendations: string[] = [];

  if (stage === 'Hypertensive Crisis') {
    recommendations.push('⚠️ URGENT: Seek immediate medical attention. Your blood pressure is at crisis level.');
  }

  if (stage !== 'Normal') {
    recommendations.push('Monitor your blood pressure regularly at home and keep a log.');
    recommendations.push('Schedule a consultation with your healthcare provider.');
  }

  if (bmi >= 25) {
    recommendations.push('Work towards achieving a healthy weight through balanced diet and exercise.');
  }

  if (patientData.smoking) {
    recommendations.push('Consider smoking cessation programs. Smoking significantly increases cardiovascular risk.');
  }

  if (patientData.saltIntake === 'High' || patientData.saltIntake === 'Moderate') {
    recommendations.push('Reduce sodium intake to less than 2,300mg per day (ideally 1,500mg).');
  }

  if (patientData.physicalActivity === 'Sedentary' || patientData.physicalActivity === 'Light') {
    recommendations.push('Aim for at least 150 minutes of moderate aerobic activity per week.');
  }

  if (patientData.alcoholUse === 'Heavy' || patientData.alcoholUse === 'Moderate') {
    recommendations.push('Limit alcohol consumption. Men: max 2 drinks/day; Women: max 1 drink/day.');
  }

  if (patientData.stressLevel === 'High' || patientData.stressLevel === 'Moderate') {
    recommendations.push('Practice stress management techniques like meditation, yoga, or deep breathing.');
  }

  if (patientData.cholesterol === 'High' || patientData.cholesterol === 'Borderline') {
    recommendations.push('Follow a heart-healthy diet low in saturated fats and cholesterol.');
  }

  recommendations.push('Eat a balanced diet rich in fruits, vegetables, whole grains, and lean proteins.');
  recommendations.push('Ensure adequate sleep (7-9 hours per night) for optimal cardiovascular health.');

  return recommendations;
}

export function assessPatient(patientData: PatientData): AssessmentResult {
  const bmi = calculateBMI(patientData.weight, patientData.height);
  const hypertensionStage = classifyHypertension(patientData.systolicBP, patientData.diastolicBP);
  const riskPercentage = calculateRiskPercentage(patientData, bmi);
  const riskLevel = classifyRiskLevel(riskPercentage);
  const recommendations = generateRecommendations(patientData, bmi, hypertensionStage);
  const isCritical = patientData.systolicBP >= 180 || patientData.diastolicBP >= 120;

  return {
    bmi,
    hypertensionStage,
    riskPercentage,
    riskLevel,
    recommendations,
    isCritical,
  };
}
