import React from 'react'
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';
export default function Footer() {
  return (
    <footer className="bg-green-950 text-white ">
      <div className="mx-auto max-w-300 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between lg:flex-row">
          <p className="text-center text-sm text-gray-400 lg:text-left">
            &copy; {new Date().getFullYear()} Your Company Name. All rights reserved.
          </p>
          
          <div className="mt-4 flex space-x-6 lg:mt-0">
            <a href="#" className="text-gray-400 hover:text-white">
              <FaFacebook className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <FaTwitter className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <FaInstagram className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
