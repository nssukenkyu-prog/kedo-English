interface Env { OPENAI_API_KEY: string; DB: D1Database; }

const fallback = {
  score: 0,
  is_acceptable: false,
  level: 'TOEFL_iBT_80',
  summary_feedback: '採点に失敗しました。しばらくして再試行してください。',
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
} as const;

function validateFeedback(input: any) {
  if (!input || typeof input !== 'object') return fallback;
  const safe = { ...fallback, ...input };
  safe.score = Math.max(0, Math.min(100, Number(safe.score) || 0));
  return safe;
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  try {
    const body = await request.json() as { questionId?: string; japaneseText?: string; userAnswer?: string; userId?: string | null };
    if (!body.questionId || !body.japaneseText || !body.userAnswer || body.userAnswer.trim().length < 3) {
      return new Response(JSON.stringify({ error: 'Invalid input' }), { status: 400 });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    const aiRes = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.OPENAI_API_KEY}` },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        input: [
          { role: 'system', content: 'Return JSON only. Follow TOEFL_iBT_80 rubric. Use Japanese feedback.' },
          { role: 'user', content: `日本語文: ${body.japaneseText}\n回答: ${body.userAnswer}` }
        ],
        text: { format: { type: 'json_object' } }
      })
    });
    clearTimeout(timeout);

    if (!aiRes.ok) {
      return new Response(JSON.stringify({ error: 'OpenAI API error' }), { status: 500 });
    }

    const raw = await aiRes.json() as any;
    const text = raw.output_text ?? raw.output?.[0]?.content?.[0]?.text ?? '{}';
    const feedback = validateFeedback(JSON.parse(text));

    await env.DB.prepare(`INSERT INTO answers (id, user_id, question_id, user_answer, score, feedback_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)`)
      .bind(crypto.randomUUID(), body.userId ?? null, body.questionId, body.userAnswer, feedback.score, JSON.stringify(feedback), new Date().toISOString())
      .run();

    return Response.json(feedback);
  } catch {
    return new Response(JSON.stringify({ ...fallback, error: 'Evaluation failed' }), { status: 500 });
  }
};
