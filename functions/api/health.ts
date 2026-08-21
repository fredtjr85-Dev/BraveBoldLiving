interface Env {}

export const onRequestGet: PagesFunction<Env> = async () => {
  return new Response(
    JSON.stringify({
      status: "healthy",
      app: "Brave Bold Living & The Brave Bold Foundation 501(c)(3)",
      platform: "Cloudflare Pages Functions",
      version: "2.0.0",
      timestamp: new Date().toISOString()
    }),
    {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      }
    }
  );
};
