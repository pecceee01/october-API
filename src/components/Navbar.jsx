import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { IoLogoWhatsapp } from "react-icons/io";

export default function Navbar() {
    return (
        <div className="bg-white flex items-center justify-around" >
            <Image src="/loctech.avif" alt="Decription" width={200} height={50} />

            <div className="flex gap-10 items-center">
                <Link className="text-gray-700" href='/about'>About us</Link>
                <Link className="text-gray-700" href='/register'>Courses</Link>
                <Link className="text-gray-700" href='/contact'>Contact Us</Link>
                <Link className="text-gray-700" href=''>Blog</Link>
                <IoLogoWhatsapp />
                <button className="bg-transparent border-1 border-red-700 text-red-600 px-5 py-2 rounded-sm">Login</button>
                <button className="bg-red-700 text-white px-5 py-2 rounded-sm">Login</button>

            </div>
        </div>
    )
}
