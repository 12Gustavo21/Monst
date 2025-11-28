"use client";

import React, { useEffect, useRef } from "react";

// Components
import Faqs from "./components/home/faqs";
import HowWork from "./components/home/howWork";
import Contact from "./components/home/contact";
import KeyFeatures from "./components/home/keyFeatures";
import Team from "./components/home/team";

export default function MonstLandingPage() {
  const textRef = useRef(null);

  // Lógica do Typewriter (Portada do Svelte onMount)
  useEffect(() => {
    document.title = "Monst | Home";

    const textLoad = () => {
      const dataText = ["Web Agency", "Social Marketing"];
      let wordIndex = 0;
      let letterIndex = 0;
      let currentTimeout;

      const type = () => {
        if (letterIndex < dataText[wordIndex].length) {
          const textElement =
            textRef.current && textRef.current.querySelector(".wrap");
          if (textElement) {
            textElement.textContent += dataText[wordIndex].charAt(letterIndex);
          }
          letterIndex++;
          currentTimeout = setTimeout(type, 100);
        } else {
          currentTimeout = setTimeout(erase, 2000);
        }
      };

      const erase = () => {
        if (letterIndex > 0) {
          const textElement =
            textRef.current && textRef.current.querySelector(".wrap");
          if (textElement) {
            textElement.textContent = dataText[wordIndex].substring(
              0,
              letterIndex - 1
            );
          }
          letterIndex--;
          currentTimeout = setTimeout(erase, 100);
        } else {
          wordIndex++;
          if (wordIndex >= dataText.length) {
            wordIndex = 0;
          }
          currentTimeout = setTimeout(type, 100);
        }
      };

      type();

      // Cleanup para evitar vazamento de memória se o componente desmontar
      return () => clearTimeout(currentTimeout);
    };

    const cleanup = textLoad();
    return cleanup;
  }, []);

  return (
    <>
      {/* Background Semicircle Section */}
      <section className="semicircle absolute -top-24 h-[50vh] w-full bg-[#eff3f9] dark:bg-[#1d3144]" />

      {/* Hero Section */}
      <section className="relative -top-24 bg-cover bg-top bg-no-repeat pb-8 pt-24">
        {/* Illustrations Absolute Positioning */}
        <div className="absolute left-0 top-0 mt-32 hidden md:block">
          <img
            className="jump h-64 lg:h-80"
            src="/img/home/illustrations/at-the-park.svg"
            alt="A man with your dog at the park"
          />
        </div>
        <div className="absolute right-0 top-0 mt-32 hidden md:block">
          <img
            className="jump h-64 lg:h-80"
            src="/img/home/illustrations/delivered.svg"
            alt="A woman with a package"
          />
        </div>

        <div className="container mx-auto px-4 font-[Montserrat]">
          <div className="mb-12 mt-12">
            <div className="mx-auto mb-8 max-w-lg text-center">
              <span className="inline-block rounded-full bg-blue-200 px-3 py-2 text-xs font-semibold uppercase text-blue-500">
                New Event
              </span>
              <h2 className="my-5 flex flex-col gap-3 font-[Poppins] text-3xl font-bold md:text-4xl">
                <span>
                  Exclusive <span className="text-blue-600">Agency</span>
                </span>
                <span>for technology solution.</span>
              </h2>

              {/* Typewriter Effect */}
              <p
                className="type leading-[1.625rem] text-gray-400"
                ref={textRef}
              >
                We are <strong className="text-blue-500">Monst</strong>, a
                Creative Design{" "}
                <span className="typewrite inline">
                  <span className="wrap"></span>
                </span>
              </p>
            </div>

            {/* Form */}
            <div className="mx-auto max-w-2xl text-center">
              <div className="flex flex-wrap">
                <div className="mb-4 mr-4 flex flex-1 rounded bg-gray-50 px-4">
                  <svg
                    className="my-auto mr-4 h-6 w-6 text-slate-800"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
                  </svg>
                  <input
                    className="w-full border-none bg-gray-50 py-4 pl-0 text-xs font-semibold leading-none text-slate-900 placeholder-gray-400 outline-none focus:ring-0"
                    type="email"
                    placeholder="Type your e-mail"
                  />
                </div>
                <div className="mb-4 flex flex-1 rounded bg-gray-50 px-4 lg:mr-4">
                  <svg
                    className="my-auto mr-4 h-6 w-6 text-slate-800"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                  <input
                    className="w-full border-none bg-gray-50 py-4 pl-0 text-xs font-semibold leading-none text-slate-900 placeholder-gray-400 outline-none focus:ring-0"
                    type="password"
                    placeholder="Password"
                  />
                </div>
                <div className="w-full lg:w-auto">
                  <a
                    className="mb-2 block w-full rounded bg-blue-500 px-6 py-4 text-xs font-semibold leading-none text-white hover:bg-blue-700 lg:w-auto"
                    href="#"
                  >
                    Register
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Brands */}
          <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center py-1">
            <div className="w-1/2 px-8 md:w-1/3 lg:w-1/5">
              <img
                className="mx-auto"
                src="/img/home/brands/brand-1.png"
                alt="Brand 1"
              />
            </div>
            <div className="w-1/2 px-8 md:w-1/3 lg:w-1/5">
              <img
                className="mx-auto"
                src="/img/home/brands/brand-2.png"
                alt="Brand 2"
              />
            </div>
            <div className="w-1/2 px-8 md:w-1/3 lg:w-1/5">
              <img
                className="mx-auto"
                src="/img/home/brands/brand-3.png"
                alt="Brand 3"
              />
            </div>
            <div className="w-1/2 px-8 md:w-1/3 lg:w-1/5">
              <img
                className="mx-auto"
                src="/img/home/brands/brand-4.png"
                alt="Brand 4"
              />
            </div>
            <div className="hidden w-1/2 px-8 md:block md:w-1/3 lg:w-1/5">
              <img
                className="mx-auto"
                src="/img/home/brands/brand-5.png"
                alt="Brand 5"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How we work */}
      <HowWork />

      {/* Key Features */}
      <KeyFeatures />

      {/* FAQs */}
      <Faqs />

      {/* Contact Us */}
      <Contact />

      {/* Team Section */}
      <Team />
    </>
  );
}
