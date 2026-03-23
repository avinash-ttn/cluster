import express from "express";
import userRoutes from "./routes/user.routes.js";

export default function startServer() {
  const app = express();

  app.use(express.json());
  app.use("/users", userRoutes);

  app.listen(3000, () => {
    console.log(`Server running on ${process.pid}`);
  });
}