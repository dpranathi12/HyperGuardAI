import { AssessmentResult, PatientData } from '../types';
import { AlertTriangle, Activity, Download, TrendingUp } from 'lucide-react';

interface ResultsDisplayProps {
  patientData: PatientData;
  result: AssessmentResult;
  onDownloadPDF: () => void;
}

export function ResultsDisplay({ patientData, result, onDownloadPDF }: ResultsDisplayProps) {
  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'Normal':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'Elevated':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Stage 1 Hypertension':
        return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'Stage 2 Hypertension':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'Hypertensive Crisis':
        return 'bg-red-600 text-white border-red-700';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Low':
        return 'text-green-600';
      case 'Moderate':
        return 'text-orange-600';
      case 'High':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getBPCategory = (systolic: number) => {
    if (systolic >= 180) return 'Crisis';
    if (systolic >= 140) return 'Stage 2';
    if (systolic >= 130) return 'Stage 1';
    if (systolic >= 120) return 'Elevated';
    return 'Normal';
  };

  const bpCategories = [
    { label: 'Normal', max: 120, color: 'bg-green-500' },
    { label: 'Elevated', max: 130, color: 'bg-yellow-500' },
    { label: 'Stage 1', max: 140, color: 'bg-orange-500' },
    { label: 'Stage 2', max: 180, color: 'bg-red-500' },
    { label: 'Crisis', max: 250, color: 'bg-red-700' },
  ];

  const currentCategory = getBPCategory(patientData.systolicBP);

  return (
    <div className="space-y-6">
      {result.isCritical && (
        <div className="bg-red-50 border-2 border-red-500 rounded-lg p-4 flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-red-900 text-lg">CRITICAL WARNING</h3>
            <p className="text-red-800 mt-1">
              Your blood pressure is at crisis level (≥180/120 mmHg). Please seek immediate medical
              attention. This is a medical emergency.
            </p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-blue-900">Assessment Results</h2>
          <button
            onClick={onDownloadPDF}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <Download className="w-4 h-4" />
            Download PDF Report
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-1">BMI</div>
            <div className="text-2xl font-bold text-blue-900">{result.bmi}</div>
            <div className="text-xs text-gray-500 mt-1">
              {result.bmi < 18.5
                ? 'Underweight'
                : result.bmi < 25
                  ? 'Normal'
                  : result.bmi < 30
                    ? 'Overweight'
                    : 'Obese'}
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Blood Pressure</div>
            <div className="text-2xl font-bold text-blue-900">
              {patientData.systolicBP}/{patientData.diastolicBP}
            </div>
            <div className="text-xs text-gray-500 mt-1">mmHg</div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <div className="text-sm text-gray-600 mb-1">Risk Level</div>
            <div className={`text-2xl font-bold ${getRiskColor(result.riskLevel)}`}>
              {result.riskLevel}
            </div>
            <div className="text-xs text-gray-500 mt-1">{result.riskPercentage}% Risk Score</div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-900">Hypertension Classification</h3>
          </div>
          <div
            className={`inline-block px-6 py-3 rounded-lg border-2 font-semibold text-lg ${getStageColor(result.hypertensionStage)}`}
          >
            {result.hypertensionStage}
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Activity className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Blood Pressure Visualization</h3>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="relative h-12 bg-white rounded-lg overflow-hidden border border-gray-300">
              {bpCategories.map((category, index) => (
                <div
                  key={category.label}
                  className={`absolute h-full ${category.color}`}
                  style={{
                    left: `${(index * 100) / bpCategories.length}%`,
                    width: `${100 / bpCategories.length}%`,
                  }}
                />
              ))}
              <div
                className="absolute top-0 h-full w-1 bg-black"
                style={{
                  left: `${Math.min((patientData.systolicBP / 250) * 100, 100)}%`,
                }}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                  {patientData.systolicBP} mmHg
                </div>
              </div>
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-600">
              <span>Normal (&lt;120)</span>
              <span>Elevated (120-129)</span>
              <span>Stage 1 (130-139)</span>
              <span>Stage 2 (140-179)</span>
              <span>Crisis (≥180)</span>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Risk Assessment</h3>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="relative h-8 bg-white rounded-full overflow-hidden border border-gray-300">
              <div className="absolute h-full bg-gradient-to-r from-green-500 via-yellow-500 via-orange-500 to-red-600 w-full" />
              <div
                className="absolute top-0 h-full w-2 bg-black"
                style={{
                  left: `${result.riskPercentage}%`,
                }}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                  {result.riskPercentage}%
                </div>
              </div>
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-600">
              <span>Low Risk (0-30)</span>
              <span>Moderate Risk (30-60)</span>
              <span>High Risk (60-100)</span>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Personalized Recommendations
          </h3>
          <div className="space-y-2">
            {result.recommendations.map((rec, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100"
              >
                <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold mt-0.5">
                  {index + 1}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{rec}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
