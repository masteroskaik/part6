import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as anecdoteService from '../services/anecdotes'

export const initializeAnecdotes = createAsyncThunk(
  'anecdotes/initialize',
  async () => await anecdoteService.getAll()
)

export const createAnecdote = createAsyncThunk(
  'anecdotes/create',
  async (content) => await anecdoteService.createNew(content)
)

export const voteAnecdote = createAsyncThunk(
  'anecdotes/vote',
  async (anecdote) => {
    const updated = { ...anecdote, votes: anecdote.votes + 1 }
    return await anecdoteService.updateVote(updated)
  }
)

const anecdoteSlice = createSlice({
  name: 'anecdotes',
  initialState: [],
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(initializeAnecdotes.fulfilled, (state, action) => action.payload)
      .addCase(createAnecdote.fulfilled, (state, action) => {
        state.push(action.payload)
      })
      .addCase(voteAnecdote.fulfilled, (state, action) => {
        return state.map(a => a.id === action.payload.id ? action.payload : a)
      })
  }
})

export default anecdoteSlice.reducer