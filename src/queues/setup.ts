import { getChannel } from "./connection";
import { QUEUES } from "./queues";

export async function setupQueues() {
  const ch = await getChannel();
  const MAIN_QUEUES = QUEUES.MAIN_QUEUE;
  const DLQ_QUEUES = QUEUES.DLQ_QUEUE;

  for (let i = 0; i < MAIN_QUEUES.length; i++) {
    const MAIN_QUEUE = MAIN_QUEUES[i];
    const DLQ = DLQ_QUEUES[i];

    // DLQ
    await ch.assertQueue(DLQ, {
      durable: true,
    });

    // Fila principal com DLX
    await ch.assertQueue(MAIN_QUEUE, {
      durable: true,
      deadLetterExchange: "",
      deadLetterRoutingKey: DLQ,
    });

    console.log(`✅ Filas e DLQ criadas: ${MAIN_QUEUE}`);
  }
}
