import {
    createSlice,
} from "@reduxjs/toolkit";

const initialState = {
    isBengali: false,
};

const languageSlice =
    createSlice({
        name: "language",

        initialState,

        reducers: {
            toggleLanguage:
                (state) => {
                    state.isBengali =
                        !state.isBengali;
                },
        },
    });

export const {
    toggleLanguage,
} = languageSlice.actions;

export default
    languageSlice.reducer;