import { Link, useNavigate } from "react-router-dom";
import BaseButton from "../BaseButton";
import { ShoppingCart } from 'lucide-react';
import {Search } from 'lucide-react';

export default function Header() {
    const navigate = useNavigate()
    
    return (
        <header className="px-8 py-4 flex items-center shadow-md gap-4  transition bg-[#EBF4DD] rounded-xl mb-4 mt-2 flex justify-center items-center">
            <Link className="hover:text-lg transition-all duration-300" to="/">
                Home
            </Link>

            <Link className="hover:text-lg transition-all duration-300" to="/about-us">
                About
            </Link>
            <Link className="hover:text-lg transition-all duration-300" to="/about-us">
                ContactUs
            </Link>
              <Link className="hover:text-lg transition-all duration-300 ml-2" to="/ShoppingCart">
                <ShoppingCart/>
            </Link>
            
        </header>
    )
}