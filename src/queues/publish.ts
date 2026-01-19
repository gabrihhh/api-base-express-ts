import { getChannel } from "./connection";

export async function publish(queue: string, payload: any) {
  const ch = await getChannel();

  ch.sendToQueue(queue, Buffer.from(JSON.stringify(payload)), {
    persistent: true,
  });

  console.log(`📤 Mensagem publicada em ${queue}`);
}
