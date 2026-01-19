import { getChannel } from "./connection";

export async function consume(
  queue: string,
  handler: (payload: any) => Promise<void>
) {
  const ch = await getChannel();

  await ch.consume(queue, async (msg) => {
    if (!msg) return;

    try {
      const payload = JSON.parse(msg.content.toString());
      await handler(payload);
      ch.ack(msg);
    } catch (err) {
      console.error("❌ Erro no worker:", err);
      ch.nack(msg, false, false); // vai pra DLQ
    }
  });
}
