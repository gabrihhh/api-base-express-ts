import { logger } from "../logger";
import { consume } from "../queues/consume";

export default class PriceWorker {
  static async run() {
    consume("price.ingestion", async ({ analysisId, commodity }) => {
      logger.info(
        {
          service: "price-worker",
          step: "price.ingestion",
          analysisId,
          commodity,
        },
        "Iniciando processamento"
      );

      logger.info(
        { service: "price-worker", step: "price.ingestion", analysisId },
        "Processamento concluído"
      );
    });
  }
}
