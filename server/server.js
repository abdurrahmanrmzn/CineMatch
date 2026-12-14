
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.get("/api/movies/now-playing", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1",
      {
        headers: {
          Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
          accept: "application/json",
        },
      }
    );

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Failed to retrieve movies from TMDB"
      });
    }

    const data = await response.json();
    res.json(data);

  } catch (error) {
    console.error("TMDB error:", error.message);

    res.status(500).json({
      error: "Internal server error"
    });
  }
});

app.get("/api/movies/:movieId", async (req, res) => {
  try {
    const { movieId } = req.params;

    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}?language=en-US`,
      {
        headers: {
          Authorization: `Bearer ${process.env.TMDB_TOKEN}`,
          accept: "application/json",
        },
      }
    );

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Could not load movie details.",
      });
    }

    const data = await response.json();
    res.json(data);

  } catch (error) {
    console.error("TMDB error:", error.message);

    res.status(500).json({
      error: "Internal server error",
    });
  }
});

app.listen(process.env.PORT || 5000, () => {
  console.log("Backend server running on port 5000");
});
