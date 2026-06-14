"use client";

import Link from "next/link";
import { Eye, Heart, LoaderCircle, Trash2, Sparkles } from "lucide-react";
import { useAppSelector } from "@/redux/hooks";
import type { QuestionItem } from "@/types/question";

interface Props {
    item: QuestionItem;
    onFavorite: () => void;
    onDelete: () => void;
    favoriteLoading?: boolean;
    deleteLoading?: boolean;
}

export default function QuestionCard({
    item,
    onFavorite,
    onDelete,
    favoriteLoading = false,
    deleteLoading = false,
}: Props) {
    const isBengali = useAppSelector((state) => state.language.isBengali);

    const displayQuestion = isBengali ? item.questionBn || item.question : item.question;
    const displayAnswer = isBengali ? item.answerBn || item.answer : item.answer;

    const categoryColors: Record<
        string,
        { bg: string; text: string; accent: string; lightBg: string }
    > = {
        JavaScript: {
            bg: "from-yellow-500/20 to-orange-500/20",
            lightBg: "bg-yellow-500/10",
            text: "text-yellow-400",
            accent: "bg-yellow-500",
        },
        React: {
            bg: "from-blue-500/20 to-cyan-500/20",
            lightBg: "bg-blue-500/10",
            text: "text-blue-400",
            accent: "bg-blue-500",
        },
        "Next.js": {
            bg: "from-slate-500/20 to-gray-500/20",
            lightBg: "bg-slate-500/10",
            text: "text-slate-400",
            accent: "bg-slate-400",
        },
        TypeScript: {
            bg: "from-blue-600/20 to-indigo-500/20",
            lightBg: "bg-indigo-500/10",
            text: "text-blue-400",
            accent: "bg-indigo-500",
        },
        "Node.js": {
            bg: "from-green-500/20 to-emerald-500/20",
            lightBg: "bg-green-500/10",
            text: "text-green-400",
            accent: "bg-green-500",
        },
    };

    const colors = categoryColors[item.category] || {
        bg: "from-purple-500/20 to-pink-500/20",
        lightBg: "bg-purple-500/10",
        text: "text-purple-400",
        accent: "bg-purple-500",
    };

    return (
        <div
            className={`
        group relative rounded-2xl

border
border-slate-700/50
bg-gradient-to-br from-slate-900/60 via-slate-800/40 to-slate-900/60

hover:border-cyan-500/50
p-6 flex flex-col justify-between
hover:shadow-2xl
transition-all duration-500
hover:scale-105
backdrop-blur-sm
overflow-hidden

before:absolute before:-inset-0.5
before:bg-gradient-to-r before:${colors.accent}
before:rounded-2xl
before:opacity-0
hover:before:opacity-20
before:transition-opacity
before:duration-500
before:-z-10
        `}
        >
            {/* Sparkle effect on hover */}
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <Sparkles size={18} className="text-purple-400 animate-pulse" />
            </div>

            {/* Category Badge - Premium Style */}
            <div
                className={`
          inline-flex w-fit gap-2 items-center
px-3.5 py-1.5
rounded-lg
text-xs
font-bold
font-poppins

bg-gradient-to-r ${colors.bg}

border border-slate-600/50

group-hover:border-cyan-500/50
transition-all duration-300
backdrop-blur-sm

${colors.text}
          `}
            >
                <div className={`w-2 h-2 rounded-full ${colors.accent}`}></div>
                {item.category}
            </div>

            {/* Content */}
            <div className="mt-6">
                {/* Question Title */}
                <h3 className="font-poppins
font-bold
text-lg
line-clamp-2

dark:text-white

group-hover:text-transparent
group-hover:bg-gradient-to-r
group-hover:from-cyan-400
group-hover:to-purple-400
group-hover:bg-clip-text

transition-all
duration-300
leading-snug">
                    {displayQuestion}
                </h3>

                {/* Answer Preview */}
                <p className="mt-4
opacity-70
line-clamp-4
text-sm

text-slate-300

group-hover:opacity-90
transition-opacity
duration-300
font-inter
leading-relaxed">
                    {displayAnswer}
                </p>
            </div>

            {/* Action Buttons - Enhanced */}
            <div className="flex flex-wrap items-center mt-6 gap-2">
                {/* Favorite Button */}
                <button
                    onClick={onFavorite}
                    disabled={favoriteLoading || deleteLoading}
                    className={`
          flex items-center gap-2
px-3 py-2
rounded-lg
font-poppins
font-semibold
text-xs

border border-slate-600/50

hover:border-pink-500/50

bg-slate-800/40
hover:bg-pink-500/20

text-slate-300
hover:text-pink-400

transition-all duration-300
disabled:cursor-not-allowed
disabled:opacity-60
group/btn
hover:-translate-y-1
cursor-pointer
          `}
                >
                    {favoriteLoading ? (
                        <LoaderCircle size={16} className="animate-spin" />
                    ) : (
                        <Heart
                            size={16}
                            fill={item.favorite ? "currentColor" : "none"}
                            className={item.favorite ? "text-pink-500" : ""}
                        />
                    )}

                    <span className="hidden sm:inline">
                        {favoriteLoading ? "Saving..." : item.favorite ? "Favorited" : "Favorite"}
                    </span>
                </button>

                {/* View Button */}
                <Link
                    href={`/questions/${item._id}`}
                    className={`
          className="
flex items-center gap-2
px-3 py-2
rounded-lg
font-poppins
font-semibold
text-xs

border border-slate-600/50

hover:border-cyan-500/50

bg-slate-800/40
hover:bg-cyan-500/20

text-slate-300
hover:text-cyan-400

transition-all duration-300
hover:-translate-y-1
"
          `}
                >
                    <Eye size={16} />
                    <span className="hidden sm:inline">View</span>
                </Link>

                {/* Delete Button */}
                <button
                    onClick={onDelete}
                    disabled={deleteLoading || favoriteLoading}
                    className={`
          flex items-center gap-2
px-3 py-2
rounded-lg
font-poppins
font-semibold
text-xs

border border-slate-600/50

hover:border-red-500/50

bg-slate-800/40
hover:bg-red-500/20

text-slate-300
hover:text-red-400

transition-all duration-300
disabled:cursor-not-allowed
disabled:opacity-60
hover:-translate-y-1
ml-auto
cursor-pointer
          `}
                >
                    {deleteLoading ? (
                        <LoaderCircle size={16} className="animate-spin" />
                    ) : (
                        <Trash2 size={16} />
                    )}

                    <span className="hidden sm:inline">
                        {deleteLoading ? "Deleting..." : "Delete"}
                    </span>
                </button>
            </div>
        </div>
    );
}