import { useEffect, useState } from "react"
import { getMovies, getTV } from "../services/MovieApi"
import { Box, Container, Typography } from "@mui/material";
import SearchBar from "../components/SearchBar";
import CardSlider from "../components/CardSlider";

export default function Home() {
    const [Popular, setPopular ] = useState([]);
    const [Toprate, setToprate] = useState([]);
    const [PopularTV, setPopularTV] = useState([]);
    const [ToprateTV, setToprateTV] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const res = await getMovies("popular");
                setPopular(res.data.results || []);
                const res2 = await getMovies("top_rated");
                setToprate(res2.data.results || []);
                const res3 = await getTV("popular");
                setPopularTV(res3.data.results || []);
                const res4 = await getTV("top_rated");
                setToprateTV(res4.data.results || []);
            } catch (error) {
                setError("Can't get API");
            }
        };
        fetchMovies();
    }, []);

    return(
        <>
        <Box sx={{mt:11}}> 
        <Container maxWidth="sm" sx={{display:"flex", justifyContent:"center"}}>
            <SearchBar />
        </Container>
        <Box>
            { error && <Typography>{error}</Typography>}
            
                <Box>
                    <CardSlider title="Popular Movies" data={Popular} type="movie"/>
                    <CardSlider title="Top Rated Movies" data={Toprate} type="movie"/>
                    <CardSlider title="Popular Series" data={PopularTV} type="tv"/>
                    <CardSlider title="Top Rated Series" data={ToprateTV} type="tv"/>
                </Box>
        
        </Box>
        </Box>
        </>
    )
}

   