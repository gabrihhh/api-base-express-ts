import amqp = require("amqplib");

async function test() {
  const conn = await amqp.connect(
    "amqp://admin:admin@localhost:5672"
  );

  const ch = await conn.createChannel();
  await ch.assertQueue("test.queue");

  ch.sendToQueue("test.queue", Buffer.from("hello"));

  console.log("✅ Conectou, criou canal e publicou");
  process.exit(0);
}

test();
