import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Container, Typography } from "@mui/material";
import { getMoviesByGenre, getGenres } from "../services/MovieApi";
import MovieCard from "../components/MovieCard";

export default function GenreContent() {
  const { id } = useParams();
  const [genreName, setGenreName] = useState("");
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    let mounted = true;

    // Get genre name
    getGenres().then((res) => {
      if (!mounted) return;
      const genre = res.data.genres.find((g) => g.id === parseInt(id));
      if (genre) setGenreName(genre.name);
    });

    // Get movies for genre
    getMoviesByGenre(id).then((res) => {
      if (!mounted) return;
      setMovies(res.data.results || []);
    });

    return () => (mounted = false);
  }, [id]);

  return (
    <Box sx={{ mt: 11 }}>
      <Container>
        <Typography variant="h4" sx={{ mb: 2 }}>
          {genreName} Movies
        </Typography>

        <Box  sx={{marginLeft: "2.5rem",maxWidth:"1300px",minWidth: "450px"}}>
                  {movies.map((movie) => (
                    <Box key={movie.id} item sx={{display: "inline-block", width: "200px",margin: "10px 5px"}}>
                      <MovieCard movie={movie} />
                    </Box>
                  ))}
                </Box>
      </Container>
    </Box>
  );
}