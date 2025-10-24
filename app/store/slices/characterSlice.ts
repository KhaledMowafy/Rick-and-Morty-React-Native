import type { Character } from "../../domain/entities/Character";
import { di } from "../../core/di";
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type CharactersState = {
    items: Character[];
    page: number;
    nextPage: number | null;
    loading: boolean;
    error?: string;
};

const initialState: CharactersState = {
    items: [],
    page: 1,
    nextPage: 2,
    loading: false,
};

export const fetchCharacters = createAsyncThunk(
    "characters/fetch",
    async (_, { getState }) => {
        const state = getState() as { characters: CharactersState };
        const page = state.characters.page;
        const { results, nextPage } = await di.getCharacters.execute(page);
        return { results, nextPage } as {
            results: Character[];
            nextPage: number | null;
        };
    }
);

const charactersSlice = createSlice({
    name: "characters",
    initialState,
    reducers: {
        reset: () => initialState,
        incrementPage(state) {
            if (state.nextPage) {
                state.page = state.nextPage;
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCharacters.pending, (state) => {
                state.loading = true;
                state.error = undefined;
            })
            .addCase(fetchCharacters.fulfilled, (state, action) => {
                state.loading = false;
                state.items = [...state.items, ...action.payload.results];
                state.nextPage = action.payload.nextPage;
            })
            .addCase(fetchCharacters.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export const { reset, incrementPage } = charactersSlice.actions;
export default charactersSlice.reducer;
