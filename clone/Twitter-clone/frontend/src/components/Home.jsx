import React from 'react'
import LeftSidebar from './LeftSidebar'
import RightSidebar from './RightSidebar'
import Feed from './Feed'
const Home = () => {
  return (
   
    <div className="flex justify-between w-[80%] mx-auto align-middle">
      <LeftSidebar/>
      <Feed/>
      <RightSidebar/>
    </div>
  )
}

export default Home