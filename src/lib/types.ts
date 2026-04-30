export type Category =
  | 'Daily Life'
  | 'Academic Life'
  | 'Opinion'
  | 'Problem Solving'
  | 'Abstract Topics'
  | 'Comparison'
  | 'Cause and Effect'
  | 'Future Plan';

export interface Question {
  id: string;
  japaneseText: string;
  category: Category;
  level: 'TOEFL_iBT_80';
  modelAnswer: string;
  keyExpressions: string[];
}

export interface ScoreDetail { score: number; feedback: string; }
export interface KeyVocabulary { expression: string; meaning: string; example: string; }

export interface EvaluationResponse {
  score: number;
  is_acceptable: boolean;
  level: 'TOEFL_iBT_80';
  summary_feedback: string;
  meaning_accuracy: ScoreDetail;
  grammar: ScoreDetail;
  naturalness: ScoreDetail;
  vocabulary: ScoreDetail;
  fluency: ScoreDetail;
  corrected_answer: string;
  model_answers: string[];
  key_vocabulary: KeyVocabulary[];
  review_points: string[];
  next_recommended_level: 'easier' | 'same' | 'harder';
}

export interface AnswerHistoryItem {
  id: string;
  question_id: string;
  user_answer: string;
  score: number;
  feedback_json: string;
  created_at: string;
}
