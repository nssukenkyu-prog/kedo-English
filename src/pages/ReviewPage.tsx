import { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { generateReview } from '../lib/api';

export function ReviewPage() {
  const [weakPoints, setWeakPoints] = useState('可算名詞の複数形, 前置詞');
  const [question, setQuestion] = useState('');
  const [hint, setHint] = useState('');
  const [error, setError] = useState('');

  async function submit() {
    setError('');
    try {
      const result = await generateReview({ weakPoints: weakPoints.split(',').map((x) => x.trim()).filter(Boolean) });
      setQuestion(result.question);
      setHint(result.hint);
    } catch {
      setError('復習問題の生成に失敗しました。');
    }
  }

  return <div className='space-y-3'><Card><h2 className='font-semibold'>復習語彙・弱点から問題生成</h2><textarea className='mt-3 min-h-[120px] w-full rounded-2xl border p-4 text-base' value={weakPoints} onChange={(e)=>setWeakPoints(e.target.value)} /><div className='mt-3'><Button onClick={submit}>復習問題を作成</Button></div>{error && <p className='mt-2 text-sm text-rose-600'>{error}</p>}</Card>{question && <Card><p className='font-semibold'>生成問題</p><p className='mt-2'>{question}</p><p className='mt-2 text-sm text-slate-600'>ヒント: {hint}</p></Card>}</div>;
}
