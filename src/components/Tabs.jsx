import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/features/searchSlice'

const Tabs = () => {
    const tabs = ['photos', 'videos', 'gif']
    const dispatch = useDispatch()
    const activeTab = useSelector((state) => state.search.activeTab)
    return (
        <div className='flex gap-5 p-10'>
            {tabs.map((ele, index) => {
                return (<button
                    className={`${activeTab === ele ? 'bg-blue-600':'bg-gray-400'} transition cursor-pointer active:scale-90 px-5 py-3 rounded uppercase`}
                    key={index}
                    onClick={() => {
                        dispatch(setActiveTabs(ele))
                    }}
                >
                    {ele}
                </button>
                )
            })}
        </div>
    )
}

export default Tabs