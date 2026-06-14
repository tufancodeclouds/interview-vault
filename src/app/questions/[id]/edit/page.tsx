"use client";

import {
    useEffect,
    useState,
} from "react";

import { useParams } from "next/navigation";

import AppLayout
    from "@/components/layout/AppLayout";

import QuestionForm
    from "@/components/forms/QuestionForm";

import { questionService }
    from "@/services/question.service";

import type { QuestionItem }
    from "@/types/question";
import Loader from "@/components/loader/Loader";

export default function EditQuestionPage() {
    const params = useParams();

    const [question, setQuestion] =
        useState<QuestionItem | null>(
            null
        );

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {
        const loadQuestion =
            async () => {
                try {
                    const data =
                        await questionService.getById(
                            params.id as string
                        );

                    setQuestion(data);
                } catch (error) {
                    console.error(error);
                } finally {
                    setLoading(false);
                }
            };

        loadQuestion();
    }, [params.id]);

    return (
        <AppLayout>
            <div
                className="
        max-w-3xl
        mx-auto
        "
            >
                <h1
                    className="
          text-3xl
          font-bold
          mb-8
          "
                >
                    Edit Question
                </h1>

                {loading ? (
                    <Loader />
                ) : question ? (
                    <QuestionForm
                        mode="edit"
                        question={question}
                    />
                ) : (
                    <p>Question not found.</p>
                )}
            </div>
        </AppLayout>
    );
}
