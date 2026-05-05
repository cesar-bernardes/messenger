import express from "express";
import axios from "axios";
import dotenv from "dotenv";
import { handleMessage } from "./controllers/messageController.js";

dotenv.config();

const app = express();
app.use(express.json());

// Verificação do webhook
app.get("/webhook", (req, res) => {
  const VERIFY_TOKEN = process.env.VERIFY_TOKEN;

  if (req.query["hub.verify_token"] === VERIFY_TOKEN) {
    return res.send(req.query["hub.challenge"]);
  }
  res.sendStatus(403);
});

// Receber mensagens
app.post("/webhook", async (req, res) => {
  const entry = req.body.entry[0];
  const message = entry.messaging[0];

  if (message.message) {
    await handleMessage(message);
  }

  res.sendStatus(200);
});

app.listen(3000, () => console.log("Servidor rodando"));