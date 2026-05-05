import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_KEY
});

export async function analyzeMessage(text, products) {
  const prompt = `
Você é um vendedor.

Produtos disponíveis:
${JSON.stringify(products)}

Mensagem do cliente:
"${text}"

Responda em JSON:
{
  "produto": "",
  "intencao": "",
  "resposta": "",
  "interesse": 0-100
}
`;

  const response = await openai.chat.completions.create({
    model: "gpt-5",
    messages: [{ role: "user", content: prompt }]
  });

  return JSON.parse(response.choices[0].message.content);
}