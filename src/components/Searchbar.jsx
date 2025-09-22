import React, { useContext, useState } from 'react'
import { Api_Context } from '../context/APIContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const Searchbar = () => {

    const { data, setData } = useContext(Api_Context) // Context
    const [username, setUsername] = useState("")

     

    const formHandler = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.get(`https://api.github.com/users/${username}`)
            const userData = res.data
            // console.log(userData);
            
            setData([
                {   login: userData.login,
                    name: userData.name,
                    avatar_url: userData.avatar_url,
                    bio: userData.bio,
                    location: userData.location,
                    followers: userData.followers,
                    following: userData.following,
                }
            ])
            console.log(data);

        } catch (error) {
            console.log(error);

        }
        setUsername("")

    }

    const handleChange = (e) => {
        setUsername(e.target.value)
    }




    return (
        <form onSubmit={(e) => formHandler(e)} className='w-full text-center mt-5'>
            <input value={username} onChange={(e) => handleChange(e)} className='w-3/4 py-2 px-3 text-[1.2rem] font-[400] tracking-wider rounded-xl text-center bg-transparent border-b-2 border-white text-white focus:outline-none'
                type="text" placeholder='Enter username' required/>
            <button className='bg-yellow-500 py-2 px-5 rounded-xl mt-5 ml-1'>Search</button>
        </form>
    )
}

export default Searchbar