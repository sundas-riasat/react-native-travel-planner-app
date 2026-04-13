import { OpenAI } from 'openai';
import { zodResponseFormat } from "openai/helpers/zod";
import * as z from 'zod';

const openai = new OpenAI({
  apiKey: process.env.EXPO_PUBLIC_OPENAI_API_KEY || "",
  dangerouslyAllowBrowser: true, // Needed for React Native
});

const ItinerarySchema = z.object({
  destinationInfo: z.object({
    name: z.string(),
    country: z.string(),
    overallBudget: z.string().describe("e.g., $1500 - $2500 USD"),
  }),
  days: z.array(z.object({
    dayNumber: z.number(),
    dateLabel: z.string().describe("e.g. Day 1 - Travel & Settle In"),
    events: z.array(z.object({
      timeBlock: z.string().describe("Morning, Afternoon, Evening"),
      locationName: z.string(),
      description: z.string(),
      estimatedCostLevel: z.string().describe("Simulate precise Google Maps pricing ranges, e.g., Free, $10 - $20 USD, $100+ USD"),
      geoCoordinates: z.string().describe("Lat, Lng e.g. '48.8584, 2.2945'"),
    }))
  }))
});

export const OpenAIService = {
  async transcribeAudio(uri: string, mimeType: string) {
    const formData = new FormData();
    formData.append('model', 'whisper-1');
    
    // Web and Mobile cross-compatibility for loading the audio file into FormData
    const audioContent = await fetch(uri);
    const audioBlob = await audioContent.blob();
    formData.append('file', audioBlob, 'audio.webm'); 

    try {
        const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${process.env.EXPO_PUBLIC_OPENAI_API_KEY}`,
            },
            body: formData,
        });
        
        if (!response.ok) {
            console.error("OpenAI Whisper Error: ", await response.text());
            throw new Error('Failed to transcribe');
        }
        
        const data = await response.json();
        return data.text;
    } catch (e) {
        console.error("Transcription Failed: ", e);
        return "Sorry, I couldn't understand that.";
    }
  },

  async generateItinerary(userPrompt: string) {
    try {
        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: "Create a realistic and highly detailed travel itinerary based on this request. Fill out the structured JSON meticulously. Ensure every day has Morning, Afternoon, and Evening events. CRITICAL RULE: For overallBudget and estimatedCostLevel, you MUST output strict numerical price ranges in USD (e.g. '$1500 - $2500 USD', '$15 - $30 USD'). NEVER use symbolic representations like $, $$, or $$$. Use numerical values or 'Free'." },
                { role: "user", content: userPrompt },
            ],
            response_format: zodResponseFormat(ItinerarySchema, "itinerary"),
        });

        const textResponse = completion.choices[0].message.content;
        if (textResponse) {
            return JSON.parse(textResponse);
        } else {
            throw new Error("Parsed JSON was empty");
        }
    } catch (error) {
        console.error("Itinerary Generation failed", error);
        throw error;
    }
  }
};
