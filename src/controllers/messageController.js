import { analyzeMessage } from "../services/aiService.js";
import { getProducts } from "../services/productService.js";
import { updateLeadScore } from "../services/leadService.js";
import { sendMessage } from "../utils/messenger.js";

export async function handleMessage(message) {
  const senderId = message.sender.id;
  const text = message.message.text;

  const products = await getProducts();

  const ai = await analyzeMessage(text, products);

  await sendMessage(senderId, ai.resposta);

  await updateLeadScore(senderId, ai.interesse, ai.intencao);
}