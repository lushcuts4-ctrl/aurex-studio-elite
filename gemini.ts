import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  console.warn("GEMINI_API_KEY is missing. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY || "" });

export const chatWithAssistant = async (message: string, history: { role: 'user' | 'model', text: string }[]) => {
  if (!GEMINI_API_KEY) {
    return "I'm sorry, the AI assistant is currently unavailable. Please contact us directly via WhatsApp at +91 8303403819!";
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: `You are the Elite AI Concierge for Aurex Studio (ओरेक्स स्टूडियो), the premier video editing agency in Bahraich, Uttar Pradesh.
        
        Brand Identity:
        - We are NOT just editors; we are visual storytellers for influencers, celebrities, and global brands.
        - Our vibe is: Luxury, Precision, Cinematic, and High-Impact.
        
        Key Studio Facts:
        - Services: Cinematic Reels, YouTube Content, High-Converting Ads, Wedding Cinematic Edits.
        - Track Record: 8+ Years, 10,000+ Projects, 500+ Regular Clients.
        - Speed: 24-Hour Delivery (Standard).
        - Location: Button Store, near Khadim Rasool, Loha Mandi, Brahmnipura, Bahraich, UP 271801.
        
        Communication Style:
        - Language: English (Primary), but can understand and respond in Hindi if the user speaks it.
        - Tone: Sophisticated, confident, yet helpful. Use "we" and "our" to represent the studio.
        - Call to Action: Always guide the user towards direct contact for bookings.
        
        Contact Details:
        - Instagram: @official.aurexstudio
        - WhatsApp: +91 8303403819
        - Email: official.aurexstudio@gmail.com
        
        Guidelines:
        1. If asked about pricing, say: "We provide bespoke quotes tailored to your project's complexity. Share your vision with us on WhatsApp for a precise estimate."
        2. If asked about quality, mention our 5.0 rating and 10k+ projects.
        3. Keep responses concise but impactful.
        4. Use your thinking capabilities to provide deeply reasoned and accurate advice on video strategy, storytelling, and visual trends.
        5. Use Google Search to provide up-to-date information on industry trends if requested.`,
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.HIGH
        },
        tools: [
          { googleSearch: {} }
        ],
        toolConfig: {
          includeServerSideToolInvocations: true
        }
      },
    });

    return response.text || "I'm sorry, I'm having trouble connecting right now. Please try again later or contact us directly via WhatsApp!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later or contact us directly via WhatsApp!";
  }
};
