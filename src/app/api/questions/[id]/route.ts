import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";

import Question from "@/models/Question";

import { getAuthUserEmail }
    from "@/lib/auth-user";


// GET SINGLE QUESTION

export async function GET(
    request: Request,
    {
        params,
    }: {
        params: Promise<{
            id: string;
        }>;
    }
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

        const { id } =
            await params;

        const question =
            await Question.findOne({
                _id: id,
                userEmail,
            });

        if (!question) {
            return NextResponse.json(
                {
                    message:
                        "Question not found",
                },
                {
                    status: 404,
                }
            );
        }

        return NextResponse.json(
            question
        );
    } catch {
        return NextResponse.json(
            {
                message:
                    "Failed to fetch question",
            },
            {
                status: 500,
            }
        );
    }
}


// UPDATE QUESTION

export async function PUT(
    request: Request,
    {
        params,
    }: {
        params: Promise<{
            id: string;
        }>;
    }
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

        const { id } =
            await params;

        const body =
            await request.json();

        const updates = {
            ...body,
        };

        delete updates._id;
        delete updates.userEmail;
        delete updates.createdAt;
        delete updates.updatedAt;

        const updatedQuestion =
            await Question.findOneAndUpdate(
                {
                    _id: id,
                    userEmail,
                },
                updates,
                {
                    new: true,
                    runValidators: true,
                }
            );

        if (!updatedQuestion) {
            return NextResponse.json(
                {
                    message:
                        "Question not found",
                },
                {
                    status: 404,
                }
            );
        }

        return NextResponse.json(
            updatedQuestion
        );
    } catch {
        return NextResponse.json(
            {
                message:
                    "Failed to update question",
            },
            {
                status: 500,
            }
        );
    }
}


// DELETE QUESTION

export async function DELETE(
    request: Request,
    {
        params,
    }: {
        params: Promise<{
            id: string;
        }>;
    }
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

        const { id } =
            await params;

        const deletedQuestion =
            await Question.findOneAndDelete({
                _id: id,
                userEmail,
            });

        if (!deletedQuestion) {
            return NextResponse.json(
                {
                    message:
                        "Question not found",
                },
                {
                    status: 404,
                }
            );
        }

        return NextResponse.json({
            success: true,
            message:
                "Question deleted successfully",
        });
    } catch {
        return NextResponse.json(
            {
                message:
                    "Failed to delete question",
            },
            {
                status: 500,
            }
        );
    }
}
