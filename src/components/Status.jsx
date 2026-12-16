export function Status({ loading, error }) {
  if (loading) return <p className="status">Loading…</p>
  if (error) {
    const message =
      error.status === 404
        ? 'That record could not be found.'
        : 'Could not reach the PetClinic server. Is the backend running?'
    return <p className="status status-error">{message}</p>
  }
  return null
}
