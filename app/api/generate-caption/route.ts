import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY is not configured' },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const { images } = await req.json();
    
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Convert all images to the format Gemini expects
    const imageParts = images.map((base64Image: string) => {
      try {
        const [header, base64Data] = base64Image.split(',');
        const mimeMatch = header?.match(/data:(.*?);base64/);
        return {
          inlineData: {
            data: base64Data,
            mimeType: mimeMatch?.[1] || "image/jpeg"
          }
        };
      } catch (error) {
        console.error('Error processing image:', error);
        throw error;
      }
    });

    const prompt = "Generate a single creative and engaging caption that describes all these images together, suitable for a time capsule memory. Keep it concise but meaningful.";

    // Send all images in a single request
    const result = await model.generateContent([prompt, ...imageParts]);
    const response = await result.response;
    const caption = response.text();


    return NextResponse.json({ caption });
  } catch (error: any) {
    console.error('Detailed error:', {
      message: error.message,
      stack: error.stack,
      details: error
    });
    return NextResponse.json(
      { error: 'Failed to generate caption', details: error.message },
      { status: 500 }
    );
  }
} 