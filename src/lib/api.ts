import { AnswerHistoryItem, EvaluationResponse, Question } from './types';

export async function evaluateAnswer(payload: { questionId: string; japaneseText: string; userAnswer: string; userId?: string | null }): Promise<EvaluationResponse> {
  const res = await fetch('/api/evaluate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(body || 'Evaluation failed');
  }
  return res.json();
}

export async function fetchQuestions(): Promise<Question[]> {
  const res = await fetch('/api/questions');
  if (!res.ok) throw new Error('Failed to load questions');
  return res.json();
}

export async function fetchHistory(): Promise<AnswerHistoryItem[]> {
  const res = await fetch('/api/history');
  if (!res.ok) throw new Error('Failed to load history');
  return res.json();
}

export async function generateReview(payload: { userId?: string | null; weakPoints: string[]; category?: string }): Promise<{ question: string; hint: string }> {
  const res = await fetch('/api/generate-review', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to generate review');
  return res.json();
}
