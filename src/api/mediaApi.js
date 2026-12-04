import axios from 'axios'

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY
const GIPHY_KEY = import.meta.env.VITE_GIPHY_KEY
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_KEY

  

export async function fetchPhotos(query, page = 1, per_page = 20) {
    const response = await axios.get('https://api.unsplash.com/search/photos', {
        params: { query, page, per_page },
        headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` }

    });
    return response.data
}


export async function fetchVideo(query, per_page = 20) {
    const response = await axios.get('https://pixabay.com/api/videos/', {
        params: { key: PIXABAY_KEY, q: query, per_page },
    });
    return response.data
}

export async function fetchGif(query, per_page = 20) {
    const response = await axios.get('https://api.giphy.com/v1/gifs/search/', {
        params: { api_key: GIPHY_KEY, q: query, limit: per_page },
    });
    return response.data
}