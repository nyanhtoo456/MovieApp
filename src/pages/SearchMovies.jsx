import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { searchMovie, searchTV } from "../services/MovieApi";
import { Box, Container, Typography, Tabs, Tab, Grid } from "@mui/material";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";

export default function SearchMovies() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const [movies, setMovies] = useState([]);
    const [series, setSeries] = useState([]);
    const [tabValue, setTabValue] = useState(0);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (query) {
            setLoading(true);
            Promise.all([
                searchMovie(query).then(res => res.data.results || []),
                searchTV(query).then(res => res.data.results || [])
            ]).then(([movieResults, tvResults]) => {
                setMovies(movieResults);
                setSeries(tvResults);
                setLoading(false);
            }).catch(() => {
                setLoading(false);
            });
        }
    }, [query]);

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    return (
        <Box sx={{ mt: 11 }}>
            <Container maxWidth="xl">
            <Box sx={{ mb: 4 }}>
                <SearchBar />
            </Box>

            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={tabValue} onChange={handleTabChange} aria-label="search results tabs">
                    <Tab label={`Movies (${movies.length})`} />
                    <Tab label={`Series (${series.length})`} />
                </Tabs>
            </Box>
            {loading ? (
                <Typography>Loading...</Typography>
            ) : (
                <Box sx={{ mt: 2 }}>
                    {tabValue === 0 && (
                        <Box  sx={{marginLeft: "2.5rem",maxWidth:"1300px",minWidth: "450px"}}>
                                 {movies.map((movie) => (
                                   <Box key={movie.id} item sx={{display: "inline-block", width: "200px",margin: "10px 5px"}}>
                                     <MovieCard movie={movie} />
                                   </Box>
                                 ))}
                               </Box>
                    )}
                    {tabValue === 1 && (
                         <Box  sx={{marginLeft: "2.5rem",maxWidth:"1300px",minWidth: "450px"}}>
                                  {series.map((serie) => (
                                    <Box key={serie.id} item sx={{display: "inline-block", width: "200px",margin: "10px 5px"}}>
                                      <MovieCard movie={serie} />
                                    </Box>
                                  ))}
                                </Box>
                    )}
                </Box>
            )}
        </Container>
        </Box>
    );
}
