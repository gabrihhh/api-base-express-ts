
import PriceWorker from "./price.worker";

export async function setupWorkers() {
  PriceWorker.run();

  console.log("🧩 Workers registrados");
}
