import axios from "axios";

import type {
    QuestionItem,
    QuestionTranslation,
} from "@/types/question";

const API = "/api/questions";

export const questionService = {
    getAll: async (): Promise<QuestionItem[]> => {
        const res =
            await axios.get(API);

        return res.data;
    },

    getById: async (
        id: string
    ): Promise<QuestionItem> => {
        const res =
            await axios.get(
                `${API}/${id}`
            );

        return res.data;
    },

    create: async (
        data: {
            category: string;
            question: string;
            answer: string;
            questionBn?: string;
            answerBn?: string;
        }
    ): Promise<QuestionItem> => {
        const res =
            await axios.post(
                API,
                data
            );

        return res.data;
    },

    update: async (
        id: string,
        data: Partial<
            Omit<QuestionItem, "_id">
        >
    ): Promise<QuestionItem> => {
        const res =
            await axios.put(
                `${API}/${id}`,
                data
            );

        return res.data;
    },

    delete: async (
        id: string
    ) => {
        const res =
            await axios.delete(
                `${API}/${id}`
            );

        return res.data;
    },

    translate: async (
        question: string,
        answer: string
    ): Promise<QuestionTranslation> => {
        const res =
            await axios.post(
                "/api/translate",
                {
                    question,
                    answer,
                }
            );

        return res.data;
    },

};

