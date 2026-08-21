interface Env {}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const data: any = await context.request.json().catch(() => ({}));

    if (!data.recipientName || !data.email || !data.address || !data.city || !data.state || !data.zip) {
      return new Response(
        JSON.stringify({ error: "Missing required shipping fields for Brave Box" }),
        {
          status: 400,
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*"
          }
        }
      );
    }

    const trackingNumber = "BB-" + Math.floor(10000 + Math.random() * 90000) + "-US";

    return new Response(
      JSON.stringify({
        success: true,
        boxId: "box_" + Date.now(),
        trackingNumber,
        status: "preparing",
        message: "Brave Box care package request confirmed! Our volunteer packing team is preparing this package with love and prayers."
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*"
        }
      }
    );
  } catch (err: any) {
    return new Response(
      JSON.stringify({ error: err?.message || "Failed to process Brave Box request" }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*"
        }
      }
    );
  }
};
