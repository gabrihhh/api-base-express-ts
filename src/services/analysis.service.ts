import { randomUUID } from "node:crypto";
import { IPipeline } from "../interface/pipeline.interface";
import { PipelineModel } from "../models/Pipeline.models";
import { publish } from "../queues/publish";

export default class AnalysisService {
  async run(ctx: any) {
    if (!ctx.body.commodity) {
      return {
        message: "Commodity não informado",
      }
    }

    if (!ctx.body.capital) {
      return {
        message: "Capital não informado",
      }
    }

    if (!ctx.body.riskProfile) {
      return {
        message: "Risk profile não informado",
      }
    }

    const { commodity, capital, riskProfile } = ctx.body;

    const analysisId = randomUUID();

    console.log("🚀 Nova análise", analysisId);

    const payload: IPipeline = {
      analysisId,
      commodity,
      capital,
      riskProfile,
      status: "RUNNING",
      steps: {
        priceIngestion: "PENDING",
        newsIngestion: "PENDING",
        newsAIProcessing: "PENDING",
        embeddingGenerate: "PENDING",
        similaritySearch: "PENDING",
        scoringCalculate: "PENDING",
        recommendationGenerate: "PENDING",
      },
    };
    try {
      await PipelineModel.create(payload);
    } catch (err: any) {
      console.error("❌ Erro ao criar pipeline", err);

      return {
        success: false,
        error: "PIPELINE_CREATE_FAILED",
      };
    }

    await publish("price.ingestion", {
      analysisId,
      commodity,
    });

    return { analysisId };
  }
}
