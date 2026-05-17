
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY!
    
);

export async function POST(req: Request){
    try{

      console.log("API Key loaded:", !!process.env.GEMINI_API_KEY);  
        const body = await req.json();

        const { content } = body;

        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash",

            // model: "gemini-pro",
        });

        const result = await model.generateContent(
            `Write a cohesive, well -structured paragarph summarizing the following text:\n\n${content}`
        );

        const response = result.response.text();

        return NextResponse.json({
            summary: response,
        })
    }catch(error){
        console.log(error);

        return NextResponse.json(
            {error: "AI summary failed"},
            {status: 500}
        )
    }
}