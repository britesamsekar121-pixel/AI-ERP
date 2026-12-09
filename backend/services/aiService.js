// Placeholder AI service ready to connect to OpenAI / Gemini API using process.env.AI_API_KEY

export async function generateAdvertisementText({ productName, description, targetAudience, language, style }) {
  return {
    language,
    style,
    adText: `Discover ${productName} — ${description}. Ideal for ${targetAudience}. Handcrafted by rural artisans.`,
  };
}
