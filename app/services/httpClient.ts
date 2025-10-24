import axios from 'axios';


export const httpClient = axios.create({
baseURL: 'https://rickandmortyapi.com/api',
timeout: 10000,
});