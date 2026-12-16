// Dependencies are supplied by the caller, so they can't be checked statically.
/* oxlint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'

/** Loads data with `loader` whenever `deps` change; returns { data, error, loading }. */
export function useApi(loader, deps) {
  const [state, setState] = useState({ data: null, error: null, loading: true })

  useEffect(() => {
    let cancelled = false
    setState((s) => ({ ...s, loading: true }))
    loader().then(
      (data) => !cancelled && setState({ data, error: null, loading: false }),
      (error) => !cancelled && setState({ data: null, error, loading: false }),
    )
    return () => {
      cancelled = true
    }
  }, deps)

  return state
}
