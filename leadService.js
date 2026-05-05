export async function updateLeadScore(userId, interesse) {
  // lógica simples
  if (interesse > 80) {
    console.log("🔥 Cliente quente:", userId);
    // aqui você pode mandar notificação
  }
}