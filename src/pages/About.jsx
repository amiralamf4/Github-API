import React from 'react'

const About = () => {
  return (
    <div className='p-5'>
        <h1 className='text-[1.4rem]'>GitHub – A Beginner React Project</h1>
        <h3 className='text-[1.1rem] mt-5'>This project allows you to search for any GitHub user simply by entering their username. It is one of the best beginner-friendly projects to learn React, as it covers a wide range of core concepts. While building this project, you will gain a clear understanding of:</h3>
        <ul className='mt-5 flex flex-col gap-2 text-[1.1rem]'>
            <li> <span className='font-[600]'>● Components </span>– how to structure and reuse UI elements.</li>
            <li> <span className='font-[600]'>● React Router</span> – for navigating between different pages.</li>
            <li> <span className='font-[600]'>● Context API</span> – for managing and sharing state across components.</li>
            <li> <span className='font-[600]'>● API Integration </span>– fetching and displaying real-time data from GitHub.</li>
        </ul>
        <h3 className='text-center mt-10 text-gray-600'>©2025 Amir Alam</h3>
    </div>
  )
}

export default About