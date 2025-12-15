"use client"
import React from 'react'
import Link from 'next/link'
import { usePathname } from "next/navigation";

const Navbar = () => {
    const pathname = usePathname()
    const showNavbar = ["/", "/generate"].includes(pathname)
    return (<>
        {showNavbar && <nav className="flex justify-between items-center rounded-4xl px-10 py-4 h-22 bg-white shadow-md sticky top-10 left-[5vw] w-[90vw] z-50">

            <div className="text-2xl font-bold text-green-600 cursor-pointer hover:scale-105 transition-transform">
                Linktree
            </div>

            <div className="hidden md:flex space-x-8 text-gray-700 font-medium">
                <a href="#" className="hover:text-green-600 transition-colors">Products</a>
                <a href="#" className="hover:text-green-600 transition-colors">Templates</a>
                <a href="#" className="hover:text-green-600 transition-colors">Marketplace</a>
                <a href="#" className="hover:text-green-600 transition-colors">Learn</a>
                <a href="#" className="hover:text-green-600 transition-colors">Pricing</a>
            </div>

            <div className="flex items-center space-x-4">
                <button className="text-gray-700 font-medium hover:text-green-600 transition-colors">
                    Login
                </button>
                <button className="bg-green-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-green-700 transition-colors">
                    Sign In
                </button>
            </div>
        </nav>}
    </>
    );
};

export default Navbar;
