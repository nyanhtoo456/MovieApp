import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Box, Container, Typography } from "@mui/material";
import { getGenres } from "../services/MovieApi";

export default function Genres() {
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    let mounted = true;
    getGenres().then((res) => {
      if (!mounted) return;
      setGenres(res.data.genres || []);
    });
    return () => (mounted = false);
  }, []);

  return (
    <Box sx={{ mt: 11 ,mb: 32}}>
      <Container>
        <Typography variant="h5" sx={{ mb: 2 }}>
          Genres
        </Typography>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {genres.map((g) => (
            <Link key={g.id} to={`/genres/${g.id}`} style={{ textDecoration: 'none' }}>
              <Box
                sx={{
                  px: 2,
                  py: 1,
                  borderRadius: 16,
                  backgroundColor: "rgba(0, 61, 122, 0.08)",
                  border: "1px solid rgba(30,144,255,0.16)",
                  color: "#1d3d86",
                  cursor: "pointer",
                  '&:hover': {
                    backgroundColor: "rgba(30,144,255,0.16)",
                  },
                }}
              >
                {g.name}
              </Box>
            </Link>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
