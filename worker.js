
export default {
  async fetch(request, env) {
    if (request.method === "GET") {
      return new Response("WREST AI BOT ISHLAYAPTI!");
    }

    if (request.method === "POST") {
      try {
        const update = await request.json();

        if (update.message) {
          const chatId = update.message.chat.id;
          const text = update.message.text || "";

          let reply = "Assalomu alaykum! WREST AI botiga xush kelibsiz!";

          if (text === "/start") {
            reply = "Assalomu alaykum! WREST AI CHART ANALYZER ishga tushdi! Grafik rasmini yuborishingiz mumkin.";
          }

          await fetch(
            `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                chat_id: chatId,
                text: reply
              })
            }
          );
        }

        return new Response("OK");
      } catch (error) {
        return new Response("Xatolik yuz berdi", { status: 500 });
      }
    }

    return new Response("Method not allowed", { status: 405 });
  }
};
