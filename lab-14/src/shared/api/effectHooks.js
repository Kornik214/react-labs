import { useEffect, useState } from 'react'
import { useClient } from './client.js'

function useRequest(path) {
  const client = useClient()
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    client.get(path, { signal }).then(
      (data) => {
        if (!signal.aborted) {
          setResult({ path, data, error: null })
        }
      },
      (error) => {
        if (!signal.aborted) {
          setResult({ path, data: undefined, error })
        }
      },
    )

    return () => controller.abort()
  }, [client, path, attempt])

  const current = result?.path === path ? result : null

  return {
    data: current?.data,
    isPending: current === null,
    isError: Boolean(current?.error),
    error: current?.error ?? null,
    refetch: () => setAttempt((a) => a + 1),
  }
}

export function useMovies() {
  return useRequest('/movies')
}

export function useMovie(movieId) {
  return useRequest(`/movies/${movieId}`)
}

export function useMovieSessions(movieId) {
  return useRequest(`/sessions?movieId=${movieId}`)
}

export function useDaySessions(day) {
  return useRequest(`/sessions?day=${day}`)
}

export function useTickets() {
  return useRequest('/tickets')
}

export function useBooking(sessionId) {
  const client = useClient()
  const session = useRequest(`/sessions/${sessionId}`)
  const [bookState, setBookState] = useState({
    isPending: false,
    error: null,
  })

  function mutate(seats, { onSuccess, onError } = {}) {
    setBookState({ isPending: true, error: null })

    client.post('/bookings', { sessionId, seats }).then(
      (data) => {
        setBookState({ isPending: false, error: null })
        onSuccess?.(data)
      },
      (error) => {
        setBookState({ isPending: false, error })
        if (error.status === 409) {
          session.refetch()
        }
        onError?.(error)
      },
    )
  }

  return {
    session,
    book: {
      mutate,
      isPending: bookState.isPending,
      isError: Boolean(bookState.error),
      error: bookState.error,
    },
  }
}
