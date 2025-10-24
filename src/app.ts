import dotenv from "dotenv";
dotenv.config();

import express, { Express, Request, Response } from "express";
import swaggerUi from "swagger-ui-express";
import morgan from "morgan";
import { swaggerSpec } from "./config/swagger";
import moderationRoutes from "./api/v1/routes/moderationRoutes";

const app: Express = express();
app.use(express.json());

const NODE_ENV = process.env.NODE_ENV || "development";
const LOG_LEVEL = process.env.LOG_LEVEL || "dev";

if (NODE_ENV === "production") {
  app.use(morgan("combined"));
} else {
  app.use(morgan(LOG_LEVEL));
}

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/v1/moderation", moderationRoutes);

app.use((req: Request, res: Response): void => {
  res.status(404).json({ message: "Endpoint not found" });
});

export default app;
