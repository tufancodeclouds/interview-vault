export interface QuestionItem {
    _id: string;
    userEmail: string;
    category: string;
    question: string;
    answer: string;
    questionBn?: string;
    answerBn?: string;
    favorite: boolean;
}

export interface QuestionTranslation {
    questionBn: string;
    answerBn: string;
}
