"use client";

import {
    useAppDispatch,
    useAppSelector,
} from "@/redux/hooks";

import {
    toggleLanguage,
} from "@/redux/features/languageSlice";

export default function LanguageToggle() {
    const dispatch =
        useAppDispatch();

    const isBengali =
        useAppSelector(
            (state) =>
                state.language.isBengali
        );

    return (
        <button
            onClick={() =>
                dispatch(
                    toggleLanguage()
                )
            }
            className="cursor-pointer text-white"
        >
            {isBengali
                ? "English"
                : "বাংলা"}
        </button>
    );
}
