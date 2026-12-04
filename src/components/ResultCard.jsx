
import React from 'react'
import { useDispatch } from 'react-redux'
import { addCollection, addToast } from '../redux/features/collectionSlice'

const ResultCard = ({ item }) => {

    const dispatch = useDispatch()

    const addToCollection = (item) => {
        dispatch(addCollection(item))
        dispatch(addToast())
    }

    return (
        <div className='w-80 relative h-80 bg-amber-50 rounded-xl overflow-hidden'>

            <a target='_blank' rel="noreferrer" href={item.url} className='h-full'>

                {item.type === 'photo' &&
                    <img className='h-full w-full object-cover object-center'
                        src={item.src} alt="" />
                }

                {item.type === 'video' &&
                    <video className='h-full w-full object-cover object-center'
                        autoPlay loop muted src={item.src}>
                    </video>
                }

                {item.type === 'gif' &&
                    <img className='h-full w-full object-cover object-center'
                        src={item.src} alt="" />
                }

            </a>

            <div className='flex justify-between items-center text-white absolute bottom-0 gap-3 w-full py-4 px-5'>

                <h2 className='text-lg font-semibold capitalize h-12 overflow-hidden'>
                    {item.title}
                </h2>

                <button
                    onClick={() => {
                        addToCollection(item)
                    }}
                    className='active:scale-95 bg-indigo-500 text-white rounded px-3 py-2 font-medium cursor-pointer'>
                    Save
                </button>

            </div>
        </div>
    )
}

export default ResultCard
