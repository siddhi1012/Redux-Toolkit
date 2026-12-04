import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'
import { clearCollection } from '../redux/features/collectionSlice'
const CollectionPage = () => {
  const collection = useSelector(state => state.collection.items)
  const dispatch = useDispatch();
  const clearAll = () => {
    dispatch(clearCollection())
  }
  return (
    <div className='overflow-auto px-10 py-6'>
      {collection.length > 0 ? <div className='flex justify-between mb-6'>
        <h2 className='text-xl font-medium'>
          Your Collection
        </h2>
        <button onClick={() => {
          clearAll()
        }} className='bg-red-800 active:scale-95 transition cursor-pointer py-2 px-2 text-base font-medium rounded'>Clear Collection</button>
      </div> : <h2 className='text-xl text-center font-medium'>Collection is Empty</h2>}

      <div className='flex justify-start w-full flex-wrap gap-6'>
        {collection.map((item, index) => {
          return <div key={index}>
            <CollectionCard item={item} />
          </div>
        })}
      </div>
    </div>
  )
}

export default CollectionPage