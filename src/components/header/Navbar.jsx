import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
    return (
        <nav className='py-6 shadow'>
            <div className="container max-w-300 mx-auto">
                <div className="flex gap-5">
                    <NavLink to="/" className={({ isActive }) => `${isActive ? "text-red-600" : ""} text-green-600 text-[18px]`}>Home</NavLink>
                    <NavLink to="/about" className={({ isActive }) => `${isActive ? "text-red-600" : ""} text-green-600 text-[18px]`}>About</NavLink>
                    <NavLink to="/contact" className={({ isActive }) => `${isActive ? "text-red-600" : ""} text-green-600 text-[18px]`}>Contact</NavLink>
                    <NavLink to="/faq" className={({ isActive }) => `${isActive ? "text-red-600" : ""} text-green-600 text-[18px]`}>FAQ</NavLink>
                </div>
            </div>
        </nav>
    )
}
