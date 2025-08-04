import express, { Request, Response } from "express";
import helmet from "helmet";
import cors from "cors";
export const createApp = () => {
  const app = express();
  app.use(
    helmet({
      contentSecurityPolicy: false, // Disable CSP for simplicity, adjust as needed
    })
  );
  app.use(cors());

  return app;
};
