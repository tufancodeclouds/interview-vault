"use client";

import {
    useEffect,
    useRef,
    useState,
} from "react";

import AppLayout from "@/components/layout/AppLayout";

import QuestionCard from "@/components/cards/QuestionCard";

import { questionService } from "@/services/question.service";
import { useAppSelector } from "@/redux/hooks";
import type { QuestionItem } from "@/types/question";
import Loader from "@/components/loader/Loader";

export default function FavoritesPage() {
    const [questions, setQuestions] =
        useState<QuestionItem[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [translatingMissing, setTranslatingMissing] =
        useState(false);

    const [actionLoading, setActionLoading] =
        useState<{
            id: string;
            type: "favorite" | "delete";
        } | null>(null);

    const translatingIds =
        useRef(new Set<string>());

    const isBengali =
        useAppSelector(
            (state) =>
                state.language.isBengali
        );

    const loadQuestions =
        async (
            showLoading = true
        ) => {
            try {
                if (showLoading) {
                    setLoading(true);
                }

                const data =
                    await questionService.getAll();

                const favorites =
                    data.filter(
                        (item) =>
                            item.favorite
                    );

                setQuestions(favorites);
            } finally {
                setLoading(false);
            }
        };

    useEffect(() => {
        loadQuestions();
    }, []);

    useEffect(() => {
        if (!isBengali) return;

        const missingTranslations =
            questions.filter(
                (item) =>
                    item._id &&
                    !translatingIds.current.has(
                        item._id
                    ) &&
                    (
                        !item.questionBn ||
                        !item.answerBn
                    )
            );

        if (
            missingTranslations.length ===
            0
        ) {
            return;
        }

        missingTranslations.forEach(
            (item) =>
                translatingIds.current.add(
                    item._id
                )
        );

        const translateQuestions =
            async () => {
                try {
                    setTranslatingMissing(
                        true
                    );

                    const updatedItems =
                        await Promise.all(
                            missingTranslations.map(
                                async (item) => {
                                    try {
                                        const translation =
                                            await questionService.translate(
                                                item.question,
                                                item.answer
                                            );

                                        return await questionService.update(
                                            item._id,
                                            {
                                                questionBn:
                                                    translation.questionBn,
                                                answerBn:
                                                    translation.answerBn,
                                            }
                                        );
                                    } catch (error) {
                                        console.error(
                                            "Failed to translate question",
                                            error
                                        );

                                        return null;
                                    }
                                }
                            )
                        );

                    const updatedById =
                        new Map(
                            updatedItems
                                .filter(
                                    (
                                        item
                                    ): item is QuestionItem =>
                                        Boolean(item)
                                )
                                .map((item) => [
                                    item._id,
                                    item,
                                ])
                        );

                    setQuestions((current) =>
                        current.map((item) =>
                            updatedById.get(
                                item._id
                            ) || item
                        )
                    );
                } finally {
                    setTranslatingMissing(
                        false
                    )
                }
            };

        translateQuestions();
    }, [isBengali, questions]);

    const toggleFavorite =
        async (
            item: QuestionItem
        ) => {
            try {
                setActionLoading({
                    id: item._id,
                    type: "favorite",
                });

                await questionService.update(
                    item._id,
                    {
                        favorite:
                            !item.favorite,
                    }
                );

                await loadQuestions(false);
            } finally {
                setActionLoading(null);
            }
        };

    const deleteQuestion =
        async (id: string) => {
            try {
                setActionLoading({
                    id,
                    type: "delete",
                });

                await questionService.delete(id);

                await loadQuestions(false);
            } finally {
                setActionLoading(null);
            }
        };

    return (
        <AppLayout>
            <h1
                className="
        text-3xl
        font-bold
        mb-8
        "
            >
                Favorite Questions
            </h1>

            {translatingMissing && (
                <p className="mb-6 text-sm opacity-70">
                    Translating Bengali versions...
                </p>
            )}

            {loading ? (
                <Loader />
            ) : (
                <div
                    className="
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-6
          "
                >
                    {questions.map(
                        (item) => (
                            <QuestionCard
                                key={item._id}
                                item={item}
                                onFavorite={() =>
                                    toggleFavorite(
                                        item
                                    )
                                }
                                onDelete={() =>
                                    deleteQuestion(
                                        item._id
                                    )
                                }
                                favoriteLoading={
                                    actionLoading?.id ===
                                    item._id &&
                                    actionLoading.type ===
                                    "favorite"
                                }
                                deleteLoading={
                                    actionLoading?.id ===
                                    item._id &&
                                    actionLoading.type ===
                                    "delete"
                                }
                            />
                        )
                    )}
                </div>
            )}
        </AppLayout>
    );
}
