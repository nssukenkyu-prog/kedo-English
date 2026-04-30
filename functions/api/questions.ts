import { seedQuestions } from '../../src/data/seedQuestions';
interface Env { DB: D1Database; }

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  try {
    const rs = await env.DB.prepare('SELECT id, japanese_text, category, level, model_answer, key_expressions FROM questions ORDER BY created_at DESC LIMIT 30').all();
    if (rs.results && rs.results.length > 0) {
      const normalized = rs.results.map((row: any) => ({
        id: row.id,
        japaneseText: row.japanese_text,
        category: row.category,
        level: row.level,
        modelAnswer: row.model_answer,
        keyExpressions: row.key_expressions ? JSON.parse(row.key_expressions) : []
      }));
      return Response.json(normalized);
    }
  } catch {
    // fallback to seed
  }
  return Response.json(seedQuestions);
};
