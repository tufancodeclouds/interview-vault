import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";

import Question from "@/models/Question";

import { getAuthUserEmail }
    from "@/lib/auth-user";


// GET ALL QUESTIONS

export async function GET() {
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

        await connectDB();

        const questions =
            await Question.find({
                userEmail,
            }).sort({
                createdAt: -1,
            });

        return NextResponse.json(
            questions
        );
    } catch {
        return NextResponse.json(
            {
                message:
                    "Failed to fetch questions",
            },
            {
                status: 500,
            }
        );
    }
}


// CREATE QUESTION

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

        await connectDB();

        const body =
            await request.json();

        const {
            category,
            question,
            answer,
            questionBn = "",
            answerBn = "",
        } = body;

        const newQuestion =
            await Question.create({
                userEmail,
                category,
                question,
                answer,
                questionBn,
                answerBn,
            });

        return NextResponse.json(
            newQuestion,
            {
                status: 201,
            }
        );
    } catch {
        return NextResponse.json(
            {
                message:
                    "Failed to create question",
            },
            {
                status: 500,
            }
        );
    }
}
