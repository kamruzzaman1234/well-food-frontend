"use client";

import Link from "next/link";
import { Roboto } from "next/font/google";
import { useState } from "react";
import { Menu, X, ShoppingCart, Heart, User } from "lucide-react";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"]
});

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#FFFAE5]/90 backdrop-blur-lg shadow-md py-3">
      <div className="max-w-7xl mx-auto px-5 flex justify-between items-center">

       
        <Link href={"/"} className="flex items-center gap-2">
          <img
            src="https://i.ibb.co.com/vxJ9vP2d/360-F-829908823-k-Ys-RKd-Qc-Ia-YEAh-HRAZTIXu-SKvu-VPif8w-removebg-preview.png"
            className="w-16 h-14 object-contain"
            alt="Brand Logo"
          />
          <span className={`${roboto.className} text-xl uppercase text-[#D62828] font-bold tracking-wide`}>
            WELL FOOD
          </span>
        </Link>

        
        <ul className="hidden md:flex gap-6 items-center">
          {["Items", "Shop", "About", "Contact"].map((item, idx) => (
            <li key={idx}>
              <Link
                href="/"
                className={`${roboto.className} text-sm font-medium uppercase 
                text-white bg-[#2D6A4F] px-5 py-2 rounded-full shadow
                hover:bg-[#1B4332] transition`}
              >
                {item}
              </Link>
            </li>
          ))}

          
          <div className="flex items-center gap-4">
            <Link href="/wishlist" className="text-[#2D6A4F] hover:text-[#1B4332] transition">
              <Heart size={22} />
            </Link>

            <Link href="/cart" className="text-[#2D6A4F] hover:text-[#1B4332] transition">
              <ShoppingCart size={22} />
            </Link>

            <Link href="/profile" className="text-[#D62828] hover:text-[#9D1F1F] transition">
              <User size={22} />
            </Link>

            
            <Link
              href="/login"
              className={`${roboto.className} bg-[#D62828] text-white px-4 py-2 rounded-full shadow-md hover:bg-[#9D1F1F] transition text-sm font-medium`}
            >
              Login
            </Link>
          </div>
        </ul>

        
        <button
          className="md:hidden text-[#D62828]"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

     
      {open && (
        <div className="md:hidden bg-[#FFFAE5] shadow-lg w-full px-6 py-4 space-y-3">
          {["Items", "Shop", "About", "Contact"].map((item, idx) => (
            <Link
              key={idx}
              href="/"
              className={`${roboto.className} block text-center py-2 rounded-full
              text-white bg-[#2D6A4F] hover:bg-[#1B4332] transition`}
            >
              {item}
            </Link>
          ))}

         
          <div className="flex flex-col gap-3 items-center">
            <div className="flex justify-center gap-6 py-2">
              <Link href="/wishlist" className="text-[#2D6A4F] hover:text-[#1B4332] transition">
                <Heart size={24} />
              </Link>

              <Link href="/cart" className="text-[#2D6A4F] hover:text-[#1B4332] transition">
                <ShoppingCart size={24} />
              </Link>

              <Link href="/profile" className="text-[#D62828] hover:text-[#9D1F1F] transition">
                <User size={24} />
              </Link>
            </div>

            <Link
              href="/login"
              className={`${roboto.className} block w-full text-center bg-[#D62828] text-white py-2 rounded-full shadow-md hover:bg-[#9D1F1F] transition`}
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
