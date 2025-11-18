import React from "react";
import { Data, Card, Learn } from "./HeroData";

export default function Hero() {
  return (
    <div className="px-4 md:px-10">
      {/* Hero Section */}
      <div className="py-10 md:py-20">
        {Data.map((data, index) => (
          <div
            key={index}
            className="flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-20 text-white"
          >
            {/* Text Section */}
            <div className="w-full md:w-1/2">
              <h1 className="text-3xl md:text-5xl font-bold mb-5 md:mb-8">
                {data.h1}
              </h1>
              <p className="text-sm md:text-base mb-6 md:mb-14">{data.p}</p>
              <button className="bg-sky-600 px-10 md:px-16 py-3 hover:bg-sky-950 hover:text-black font-medium rounded-2xl">
                Join Class
              </button>
            </div>

            {/* Image Section */}
            <div className="w-full md:w-1/2 flex justify-center md:justify-end">
              <img
                src={data.img}
                alt=""
                className="w-full max-w-sm md:max-w-md object-cover"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Learn Section */}
      <div className="mt-16 md:mt-28">
        {Learn.map((learn, index) => (
          <div key={index} className="mb-10 md:mb-16">
            <h1 className="text-white text-2xl md:text-4xl font-semibold text-center">
              {learn.h1}
            </h1>
            <div className="flex justify-center mt-3">
              <p className="text-gray-400 text-center w-full max-w-3xl text-sm md:text-lg">
                {learn.p}
              </p>
            </div>
          </div>
        ))}

        {/* Cards Section */}
        <div className="flex flex-col md:flex-row flex-wrap justify-center gap-6 md:gap-10 mt-10">
          {Card.map((card, index) => (
            <div key={index} className="w-full sm:w-[450px] flex flex-col md:flex-row bg-gray-50 text-black rounded-lg p-6 md:p-10 shadow-md">
              {/* Text */}
              <div className="flex-1">
                <h1 className="text-lg md:text-xl font-bold">{card.h1}</h1>
                <p className="mt-2 text-sm md:text-base">{card.p}</p>
                <p className="mt-5 font-bold hover:text-sky-500 cursor-pointer text-sm md:text-base">
                  {card.learn_more}
                </p>
              </div>

              {/* Image */}
              <div className="flex justify-center md:justify-end mt-4 md:mt-0 md:ml-5">
                <img src={card.image} alt="" className="w-24 md:w-32 object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
