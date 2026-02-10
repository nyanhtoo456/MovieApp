import { useEffect, useState } from "react";
import { getTVs } from "../services/MovieApi";
import { Box, Container, Grid, Typography, Button } from "@mui/material";
import MovieCard from "../components/MovieCard";

export default function Series() {
  const [shows, setShows] = useState([]);
  const [page, setPage] = useState(1);
  

  useEffect(() => {
    let mounted = true;
    getTVs(page).then((res) => {
      if (mounted) setShows(res.data.results || []);
    });
    return () => (mounted = false);
  }, [page]);

  const items = (shows || []).slice(0, 18);

  const changePage = (p) => setPage(p);

  return (
    <Box sx={{ mt: 11 }}>
      <Container>
        <Typography variant="h5" sx={{ mb: 2 }}>
          Series
        </Typography>
        <Box  sx={{marginLeft: "2.5rem",maxWidth:"1300px",minWidth: "450px"}}>
                 {items.map((serie) => (
                   <Box key={serie.id} item sx={{display: "inline-block", width: "200px",margin: "10px 5px"}}>
                     <MovieCard movie={serie} />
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
