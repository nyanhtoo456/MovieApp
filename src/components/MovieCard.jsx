
import { Box, Card, CardContent, CardMedia, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom"
import { Star as StarIcon } from "@mui/icons-material"

export default function MovieCard({movie, type}) {
    const imageUrl = movie?.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "https://via.placeholder.com/500x750?text=No+Image";
    const navigate = useNavigate();
    
    const releaseDate = movie?.release_date || movie?.first_air_date;
    const formattedDate = releaseDate ? new Date(releaseDate).getFullYear() : 'N/A';
    
    return(
        <>
            <Card
            sx={{minWidth: 190,
                cursor: "pointer",
                borderRadius: "6px",
                border:"1px solid #484848",
                bgcolor: "black",
                height:"fit-content",
                overflow: "hidden",
                transition: "0.4s",
                "&:hover": { transform: "scale(1.05)"}
            }}>
                <Box sx={{ position: 'relative' }}>
                    <CardMedia
                        component="img"
                        image={imageUrl}
                        alt={movie?.title || movie?.name}
                        onClick={() => navigate(`/${type}/${movie.id}`)}
                        sx={{height: 280, objectFit: "cover", cursor: "pointer"}}
                    />
                    {/* Vote Average - Left Top */}
                    <Box
                        sx={{
                            position: 'absolute',
                            top: 8,
                            left: 8,
                            bgcolor: 'rgba(0, 0, 0, 0.7)',
                            borderRadius: '4px',
                            px: 1,
                            py: 0.5,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5
                        }}
                    >
                        <StarIcon sx={{ color: '#ffd700', fontSize: 16 }} />
                        <Typography variant="body2" sx={{ color: 'white', fontWeight: 'bold' }}>
                            {movie?.vote_average?.toFixed(1) || 'N/A'}
                        </Typography>
                    </Box>
                    {/* Release Date - Left Bottom */}
                    <Box
                        sx={{
                            position: 'absolute',
                            bottom: 8,
                            left: 8,
                            bgcolor: 'rgba(0, 0, 0, 0.7)',
                            borderRadius: '4px',
                            px: 1,
                            py: 0.5
                        }}
                    >
                        <Typography variant="body2" sx={{ color: 'white', fontWeight: 'bold' }}>
                            {formattedDate}
                        </Typography>
                    </Box>
                </Box>
                <Typography
                 fontWeight={500}
                 sx={{whiteSpace:"nowrap",
                                overflow:"hidden",
                                textOverflow:"ellipsis", 
                                bgcolor:"#0f0d0d",
                                color: "#ece9e8",
                                paddingBlock: "4px",
                                paddingLeft: "6px"}}  >
                    {movie?.title || movie?.name}
                </Typography>
            </Card>
        </>
    )
}