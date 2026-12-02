import axios from 'axios';

const tmdbUrl = process.env.EXPO_PUBLIC_TMDB_BASE_URL;
const tmdbAuthToken = process.env.EXPO_PUBLIC_TMDB_ACCESS_TOKEN;

export const apiTmdb = axios.create({
    baseURL: tmdbUrl,
    headers: {
        Authorization: `Bearer ${tmdbAuthToken}`
    }
})
