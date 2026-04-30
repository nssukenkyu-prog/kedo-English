import { useLocation, Link } from 'react-router-dom';
import { FeedbackCard } from '../components/FeedbackCard';
import { ScoreCard } from '../components/ScoreCard';
import { EvaluationResponse } from '../lib/types';

const fallback: EvaluationResponse = {
  score: 0,
  is_acceptable: false,
  level: 'TOEFL_iBT_80',
  summary_feedback: 'まだ採点結果がありません。',
  meaning_accuracy: { score: 0, feedback: '' },
  grammar: { score: 0, feedback: '' },
  naturalness: { score: 0, feedback: '' },
  vocabulary: { score: 0, feedback: '' },
  fluency: { score: 0, feedback: '' },
  corrected_answer: '',
  model_answers: [],
  key_vocabulary: [],
  review_points: [],
  next_recommended_level: 'same'
};

export function ResultPage(){
  const location = useLocation();
  const result = (location.state?.result as EvaluationResponse | undefined) ?? fallback;
  return <div className='space-y-3'><ScoreCard score={result.score}/><FeedbackCard title='総評' body={result.summary_feedback}/><FeedbackCard title='Meaning Accuracy' body={`${result.meaning_accuracy.score}/30 ${result.meaning_accuracy.feedback}`}/><FeedbackCard title='Grammar' body={`${result.grammar.score}/25 ${result.grammar.feedback}`}/><FeedbackCard title='Naturalness' body={`${result.naturalness.score}/20 ${result.naturalness.feedback}`}/><FeedbackCard title='Vocabulary' body={`${result.vocabulary.score}/15 ${result.vocabulary.feedback}`}/><FeedbackCard title='Fluency' body={`${result.fluency.score}/10 ${result.fluency.feedback}`}/><FeedbackCard title='修正文' body={result.corrected_answer || '—'}/><FeedbackCard title='復習ポイント' body={result.review_points.join(' / ') || '—'}/><Link className='block text-center text-blue-600 underline' to='/practice'>次の問題へ</Link></div>;
}
