import { Schema, model } from "mongoose";

export type StepStatus = "PENDING" | "RUNNING" | "DONE" | "FAILED";

const PipelineSchema = new Schema(
  {
    analysisId: { type: String, required: true, unique: true },

    commodity: { type: String, required: true },
    capital: { type: Number, required: true },
    riskProfile: { type: String, required: true },

    status: {
      type: String,
      enum: ["RUNNING", "FINISHED", "FAILED"],
      required: true,
    },

    steps: {
      priceIngestion: { type: String, enum: ["PENDING", "RUNNING", "DONE", "FAILED"] },
      newsIngestion: { type: String },
      newsAIProcessing: { type: String },
      embeddingGenerate: { type: String },
      similaritySearch: { type: String },
      scoringCalculate: { type: String },
      recommendationGenerate: { type: String },
    },
  },
  {
    collection: "pipeline",
    timestamps: true, // cria createdAt e updatedAt automaticamente
  }
);

export const PipelineModel = model("Pipeline", PipelineSchema);
