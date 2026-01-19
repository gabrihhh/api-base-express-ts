import amqp, { Connection, Channel } from "amqplib";

let connection: any;
let channel: Channel;

export async function getChannel(): Promise<Channel> {
  if (channel) return channel;

  connection = await amqp.connect("amqp://admin:admin@localhost");
  channel = await connection.createChannel();

  return channel;
}
