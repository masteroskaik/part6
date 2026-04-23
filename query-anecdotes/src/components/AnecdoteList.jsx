import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getAll, updateVote } from '../services/anecdotes'
import { useShowNotification } from '../NotificationContext'

const AnecdoteList = () => {
  const queryClient = useQueryClient()
  const showNotification = useShowNotification()

  const { data: anecdotes, isLoading, isError } = useQuery({
    queryKey: ['anecdotes'],
    queryFn: getAll
  })

  const voteMutation = useMutation({
    mutationFn: updateVote,
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: ['anecdotes'] })
      showNotification(`you voted '${updated.content}'`)
    }
  })

  if (isLoading) return <div>loading...</div>
  if (isError) return <div>anecdote service not available due to problems in server</div>

  const sorted = [...anecdotes].sort((a, b) => b.votes - a.votes)

  return (
    <div>
      {sorted.map(a => (
        <div key={a.id}>
          <div>{a.content}</div>
          <div>
            has {a.votes} votes
            <button onClick={() => voteMutation.mutate({ ...a, votes: a.votes + 1 })}>vote</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList