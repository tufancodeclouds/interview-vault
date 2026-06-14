"use client";

import {
    useEffect,
    useRef,
    useState,
} from "react";

import { useParams } from "next/navigation";
import Link from "next/link";

import AppLayout from "@/components/layout/AppLayout";

import { questionService } from "@/services/question.service";

import ReactMarkdown
    from "react-markdown";

import remarkGfm
    from "remark-gfm";

import type { QuestionItem }
    from "@/types/question";
import { useAppSelector }
    from "@/redux/hooks";
import { Pencil } from "lucide-react";
import Loader from "@/components/loader/Loader";

export default function QuestionDetailsPage() {
    const params = useParams();

    const [question, setQuestion] =
        useState<QuestionItem | null>(
            null
        );

    const [loading, setLoading] =
        useState(true);

    const [translating, setTranslating] =
        useState(false);

    const translationAttemptedRef =
        useRef(false);

    const isBengali =
        useAppSelector(
            (state) =>
                state.language.isBengali
        );

    useEffect(() => {
        const loadQuestion =
            async () => {
                try {
                    translationAttemptedRef.current =
                        false;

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

    useEffect(() => {
        if (
            !isBengali ||
            !question ||
            translating ||
            translationAttemptedRef.current ||
            (
                question.questionBn &&
                question.answerBn
            )
        ) {
            return;
        }

        const translateQuestion =
            async () => {
                try {
                    translationAttemptedRef.current =
                        true;

                    setTranslating(true);

                    const translation =
                        await questionService.translate(
                            question.question,
                            question.answer
                        );

                    const updatedQuestion =
                        await questionService.update(
                            question._id,
                            {
                                questionBn:
                                    translation.questionBn,
                                answerBn:
                                    translation.answerBn,
                            }
                        );

                    setQuestion(updatedQuestion);
                } catch (error) {
                    console.error(
                        "Failed to translate question",
                        error
                    );
                } finally {
                    setTranslating(false);
                }
            };

        translateQuestion();
    }, [
        isBengali,
        question,
        translating,
    ]);

    return (
        <AppLayout>
            {loading ? (
                <Loader />
            ) : !question ? (
                <p>Question not found.</p>
            ) : (
                <div className="max-w-4xl mx-auto">
                    <div className="flex items-center justify-between gap-4">
                        <span
                            className="
            px-3
            py-1
            rounded-full
            text-sm
            bg-cyan-600
            text-white
            "
                        >
                            {question.category}
                        </span>

                        <Link
                            href={`/questions/${question._id}/edit`}
                            className="
            flex
            items-center
            gap-2
            "
                        >
                            <Pencil size={18} />
                            Edit
                        </Link>
                    </div>

                    <h1
                        className="
            text-3xl
            md:text-4xl
            font-bold
            mt-6
            "
                    >
                        {/* {question.question}  */}
                        {isBengali
                            ? question.questionBn ||
                            question.question
                            : question.question}
                    </h1>

                    <div
                        className="
            mt-8
            whitespace-pre-wrap
            leading-8
            "
                    >
                        {translating && (
                            <p className="mb-4 text-sm opacity-70">
                                Translating...
                            </p>
                        )}

                        <ReactMarkdown
                            remarkPlugins={[
                                remarkGfm,
                            ]}
                        >
                            {isBengali
                                ? question.answerBn ||
                                question.answer
                                : question.answer}
                        </ReactMarkdown>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
