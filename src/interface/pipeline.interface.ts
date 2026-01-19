
export interface IPipeline {
  analysisId: string;
  commodity: string;
  capital: number;
  riskProfile: string;
  status: "PENDING" | "RUNNING" | "DONE" | "FAILED";
  steps: {
    priceIngestion: "PENDING" | "RUNNING" | "DONE" | "FAILED";
    newsIngestion: "PENDING" | "RUNNING" | "DONE" | "FAILED";
    newsAIProcessing: "PENDING" | "RUNNING" | "DONE" | "FAILED";
    embeddingGenerate: "PENDING" | "RUNNING" | "DONE" | "FAILED";
    similaritySearch: "PENDING" | "RUNNING" | "DONE" | "FAILED";
    scoringCalculate: "PENDING" | "RUNNING" | "DONE" | "FAILED";
    recommendationGenerate: "PENDING" | "RUNNING" | "DONE" | "FAILED";
  };
}