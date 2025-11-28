"use client"
import Items from "../Items"

import { useState, useEffect } from "react"

import "./style.css"

import Image from "next/image"

export default function Index() {

  const [scroll, setScroll] = useState(true);

  function handleScroll() {
    const scrollPosition = window.scrollY;
    if (scrollPosition > 40) {
      setScroll(false);
    } else {
      setScroll(true);
    }
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
  }, []);


  return (
    <>
      <header className={`sticky top-0 z-50 pt-5 transition-all ease-in-oout ${scroll ? '' : 'bg-white shadow-md dark:bg-[#1d3144]'}`}>
        <div className="container bg-transparent mx-auto px-4">
          <nav className="bg-transparent flex justify-between items-center py-3">
            <a className="text-3xl font-semibold leading-none" href="#">
              <Image className="h-10" src="/img/icon.svg" alt="Monst Logo" width={40} height={40} />
            </a>
            <ul className="hidden lg:flex lg:items-center lg:w-auto lg:space-x-12">
              <Items />
            </ul>
            <div className="hidden lg:flex gap-3">
              <a className="border border-blue-400 px-5 py-3 text-sm font-semibold rounded-xl text-blue-400 hover:-translate-y-0.5 hover:text-blue-600" href="#">Log In</a>
              <a className="border-transparent bg-sky-400 px-5 py-3 text-white rounded-xl hover:-translate-y-0.5 hover:bg-sky-500 dark:text-slate-900" href="#">Sign Up</a>
            </div>
            <div className="lg:hidden">
              <button
                className="navbar-burger flex items-center py-2 px-3 text-blue-500 hover:text-blue-700 rounded border border-blue-200 hover:border-blue-300"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <svg className="fill-current h-4 w-4" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <title>Mobile menu</title>
                  <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z"></path>
                </svg>
              </button>
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}
