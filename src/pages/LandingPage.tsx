import { Card } from '../components/Card';
import { Link } from 'react-router-dom';

export function LandingPage() {
  return <div className="space-y-5"><Card><h1 className="text-2xl font-bold">日本語を見て，英語で答える。<br/>AIがその場で，学びに変える。</h1><p className="mt-3 text-slate-600">TOEFL 80点レベルを目指す英訳スピーキング学習。</p><Link to="/practice" className="mt-4 inline-block rounded-2xl bg-blue-600 px-5 py-3 text-white">今日の10問を始める</Link></Card></div>;
}
