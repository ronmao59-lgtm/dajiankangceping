/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Option {
  text: string;
  score: number;
}

export interface Question {
  id: number;
  dimension: 'project' | 'pain' | 'expert' | 'story' | 'conversion' | 'compliance';
  dimensionName: string;
  questionText: string;
  options: Option[];
}

export interface HiddenQuestion {
  id: number;
  questionText: string;
  options: {
    text: string;
    score: number;
    label: string;
  }[];
}

export interface InstitutionTypeInfo {
  id: string;
  name: string;
  advice: string;
}

export interface DiagnosticResult {
  institutionType: string;
  rawExplicitScores: Record<string, number>; // 0 - 20
  dimensionScores: Record<string, number>; // 0 - 100
  weightedScore: number; // 0 - 100
  hiddenScore: number; // 0 - 100
  preparedness: '高' | '中' | '低'; // 启动准备度
  grade: 'A' | 'B' | 'C' | 'D';
  gradeName: string;
  gradeDescription: string;
  strongestDimension: { key: string; name: string; score: number };
  weakestDimension: { key: string; name: string; score: number };
  acquisitionType: string;
  acquisitionTypeDesc: string;
  advisorAlex: string;
  advisorRussell: string;
  advisorDonald: string;
  actionSteps: string[];
  recommendedDramas: { title: string; desc: string }[];
  complianceWarning: string | null;
  complianceLevel: 'danger' | 'warning' | 'safe';
}
