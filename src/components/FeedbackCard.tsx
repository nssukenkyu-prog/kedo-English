export function FeedbackCard({ title, body }: { title: string; body: string }) {
  return <div className="rounded-xl border p-3"><h3 className="font-semibold">{title}</h3><p className="text-sm text-slate-700">{body}</p></div>;
}
