import React from 'react'
// Icone import
import { IoLogoGithub } from "react-icons/io";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io5";
import { FaUserGraduate } from "react-icons/fa";

const Author = () => {
  return (
    <div className='p-5 relative'>
        <h2 className='text-[1.1rem]'>Hi, I’m Amir Alam. I love creating modern and engaging web applications. I’m especially passionate about animations and 3D web development, and I plan to dive deeper into Three.js in the future. <br/><br/>Currently, my main focus is on becoming a Full-Stack Developer. Along the way, I’ve also gained experience with animation libraries like GSAP and Framer Motion, and I really enjoy bringing websites to life with smooth interactions and creative motion design.<br/> <br/>I have completed my Bachelor of Computer Applications (BCA) with a CGPA of 6.89. By the time you’re reading this, I may have already completed my full-stack journey, started exploring advanced Three.js projects, or even be working professionally in the industry.</h2>
        <h3 className='mt-10 flex  gap-5 right-16  text-[2rem] text-gray-800 absolute '> 
        <a className='cursor-pointer active:scale-95 hover:scale-105' href="https://amiralam.is-a.dev/"><FaUserGraduate /></a>
        <a className='cursor-pointer active:scale-95 hover:scale-105' href="https://github.com/amiralamf4"><IoLogoGithub /></a>
        <a className='cursor-pointer active:scale-95 hover:scale-105' href="https://www.linkedin.com/in/amiralamf4/"><FaLinkedin /></a>
        <a className='cursor-pointer active:scale-95 hover:scale-105' href="https://instagram.com/salaar_sikandar_18/"><IoLogoInstagram /></a>
        
        </h3>
    </div>
  )
}

export default Author