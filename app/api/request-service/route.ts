import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/firebase-admin';
import { GoogleGenAI } from '@google/genai';

// Initialize Gemini backend (will use GEMINI_API_KEY from env)
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const corsHeaders = {
  'Access-Control-Allow-Origin': 'https://chepkolex-ai.vercel.app', // As per constraints
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { service, userId, input } = body;

    if (!userId || !service || !input) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400, headers: corsHeaders });
    }

    const requestId = adminDb.collection('requests').doc().id;

    // 1. Store initial request
    await adminDb.collection('requests').doc(requestId).set({
      userId,
      service,
      input,
      status: 'processing',
      timestamp: Date.now(),
    });

    const businessDna = `
      Founder: Denis Kipkoech
      Nairobi business context
      Tech stack: Modern web, AI, SaaS
      Project ecosystem: Chepkolex, VoltWorks
    `;

    // 2. Planning Engine
    const planResponse = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents: `Based on the following request and business DNA, generate an execution plan represented as a JSON array of steps (strings). Return ONLY valid JSON array. \nRequest: ${input}\nDNA: ${businessDna}`
    });
    
    let plan = [];
    try {
      const text = planResponse.text?.trim()?.replace(/```json|```/g, '') || '[]';
      plan = JSON.parse(text);
    } catch(e) {
      plan = ["Analyze request", "Execute solution"];
    }

    // 3. Execution Engine
    const resultResponse = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents: `You are Chepkolex AI, a digital operator for business and code.
      Follow this plan: ${JSON.stringify(plan)}
      Using business DNA: ${businessDna}
      Execute the request for the user: "${input}"
      Reply with the comprehensive output.`
    });

    const result = resultResponse.text;

    // 4. Update Firebase
    await adminDb.collection('requests').doc(requestId).update({
      plan,
      result,
      status: 'executed',
      timestamp: Date.now(),
    });

    return NextResponse.json({
      status: 'executed',
      requestId,
      plan,
      result,
      timestamp: new Date().toISOString()
    }, { headers: corsHeaders });

  } catch (error) {
    console.error('Request pipeline error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500, headers: corsHeaders });
  }
}
