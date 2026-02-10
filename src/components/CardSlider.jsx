import { Box, Button, Typography } from "@mui/material";
import MovieCard from "./MovieCard";
import { useNavigate } from "react-router-dom";

export default function CardSlider({title, data, type}) {
    const navigate = useNavigate();

    return(
        <>
            <Box sx={{mb: 3}}>
                <Box sx={{display: 'flex', width: '100%', justifyContent:"space-between", paddingInline:'2rem'}}>
                    <Typography variant="h5" fontWeight={600}>
                    {title}
                    </Typography>
                    <Button onClick={() => navigate(`/showmore/${title.toLowerCase().replace(/\s+/g, '-')}`)}>Show more</Button>
                </Box>
            <Box className="card-slider" sx={{paddingBlock:"9px",
                      marginInline:"1rem",
                      display: "flex",
                      gap: 1.5,
                      overflowX: "auto",
                      pb: 1,
                      paddingLeft: "1rem",
                      scrollbarWidth: "",
                      }}>
                {(data || []).map(item => (
                    <MovieCard key={item.id} movie={item} type={type} />
                ))}
            </Box>
            </Box>
        </>
    )
}