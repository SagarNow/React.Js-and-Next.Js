import React from 'react'
import Link from "next/link";
const Header = () => {
return (
<header className="bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] shadow-lg border-b-2 border-black drop-shadow-2xl">
  <div className=" px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-white tracking-wide">
        SagarSingh
        </h1>

            <nav className="flex space-x-6">
            <Link href='/'>Home</Link>
            <Link href='/about'>About</Link>
            <Link href='/contact'>Contact</Link>

                          </nav>

                      {/* Button */}
                      <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl shadow-md transition">
                      Login
                      </button>
  </div>
</header>
)
}

export default Header