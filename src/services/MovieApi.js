import axios from "axios";

const apiKey = import.meta.env.VITE_TMDB_API_KEY;
const looksLikeV4Token = typeof apiKey === 'string' && /^eyJ/.test(apiKey);

const client = axios.create({
    baseURL: "https://api.themoviedb.org/3",
    headers: looksLikeV4Token ? { Authorization: `Bearer ${apiKey}` } : {},
});

const withApiKeyParam = (params = {}) => {
    if (!looksLikeV4Token && apiKey) return { api_key: apiKey, ...params };
    return params;
};

export const getMovies = (category, page = 1) => {
    return client.get(`/movie/${category}`, { params: withApiKeyParam({ page }) });
}

export const getTV = (category, page = 1) => {
    return client.get(`/tv/${category}`, { params: withApiKeyParam({ page }) });
}

export const getAllMovies = (page = 1) => {
    return client.get(`/discover/movie`, { params: withApiKeyParam({ page }) });
}

export const getTVs = (page = 1) => {
    return client.get(`/discover/tv`, { params: withApiKeyParam({ page }) });
}

export const getGenres = () => {
    return client.get(`/genre/movie/list`, { params: withApiKeyParam() });
}

export const getMoviesByGenre = (genreId, page = 1) => {
    return client.get(`/discover/movie`, { params: withApiKeyParam({ with_genres: genreId, page }) });
}

export const getTVByGenre = (genreId, page = 1) => {
    return client.get(`/discover/tv`, { params: withApiKeyParam({ with_genres: genreId, page }) });
}

export const getMoviesData = (id) => {
    return client.get(`/movie/${id}`, { params: withApiKeyParam() });
}

export const getTVData = (id) => {
    return client.get(`/tv/${id}`, { params: withApiKeyParam() });
}

export const searchMovie = (query) => {
    return client.get(`/search/movie`, { params: withApiKeyParam({ query: query }) });
}

export const searchTV = (query) => {
    return client.get(`/search/tv`, { params: withApiKeyParam({ query: query }) });
}
