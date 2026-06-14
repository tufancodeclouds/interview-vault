"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { questionService } from "@/services/question.service";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import type { QuestionItem } from "@/types/question";
import { LoaderCircle, FileText, CheckCircle2 } from "lucide-react";

interface FormData {
    category: string;
    question: string;
    answer: string;
}

interface QuestionFormProps {
    question?: QuestionItem;
    mode?: "create" | "edit";
}

const categories = ["JavaScript", "React", "Next.js", "TypeScript", "Node.js"];

export default function QuestionForm({ question, mode = "create" }: QuestionFormProps) {
    const { register, handleSubmit, reset } = useForm<FormData>({
        defaultValues: {
            category: question?.category || "",
            question: question?.question || "",
            answer: question?.answer || "",
        },
    });

    const Router = useRouter();
    const [submitting, setSubmitting] = useState(false);

    const onSubmit = async (data: FormData) => {
        try {
            setSubmitting(true);

            const translation = await questionService.translate(data.question, data.answer);

            if (mode === "edit" && question) {
                await questionService.update(question._id, {
                    ...data,
                    questionBn: translation.questionBn,
                    answerBn: translation.answerBn,
                });
            } else {
                await questionService.create({
                    ...data,
                    questionBn: translation.questionBn,
                    answerBn: translation.answerBn,
                });
            }

            toast.success(mode === "edit" ? "Question Updated ✨" : "Question Added ✨", {
                icon: <CheckCircle2 size={20} className="text-green-400" />,
            });

            reset();
            Router.push("/questions");
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong ❌");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-7 animate-in fade-in duration-700 max-w-3xl mx-auto"
        >
            {/* Category Select */}
            <div className="space-y-2.5">
                <label className="block text-sm font-poppins font-bold text-white">
                    Category <span className="text-red-400">*</span>
                </label>
                <select
                    {...register("category", { required: "Category is required" })}
                    disabled={submitting}
                    className="w-full
px-4
py-3.5
rounded-xl
border
hover:border-dark-500/30
focus:border-dark-500/50
focus:outline-none
transition-all
duration-300
disabled:opacity-60
font-inter
focus:ring-1
focus:ring-dark-500/50
border-slate-700/50
bg-slate-900/80
text-white
placeholder:text-slate-500
backdrop-blur-sm"
                >
                    <option value="">Select a category</option>
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
            </div>

            {/* Question Input */}
            <div className="space-y-2.5">
                <label className="block text-sm font-poppins font-bold text-white flex items-center gap-2">
                    <FileText size={16} className="text-dark-400 dark:text-cyan-400" />
                    Question <span className="text-red-400">*</span>
                </label>
                <textarea
                    rows={4}
                    placeholder="Enter your interview question here..."
                    disabled={submitting}
                    {...register("question", { required: "Question is required" })}
                    className="w-full
px-4
py-3.5
rounded-xl
border
hover:border-dark-500/30
focus:border-dark-500/50
focus:outline-none
transition-all
duration-300
disabled:opacity-60
font-inter
focus:ring-1
focus:ring-dark-500/50
border-slate-700/50
bg-slate-900/80
text-white
placeholder:text-slate-500
backdrop-blur-sm"
                />
            </div>

            {/* Answer Input */}
            <div className="space-y-2.5">
                <label className="block text-sm font-poppins font-bold text-white flex items-center gap-2">
                    <FileText size={16} className="text-dark-400 dark:text-blue-400" />
                    Answer <span className="text-red-400">*</span>
                </label>
                <textarea
                    rows={10}
                    placeholder="Enter the answer with markdown support..."
                    disabled={submitting}
                    {...register("answer", { required: "Answer is required" })}
                    className="w-full
px-4
py-3.5
rounded-xl
border
hover:border-dark-500/30
focus:border-dark-500/50
focus:outline-none
transition-all
duration-300
disabled:opacity-60
font-inter
focus:ring-1
focus:ring-dark-500/50
border-slate-700/50
bg-slate-900/80
text-white
placeholder:text-slate-500
backdrop-blur-sm"
                />
            </div>

            {/* Info Message */}
            <div className="p-4
    rounded-xl
    border
    text-sm
    font-inter

    bg-blue-500/10
    border-blue-500/30
    text-blue-300">
                <p>💡 Your answer will be automatically translated to Bengali for wider accessibility.</p>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-3 pt-4">
                <button
                    type="submit"
                    disabled={submitting}
                    className="group relative flex-1 px-6 py-3.5 rounded-xl font-poppins font-bold text-white overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
                >
                    {/* Background Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-cyan-500/50 group-disabled:shadow-none"></div>

                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    {/* Content */}
                    <span className="relative flex items-center justify-center gap-2 group-hover:translate-x-0.5 transition-transform duration-300">
                        {submitting && <LoaderCircle size={18} className="animate-spin" />}
                        {submitting
                            ? mode === "edit"
                                ? "Updating..."
                                : "Saving..."
                            : mode === "edit"
                                ? "Update Question"
                                : "Save Question"}
                    </span>
                </button>

                <button
                    type="button"
                    onClick={() => Router.back()}
                    disabled={submitting}
                    className="px-6
    py-3.5
    rounded-xl
    font-poppins
    font-bold
    transition-all
    duration-300
    disabled:opacity-60
    disabled:cursor-not-allowed
    cursor-pointer

    text-white
    border-slate-600/50
    bg-slate-800/40
    hover:bg-slate-800/60
    hover:border-slate-500/50"
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}