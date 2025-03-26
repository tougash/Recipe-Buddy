import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const BACKEND_URL = "http://localhost:8080";

export const fetchTags = createAsyncThunk("tags/fetchTags", async (_, { getState }) => {
    const { tags } = getState();
    if (tags.items.length > 0) {
        return tags.items;
    }

    let token = localStorage.getItem("jwt");
    const response = await fetch(`${BACKEND_URL}/tags/all`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `${token}`,
        },
    });

    if (!response.ok) {
        throw new Error("Retrieval failed");
    }
    return await response.json();
});

const tagsSlice = createSlice({
    name: "tags",
    initialState: {
        items: [],
        status: "idle",
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchTags.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchTags.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.items = action.payload;
            })
            .addCase(fetchTags.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message;
            });
    },
});

export default tagsSlice.reducer;
