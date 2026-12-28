import Fastify from "fastify";
import cors from "@fastify/cors";

export function buildApp() {
  const app = Fastify({
    logger: true,
  });

  app.register(cors, {
    origin: [
        "http://localhost:8000",
        "http://127.0.0.1:8000",
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  });

  app.get("/health", async () => {
    return {
      status: "ok",
      service: "skillstack-api",
    };
  });

  app.register(async (api) => {
    api.get("/skills", async () => {
      return {
        data: [],
      };
    });
  }, { prefix: "/api/v1" });

  return app;
}
