import { createSlice } from "@reduxjs/toolkit";

const searchSclice = createSlice({
    name: 'search',
    initialState: {
        query: '',
        activeTab: 'photos',
        results: [],
        loading: false,
        error: null
    },
    reducers: {
        setQuery(state, action) {
            state.query = action.payload
        },
        setActiveTabs(state, action) {
            state.activeTab = action.payload
        },
        setResults(state, action) {
            state.results = action.payload
            state.loading = false
        },
        setLoading(state) {
            state.loading = true
            state.error = null
        },
        setError(state, action) {
            state.error = action.payload
            state.loading = false
        },
        clearResult(state) {
            state.results = []
        }
    }
})

export const { setQuery, setActiveTabs, setLoading, setResults, setError, clearResult } = searchSclice.actions
export default searchSclice.reducer