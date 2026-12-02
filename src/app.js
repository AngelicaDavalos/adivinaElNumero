import express from "express";
import cors from "cors";
import partidasRouter from "./service/PartidasService.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/partidas", partidasRouter);

export default app;