import { useState } from 'react'
 
import Mainrouter from './router/Mainrouter.jsx';
import Home from './pages/Home.jsx';
import NavBar from './components/NavBar.jsx';


function App() {
  
  //Showing the main content of the app, Home page and the NavBar.
  //Mainrouter will handle the routing of the app.
  //NavBar will show the navigation links.
  //Home will be the main page where the user can search for GitHub users.

  return (
    <div className='w-full h-screen bg-slate-900 flex items-center'>
      <div className='w-full md:w-4/5 lg:w-3/5 mx-auto h-[400px] bg-slate-400 flex flex-col border-4 border-gray-400'>
      <NavBar/>
      <Mainrouter/>
      </div>
    </div>
  )
}

export default App
