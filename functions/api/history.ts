interface Env { DB: D1Database; }
export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  const rs = await env.DB.prepare('SELECT * FROM answers ORDER BY created_at DESC LIMIT 50').all();
  return Response.json(rs.results ?? []);
};
