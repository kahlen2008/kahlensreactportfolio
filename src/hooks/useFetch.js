import { useEffect, useState } from 'react'

// Responses we've already fetched, by URL. Moving between pages reuses them
// instead of asking GitHub again (the API allows only 60 requests an hour
// without logging in).
const cache = new Map()

/**
 * Fetches JSON from a URL and returns { data, loading, error }.
 *
 *   const { data, loading, error } = useFetch('https://api.github.com/users/kahlen2008')
 *
 * It fetches again whenever the URL changes (e.g. a new repo name in /projects/:name).
 */
export default function useFetch(url) {
  // The last finished request: which URL it was for, and what came back
  const [result, setResult] = useState({ url: null, data: null, error: null })

  useEffect(() => {
    if (cache.has(url)) return

    // Cancels the request if the component unmounts or the URL changes
    // before it finishes, so an old response can't overwrite a newer one.
    const controller = new AbortController()

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (res.status === 403) throw new Error('GitHub’s hourly request limit was reached. Try again in a little while.')
        if (res.status === 404) throw new Error('Not found on GitHub.')
        if (!res.ok) throw new Error(`GitHub returned an error (${res.status}).`)
        return res.json()
      })
      .then((json) => {
        cache.set(url, json)
        setResult({ url, data: json, error: null })
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setResult({ url, data: null, error: err })
      })

    return () => controller.abort()
  }, [url])

  if (cache.has(url)) return { data: cache.get(url), loading: false, error: null }

  // Still loading until a result arrives for *this* URL
  const done = result.url === url
  return { data: done ? result.data : null, loading: !done, error: done ? result.error : null }
}
