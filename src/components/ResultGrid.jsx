import { useEffect } from 'react'
import { fetchPhotos, fetchVideo, fetchGif } from '../api/mediaApi'
import { setResults, setLoading, setActiveTabs, setError, setQuery } from '../redux/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'
import ResultCard from './ResultCard'


const ResultGrid = () => {
    const { query, activeTab, results, loading, error } = useSelector((store) => store.search)
    const dispatch = useDispatch()
    useEffect(() => {
        if (!query) return
        const getData = async () => {
            try {
                dispatch(setLoading())
                let data = []
                if (activeTab === 'photos') {
                    let response = await fetchPhotos(query)
                    data = response.results.map((item) => ({
                        id: item.id,
                        type: 'photo',
                        title: item.alt_description,
                        thumbnail: item.urls.small,
                        src: item.urls.full,
                        url: item.links.html

                    }))
                }
                if (activeTab === 'videos') {
                    let response = await fetchVideo(query)
                    console.log(response);
                    data = response.hits.map((item) => ({
                        id: item.id,
                        type: 'video',
                        title: item.name,
                        thumbnail: item.videos.large.thumbnail,
                        src: item.videos.large.url,
                        url: item.videos.large.url
                    }))
                }
                if (activeTab === 'gif') {
                    let response = await fetchGif(query)
                    data = response.data.map((item) => ({
                        id: item.id,
                        type: 'gif',
                        title: item.title,
                        thumbnail: item.images.fixed_width.url,
                        src: item.images.original.url,
                        url: item.images.original.url,
                    }))
                }
                dispatch(setResults(data))
            } catch (err) {
                dispatch(setError(err.message))
            }
        }

        getData();
    }, [query, activeTab,dispatch])
    if (error) return <h1>Error</h1>
    if (loading) return <h1>Loading...</h1>


    return (
        <div className='flex justify-center flex-wrap gap-5 overflow-auto px-5'>

            {results.map((item, index) => {
                return <div key={index}>
                     <ResultCard item={item} />
                </div>
            })}

        </div>
    )
}

export default ResultGrid


