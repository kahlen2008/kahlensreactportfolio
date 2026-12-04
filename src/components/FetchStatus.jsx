/**
 * Shows "Loading…" or an error message for a useFetch() call.
 * Renders nothing once the data has arrived.
 */
export default function FetchStatus({ loading, error, what }) {
  if (loading) {
    return (
      <p className="fetch-status" role="status">
        <i className="fas fa-circle-notch fa-spin" aria-hidden="true"></i> Loading {what} from GitHub…
      </p>
    )
  }
  if (error) {
    return (
      <p className="fetch-status fetch-status--error" role="alert">
        <i className="fas fa-triangle-exclamation" aria-hidden="true"></i> Couldn’t load {what}. {error.message}
      </p>
    )
  }
  return null
}
