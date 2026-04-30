interface Env { OPENAI_API_KEY: string; DB: D1Database; }

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  try {
    const body = await request.json() as { userId?: string | null; weakPoints?: string[]; category?: string };
    if (!body.weakPoints || body.weakPoints.length === 0) {
      return new Response(JSON.stringify({ error: 'weakPoints is required' }), { status: 400 });
    }

    const prompt = `弱点: ${body.weakPoints.join(', ')}\nカテゴリ: ${body.category ?? 'General'}\nTOEFL iBT 80レベル向けの日本語英訳問題を1問、ヒント1つをJSONで返してください。`;
    const aiRes = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.OPENAI_API_KEY}` },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        input: [{ role: 'system', content: 'Return JSON only: {"question":"...","hint":"..."}' }, { role: 'user', content: prompt }],
        text: { format: { type: 'json_object' } }
      })
    });
    if (!aiRes.ok) throw new Error();
    const raw = await aiRes.json() as any;
    const text = raw.output_text ?? raw.output?.[0]?.content?.[0]?.text ?? '{}';
    const review = JSON.parse(text);

    await env.DB.prepare(`INSERT INTO vocabulary_reviews (id, user_id, expression, meaning, example, created_at) VALUES (?, ?, ?, ?, ?, ?)`)
      .bind(crypto.randomUUID(), body.userId ?? null, body.weakPoints[0], 'review target', review.hint ?? '', new Date().toISOString())
      .run();

    return Response.json({ question: review.question ?? '', hint: review.hint ?? '' });
  } catch {
    return new Response(JSON.stringify({ error: 'failed to generate review question' }), { status: 500 });
  }
};
