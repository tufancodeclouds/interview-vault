import mongoose, {
    Schema,
    Document,
    Model,
} from "mongoose";

export interface IQuestion extends Document {
    userEmail: string;

    category: string;

    question: string;

    answer: string;

    questionBn: string;

    answerBn: string;

    favorite: boolean;

    createdAt: Date;

    updatedAt: Date;
}

const QuestionSchema = new Schema<IQuestion>(
    {
        userEmail: {
            type: String,
            required: true,
            index: true,
            trim: true,
            lowercase: true,
        },

        category: {
            type: String,
            required: true,
            trim: true,
        },

        question: {
            type: String,
            required: true,
            trim: true,
        },

        answer: {
            type: String,
            required: true,
            trim: true,
        },

        questionBn: {
            type: String,
            default: "",
            trim: true,
        },

        answerBn: {
            type: String,
            default: "",
            trim: true,
        },

        favorite: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

const Question: Model<IQuestion> =
    mongoose.models.Question ||
    mongoose.model<IQuestion>(
        "Question",
        QuestionSchema
    );

export default Question;
