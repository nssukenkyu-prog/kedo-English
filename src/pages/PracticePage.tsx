import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { seedQuestions } from '../data/seedQuestions';
import { evaluateAnswer } from '../lib/api';

export function PracticePage() {
  const navigate = useNavigate();
  const question = useMemo(() => seedQuestions[Math.floor(Math.random() * seedQuestions.length)], []);
  const [answer, setAnswer] = useState('');
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit() {
    if (!answer.trim()) {
      setStatus('英文を入力してください。');
      return;
    }
    setIsSubmitting(true);
    setStatus('採点中...');
    try {
      const result = await evaluateAnswer({ questionId: question.id, japaneseText: question.japaneseText, userAnswer: answer });
      navigate('/result', { state: { result, question, userAnswer: answer } });
    } catch (error) {
      setStatus(error instanceof Error ? error.message : '採点に失敗しました。');
    } finally {
      setIsSubmitting(false);
    }
  }

  return <Card><p>今日の進捗 1/10</p><p className='text-sm text-slate-500'>{question.category} / {question.level}</p><p className='mt-3 font-semibold'>{question.japaneseText}</p><textarea className='mt-4 min-h-[140px] w-full rounded-2xl border p-4 text-base' value={answer} onChange={(e)=>setAnswer(e.target.value)} /><p className='mt-2 text-sm text-slate-600'>iPhoneをご利用の場合は，キーボードのマイクボタンから英語を音声入力できます。入力後，内容を確認して「判定する」を押してください。</p><div className='mt-4'><Button onClick={submit} disabled={isSubmitting}>{isSubmitting ? '判定中...' : '判定する'}</Button></div><p className='mt-3 text-sm text-rose-600'>{status}</p></Card>;
}
