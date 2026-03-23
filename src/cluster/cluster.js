import cluster from "cluster";
import os from "os";
import startServer from "../app.js";

const numCPUs = os.cpus().length;

export default function startCluster() {
  if (cluster.isPrimary) {
    console.log(`Primary ${process.pid} running`);

    for (let i = 0; i < numCPUs; i++) {
      cluster.fork();
    }

    cluster.on("exit", (worker) => {
      console.log(`Worker ${worker.process.pid} died`);
      cluster.fork();
    });

  } else {
    startServer();
  }
}