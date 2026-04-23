import axios from 'axios'
const baseUrl = 'http://localhost:3001/anecdotes'

export const getAll = () => axios.get(baseUrl).then(r => r.data)
export const createNew = (content) => axios.post(baseUrl, { content, votes: 0 }).then(r => r.data)
export const updateVote = (anecdote) => axios.put(`${baseUrl}/${anecdote.id}`, anecdote).then(r => r.data)