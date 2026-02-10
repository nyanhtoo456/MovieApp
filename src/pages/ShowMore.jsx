import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovies, getTV } from "../services/MovieApi";
import { Box, Container, Typography, Button } from "@mui/material";
import MovieCard from "../components/MovieCard";

export default function ShowMore() {
  const { category } = useParams();
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);

  // Convert URL-friendly category back to API category
  const getApiCategory = (cat) => {
    const categoryMap = {
      'popular-movies': 'popular',
      'top-rated-movies': 'top_rated',
      'upcoming-movies': 'upcoming',
      'now-playing-movies': 'now_playing',
      'popular-series': 'popular',
      'top-rated-series': 'top_rated'
    };
    return categoryMap[cat] || 'popular'; // default to popular if not found
  };

  const isTV = category.includes('series');
  const apiCategory = getApiCategory(category);
  const displayTitle = category.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      try {
        const res = isTV ? await getTV(apiCategory, page) : await getMovies(apiCategory, page);
        if (mounted) setMovies(res.data.results || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
    return () => (mounted = false);
  }, [page, apiCategory, isTV]);

  const items = (movies || []).slice(0, 18);

  const changePage = (p) => setPage(p);

  return (
    <Box sx={{ mt: 11 }}>
      <Container>
        <Typography variant="h5" sx={{ mb: 2 }}>
          {displayTitle}
        </Typography>
        <Box  sx={{marginLeft: "2.5rem",maxWidth:"1300px",minWidth: "450px"}}>
          {items.map((movie) => (
            <Box key={movie.id} item sx={{display: "inline-block", width: "200px",margin: "10px 5px"}}>
              <MovieCard movie={movie} type={isTV ? 'tv' : 'movie'} />
            </Box>
          ))}
        </Box>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mt: 3 }}>
          <Button
            variant="outlined"
            onClick={() => changePage(Math.max(1, page - 1))}
            disabled={page === 1}
          >
            Previous
          </Button>

          {[1, 2, 3, 4, 5].map((p) => (
            <Button
              key={p}
              variant={p === page ? "contained" : "outlined"}
              onClick={() => changePage(p)}
            >
              {p}
            </Button>
          ))}

          <Button variant="outlined" onClick={() => changePage(page + 1)}>
            Next
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
