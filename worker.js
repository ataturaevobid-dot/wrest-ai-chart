export default {
  async fetch(request, env) {
    if (request.method === "GET") {
      return new Response("WREST AI CHART ANALYZER ishlayapti!");
    }

    if (request.method === "POST") {
      const update = await request.json();

      if (update.message) {
        const chatId = update.message.chat.id;

        const reply = "WREST AI CHART ANALYZER ishga tushdi! Grafik rasmini yuborishingiz mumkin.";

        if (env.BOT_TOKEN) {
          await fetch(
            `https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                chat_id: chatId,
                text: reply
              })
            }
          );
        }
      }

      return new Response("OK");
    }

    return new Response("Method not allowed", { status: 405 });
  }
};
