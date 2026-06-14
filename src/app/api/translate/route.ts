import { NextResponse } from "next/server";

import { GoogleGenAI }
    from "@google/genai";

import { getAuthUserEmail }
    from "@/lib/auth-user";

const ai =
    new GoogleGenAI({
        apiKey:
            process.env.GEMINI_API_KEY!,
    });

export async function POST(
    request: Request
) {
    try {
        const userEmail =
            await getAuthUserEmail();

        if (!userEmail) {
            return NextResponse.json(
                {
                    message:
                        "Unauthorized",
                },
                {
                    status: 401,
                }
            );
        }

        const body =
            await request.json();

        const {
            question,
            answer,
        } = body;

        const prompt = `
Translate the following interview question and answer from English to Bengali.

Return ONLY valid JSON.

Format:

{
  "questionBn": "...",
  "answerBn": "..."
}

Question:
${question}

Answer:
${answer}
`;

        const result =
            await ai.models.generateContent({
                model:
                    "gemini-2.5-flash",
                contents: prompt,
            });

        const text =
            result.text?.trim() || "";

        console.log(
            "Gemini Response:",
            text
        );

        const jsonMatch =
            text.match(
                /\{[\s\S]*\}/
            );

        if (!jsonMatch) {
            throw new Error(
                "No JSON found in Gemini response"
            );
        }

        const parsed =
            JSON.parse(
                jsonMatch[0]
            );

        return NextResponse.json(
            parsed
        );
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                message:
                    "Translation failed",
            },
            {
                status: 500,
            }
        );
    }
}
