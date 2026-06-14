import AppLayout
    from "@/components/layout/AppLayout";

import QuestionForm
    from "@/components/forms/QuestionForm";

export default function AddPage() {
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
                    Add Question
                </h1>

                <QuestionForm />
            </div>
        </AppLayout>
    );
}
