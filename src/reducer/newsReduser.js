import { createSlice } from "@reduxjs/toolkit";

const initialData = {
    loading: false,
    error: null,
    news: [],
    hasMore: null,
    lastId: null,
    update: {
        loading: false,
        error: null,
    }
    
}

const newsSlice = createSlice({
    name: 'news',
    initialState: initialData,
    reducers:{
        fetchNewsRequested: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchNewsSucceeded: (state, action) => {
            state.hasMore = action.payload.hasMore;

            if (!action.payload.update) {
                state.news = action.payload.news;
                state.loading = false;
                state.error = null;
            }
            else {
                state.news = [...state.news, ...action.payload.news];
                state.update.loading = false;
                state.update.error = null;
            }

            if (state.news.length > 0) 
                state.lastId = state.news[state.news.length - 1].id;
        },
        fetchNewsFailed: (state, action) => {
            if (!action.payload.update) {
                state.loading = false;
                state.error = action.payload.error;
            } else {
                state.update.loading = false;
                state.update.error = action.payload.error;
            }
            
        },
        fetchUpdateNewsRequested: (state, action) => {
            state.update.loading = true;
            state.update.error = null;
            state.currentId = action.payload || null;
        },
    }
})

export default newsSlice;
export const {
    fetchNewsFailed, 
    fetchNewsRequested, 
    fetchNewsSucceeded,
    fetchUpdateNewsRequested
} = newsSlice.actions;