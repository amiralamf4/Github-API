import React, { useContext } from 'react'
import  profilePic from "../assets/profile.jpg";
import Searchbar from '../components/Searchbar';
import { Api_Context } from '../context/APIContext';


const Home = () => {

   const { data, setData } = useContext(Api_Context) // Context
    console.log("home: ",data);
    const login= data?.[0]?.login
    const bio= data?.[0]?.bio
    const username= data?.[0]?.name
    const git= login? `https://github-readme-stats.vercel.app/api?username=${login}&theme=tokyonight&hide_border=false&include_all_commits=true&count_private=false`:null;
    if (bio === null) {
        data[0].bio = "This user has no bio"; 
      }
      if (username === null) {
        data[0].name = "User doesn't exsist"; 
        data[0].bio = " No name found. Maybe user deleted their account."; 
        data[0].avatar_url = profilePic;
    }
  return (
    <div className='w-full h-full bg-slate-400 flex gap-5 flex-w mt-2'>
        <div className='left w-[40%] h-full bg-slate-600 flex flex-col items-center border-r-2 border-gray-950'>
           <Searchbar/>
            <div className='img w-[150px] h-[150px] bg-slate-200 mt-[20px] rounded-3xl overflow-hidden'>
                <img className='w-full h-full ' src={data?.[0]?.avatar_url || profilePic} alt="" />
            </div>
        </div>
        <div className='left py-5 w-[60%] h-full bg-slate-400 border-b-2 border-t-2 border-gray-950 flex flex-col justify-between'>
            <div>
            <h1 className='text-[1.5rem] font-[600] tracking-[.1rem] '>{data?.[0]?.name || "User Name"}</h1>
            <h3 className='text-[1.1rem] pt-5 w-3/4'>{data?.[0]?.bio || "Enter your github user name. And explore my little application which is easy to create for begginer."}</h3>
            </div>
            {git && (<div className='stats w-full h-[140px]'>
             <img className='w-full h-full ' src={git} alt="" />  
            </div>)}
        </div>
    </div>
  )
}

export default Home

