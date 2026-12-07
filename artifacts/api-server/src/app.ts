import express, { type Express, type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import { ZodError, type ZodIssue } from "zod";
import router from "./routes";
import { logger } from "./lib/logger";

const allowedOrigins = new Set(
  (process.env.CORS_ORIGINS ?? (process.env.NODE_ENV === "production"
    ? "https://crm-dashboard-omega-umber.vercel.app"
    : "http://localhost:5173,http://127.0.0.1:5173,https://crm-dashboard-omega-umber.vercel.app"))
    .split(",").map((origin) => origin.trim()).filter(Boolean),
);

const allowedOrigins = new Set(
  (process.env.CORS_ORIGINS ?? (process.env.NODE_ENV === "production"
    ? "https://crm-dashboard-omega-umber.vercel.app"
    : "http://localhost:5173,http://127.0.0.1:5173,https://crm-dashboard-omega-umber.vercel.app"))
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
);

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error("Origin is not allowed by CORS"));
  },
  methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Authorization", "Content-Type", "Accept"],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: "Validation error",
      issues: err.issues.map((i: ZodIssue) => ({
        path: i.path.join("."),
        message: i.message,
      })),
    });
  }
  logger.error({ err }, "Unhandled error");
  return res.status(500).json({ error: "Internal server error" });
});

export default app;
