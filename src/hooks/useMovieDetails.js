import { useEffect, useState } from "react";

function useMovieDetails(movieId) {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!movieId) {
      setMovie(null);
      setError("Movie not found.");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function fetchMovieDetails() {
      setLoading(true);
      setError("");
      setMovie(null);

      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${movieId}?language=en-US`,
          {
            headers: {
              Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
              accept: "application/json",
            },
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Could not load movie details.");
        }

        const data = await response.json();
        setMovie(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchMovieDetails();

    return () => controller.abort();
  }, [movieId, retryCount]);

  function retry() {
    setRetryCount((current) => current + 1);
  }

  return { movie, loading, error, retry };
}

export default useMovieDetails;