"use client";
import React, { useState } from "react";

import Image from "next/image";

export default function Index() {
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      question: "Internet Things",
      answer: "Contrary to popular belief, Lorem Ipsum is not simply random text.",
    },
    {
      question: "Artificial Intelligence",
      answer: "Since 2007 we have been a visionary and a reliable software design engineering partner.",
    },
    {
      question: "Cloud Computing",
      answer: "It has roots in a piece of classical Latin literature.",
    },
  ];

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <section>
      <div className="container mx-auto px-4">
        <div className="flex w-full lg:h-full">
          <div className="flex-1 lg:pr-32 py-20 lg:py-16">
            <div className="max-w-2xl px-4 mx-auto lg:ml-0">
              <h3 className="mb-8 text-4xl font-bold font-heading">Faqs</h3>
              <div className="leading-loose text-lg mt-6">
                {faqs.map((faq, index) => (
                  <div key={index}>
                    <button
                      className={`w-full font-bold border-b border-gray-200 py-3 flex justify-between items-center mt-4 ${activeFaq === index ? "text-blue-500" : ""
                        }`}
                      onClick={() => toggleFaq(index)}
                    >
                      <div>{faq.question}</div>
                      {activeFaq !== index ? (
                        <svg
                          className="fill-current"
                          viewBox="0 0 24 24"
                          width="24"
                          height="24"
                        >
                          <path
                            className="heroicon-ui"
                            d="M12 22a10 10 0 110-20 10 10 0 010 20zm0-2a8 8 0 100-16 8 8 0 000 16zm1-9h2a1 1 0 010 2h-2v2a1 1 0 01-2 0v-2H9a1 1 0 010-2h2V9a1 1 0 012 0v2z"
                          ></path>
                        </svg>
                      ) : (
                        <svg
                          className="fill-current"
                          viewBox="0 0 24 24"
                          width="24"
                          height="24"
                        >
                          <path
                            className="heroicon-ui"
                            d="M12 22a10 10 0 110-20 10 10 0 010 20zm0-2a8 8 0 100-16 8 8 0 000 16zm4-8a1 1 0 01-1 1H9a1 1 0 010-2h6a1 1 0 011 1z"
                          ></path>
                        </svg>
                      )}
                    </button>
                    {activeFaq === index && (
                      <div className="text-gray-700 text-sm mt-2">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="hidden lg:block lg:relative lg:w-1/3 bg-blue-500">
            <div className="absolute left-0 md:-mr-32 mt-24 flex items-center">
              {/* Illustration */}
              <Image
                className="jump lg:max-w-lg"
                src="/img/home/illustrations/faqs.svg"
                alt="Faqs"
                width={500}
                height={500}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}