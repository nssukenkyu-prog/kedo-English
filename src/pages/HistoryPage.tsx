import { useEffect, useState } from 'react';
import { Card } from '../components/Card';
import { fetchHistory } from '../lib/api';
import { AnswerHistoryItem, EvaluationResponse } from '../lib/types';

export function HistoryPage(){
  const [items, setItems] = useState<AnswerHistoryItem[]>([]);
  const [error, setError] = useState('');
  useEffect(() => {
    fetchHistory().then(setItems).catch(() => setError('履歴の取得に失敗しました。'));
  }, []);
  return <div className='space-y-3'>{error && <Card>{error}</Card>}{items.map((item) => {
    const feedback = JSON.parse(item.feedback_json || '{}') as Partial<EvaluationResponse>;
    return <Card key={item.id}><p className='text-sm text-slate-500'>{item.created_at}</p><p className='mt-1'>Score: {item.score}</p><p className='mt-2 text-sm'>回答: {item.user_answer}</p><p className='mt-2 text-sm text-slate-700'>復習: {feedback.review_points?.join(' / ') ?? '—'}</p></Card>;
  })}</div>;
}
