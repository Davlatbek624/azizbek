import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="text-center">
                <h1 className="text-9xl font-extrabold text-green-600 mb-4">404</h1>
                <p className="text-2xl md:text-3xl text-green-800 mb-4">Page Not Found</p>
                <p className="text-green-950 mb-8">Sorry, the page you are looking for could not be found.</p>

                {/* Button to navigate home */}
                <Link
                    to="/"
                    className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition duration-300"
                >
                    Go Back Home
                </Link>
            </div>
        </div>
    )
}
