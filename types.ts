
export interface AnalysisResult {
  is_fake: boolean;
  confidence_score: number;
  explanation: string;
  key_indicators: string[];
}
