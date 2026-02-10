import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { getMoviesData, getTVData } from "../services/MovieApi";

export default function MovieDetails({}) {
    const {id} = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const [movie , setMovie] = useState({});

    useEffect(() => {
        const isTV = location.pathname.startsWith('/tv/');
        const fetchData = async () => {
            const res = isTV ? await getTVData(id) : await getMoviesData(id);
            setMovie(res.data);
        };
        fetchData();
    }, [id, location.pathname]);

    const upper = (text) => {
        return text ? String(text).toUpperCase() : "";
    }
    
    return(
        <Box sx={{ mt: 8 }}>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 1 }}>
                
                <Box sx={{ flexShrink: 0 ,margin: "auto",maxWidth:"600px",minWidth: "100px", maxHeight:"900px", minHeight: "300px"}}>
                    <Typography variant="h4" fontWeight={500} sx={{ mb: 1,color:"whitesmoke" }}>
                        {movie.title || movie.name}
                    </Typography>
                    <img 
                        src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : "https://via.placeholder.com/500x750?text=No+Image"} 
                        alt={movie.title || movie.name} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }}
                    />
                </Box>
                <Box sx={{ flex: 1 }}>
                    <Typography variant="h3" fontWeight={600} sx={{ mb: 1, color: "whitesmoke", p: 0 }}>
                        Overview
                    </Typography>

                    <Typography sx={{ mb: 2, color: "whitesmoke", p: 0 }}>
                        {movie.overview}
                    </Typography>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1, p: 0 }}>
                        <Typography variant="h6" sx={{ color: "whitesmoke", p: 0, m: 0 }}>
                            Release Date
                        </Typography>
                        <Typography sx={{ color: "#d30808", p: 0, m: 0 }}>
                            {movie.release_date || movie.first_air_date}
                        </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1, p: 0 }}>
                        <Typography variant="h6" sx={{ color: "whitesmoke", p: 0, m: 0 }}>
                            Language
                        </Typography>
                        <Typography sx={{ color: "#d30808", p: 0, m: 0 }}>
                            {upper(movie.original_language)}
                        </Typography>
                    </Box>

                    {movie.revenue !== undefined && (
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1, p: 0 }}>
                            <Typography variant="h6" sx={{ color: "whitesmoke", p: 0, m: 0 }}>
                                Revenue
                            </Typography>
                            <Typography sx={{ color: "#d30808", p: 0, m: 0 }}>
                                ${movie.revenue ? movie.revenue.toLocaleString() : '0'}
                            </Typography>
                        </Box>
                    )}

                    {movie.runtime !== undefined && (
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1, p: 0 }}>
                            <Typography variant="h6" sx={{ color: "whitesmoke", p: 0, m: 0 }}>
                                Duration
                            </Typography>
                            <Typography sx={{ color: "#d30808", p: 0, m: 0 }}>
                                {movie.runtime} minutes
                            </Typography>
                        </Box>
                    )}

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1, p: 0 }}>
                        <Typography variant="h6" sx={{ color: "whitesmoke", p: 0, m: 0 }}>
                            Status
                        </Typography>
                        <Typography sx={{ color: "#d30808", p: 0, m: 0 }}>
                            {movie.status}
                        </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 0 }}>
                        <Typography variant="h6" sx={{ color: "whitesmoke", p: 0, m: 0 }}>
                            Genres
                        </Typography>
                        <Typography sx={{ color: "#d30808", p: 0, m: 0 }}>
                            {movie.genres ? movie.genres.map((g) => g.name).join(', ') : ''}
                        </Typography>
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}