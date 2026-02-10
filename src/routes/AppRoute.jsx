import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import MovieDetails from "../pages/MovieDetails";
import Movies from "../pages/Movies";
import Series from "../pages/Series";
import Genres from "../pages/Genres";
import GenreContent from "../pages/GenreContent";
import SearchMovies from "../pages/SearchMovies";
import ShowMore from "../pages/ShowMore";

export default function AppRoutes() {
    return(
        <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/movie/:id" element={<MovieDetails/>}/>
            <Route path="/tv/:id" element={<MovieDetails/>}/>
            <Route path="/movies" element={<Movies/>} />
            <Route path="/series" element={<Series/>} />
            <Route path="/genres" element={<Genres/>} />
            <Route path="/genres/:id" element={<GenreContent/>} />
            <Route path="/search" element={<SearchMovies/>} />
            <Route path="/showmore/:category" element={<ShowMore/>}/>
            <Route path="*" element={<Home/>} />
        </Routes>
    )
}