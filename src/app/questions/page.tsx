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

export default function QuestionsPage() {
    const [questions, setQuestions] =
        useState<QuestionItem[]>([]);

    const [loading, setLoading] = useState(true);

    const [translatingMissing, setTranslatingMissing] =
        useState(false);

    const [actionLoading, setActionLoading] =
        useState<{
            id: string;
            type: "favorite" | "delete";
        } | null>(null);

    const [search, setSearch] = useState("");

    const [category, setCategory] = useState("All");

    const translatingIds =
        useRef(new Set<string>());

    const isBengali =
        useAppSelector(
            (state) =>
                state.language.isBengali
        );

    const categories = [
        "All",
        "JavaScript",
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
    ];

    const loadQuestions = async (
        showLoading = true
    ) => {
        try {
            if (showLoading) {
                setLoading(true);
            }

            const data = await questionService.getAll();

            setQuestions(data);
        } catch (error) {
            console.error("Failed to load questions", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timeout =
            window.setTimeout(() => {
                loadQuestions(false);
            }, 0);

        return () =>
            window.clearTimeout(
                timeout
            );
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

    const toggleFavorite = async (
        item: QuestionItem
    ) => {
        try {
            setActionLoading({
                id: item._id,
                type: "favorite",
            });

            await questionService.update(item._id, {
                favorite: !item.favorite,
            });

            await loadQuestions(false);
        } catch (error) {
            console.error(error);
        } finally {
            setActionLoading(null);
        }
    };

    const deleteQuestion = async (id: string) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this question?"
        );

        if (!confirmed) return;

        try {
            setActionLoading({
                id,
                type: "delete",
            });

            await questionService.delete(id);

            await loadQuestions(false);
        } catch (error) {
            console.error(error);
        } finally {
            setActionLoading(null);
        }
    };

    const filteredQuestions = questions.filter(
        (item) => {
            const matchesSearch =
                item.question
                    ?.toLowerCase()
                    .includes(search.toLowerCase()) ||
                item.answer
                    ?.toLowerCase()
                    .includes(search.toLowerCase());

            const matchesCategory =
                category === "All"
                    ? true
                    : item.category === category;

            return (
                matchesSearch &&
                matchesCategory
            );
        }
    );

    return (
        <AppLayout>
            <div className="flex flex-col gap-6">
                <div>
                    <h1 className="text-3xl font-bold mb-2">
                        All Questions
                    </h1>

                    <p className="text-sm opacity-70">
                        Total Questions: {filteredQuestions.length}
                    </p>
                </div>

                {/* Search */}
                <input
                    type="text"
                    placeholder="Search questions..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    className="
          w-full
          p-3
          border
          rounded-xl
          "
                />

                {/* Categories */}
                <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() =>
                                setCategory(cat)
                            }
                            className={`
                px-4
                py-2
                rounded-xl
                border
                transition
                cursor-pointer

                ${category === cat
                                    ? "bg-cyan-600 text-white"
                                    : ""
                                }
              `}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {translatingMissing && (
                    <p className="text-sm opacity-70">
                        Translating Bengali
                        versions...
                    </p>
                )}

                {/* Loading */}
                {loading ? (
                    <Loader />
                ) : filteredQuestions.length === 0 ? (
                    <div className="text-center py-10">
                        No questions found.
                    </div>
                ) : (
                    <div
                        className="
            grid
            md:grid-cols-2
            lg:grid-cols-3
            gap-6
            "
                    >
                        {filteredQuestions.map(
                            (item) => (
                                <QuestionCard
                                    key={item._id}
                                    item={item}
                                    onFavorite={() =>
                                        toggleFavorite(item)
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
            </div>
        </AppLayout>
    );
}
