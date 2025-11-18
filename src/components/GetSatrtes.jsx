import React from "react";
import {
  Course,
  Post,
  Crad,
  Costomar,
  Taslaa,
  Emage,
  Caring,
  Cards,
  CardData,
} from "./GetstartedData";
import "./nav.css";

export default function GetStarted() {
  return (
    <div className="px-4 md:px-10 nav">
      {/* Courses Section */}
      <div>
        {Course.map((cours, index) => (
          <div key={index} className="text-white mt-20 md:mt-28">
            <h1 className="text-center text-2xl md:text-4xl font-semibold">
              {cours.h1}
            </h1>
            <div className="flex justify-center text-center">
              <p className="w-full max-w-3xl mt-2 mb-10 text-sm md:text-base text-gray-200">
                {cours.p}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Posts Section */}
      <div className="flex justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {Post.map((post, index) => (
            <div
              key={index}
              className="text-white flex flex-col md:flex-row items-start md:items-center py-5 px-5 w-full max-w-xl shadow rounded-2xl shadow-slate-200 bg-gray-800"
            >
              <div className="w-full md:w-1/3">
                <img className="w-full rounded-xl" src={post.image} alt="" />
              </div>
              <div className="text-start md:w-2/3 mt-4 md:mt-0 md:ml-5">
                <h1 className="font-bold mb-1 text-lg md:text-xl">{post.h1}</h1>
                <p className="text-sm md:text-base">{post.p}</p>
                <p className="mt-2 font-bold text-blue-400 hover:text-sky-600 cursor-pointer text-sm md:text-base">
                  {post.Learn_more}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Customers Section */}
      <div>
        {Costomar.map((customer, index) => (
          <div key={index} className="text-white mt-20  md:mt-48">
            <h1 className="text-center text-3xl md:text-4xl font-semibold">
              {customer.h1}
            </h1>
            <div className="flex justify-center mt-3 ">
              <p className="text-center w-full max-w-3xl mb-5 text-gray-300 text-sm md:text-base">
                {customer.p}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Cards Section */}
      <div className="flex flex-wrap justify-center relative  gap-6 md:gap-10 mt-10 border-b border-gray-700 pb-10">
        {Crad.map((card, index) => (
          <div
            key={index}
            className="relative w-full sm:w-80 md:w-84 text-white"
          >
            <img
              className="w-full h-52 object-cover md:absolute rounded-2xl"
              src={card.image}
              alt=""
            />
            <div className="bg-black bg-opacity-100 h-72 md:mt-40 sm:mb-40 relative  mb-10  rounded-2xl p-8  flex flex-col justify-end">
              <h1 className="font-bold mb-1 text-lg md:text-xl">{card.h1}</h1>
              <p className="text-sm md:text-base">{card.p}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Taslaa Section */}
      <div>
        {Taslaa.map((tasla) => {
          return (
            <div className="flex justify-center p-16 gap-20 text-white ">
              <div>
                <img className="  h-[43vh]" src={tasla.imag} alt="" />
              </div>
              <div>
                <p className="w-[45rem] text-[14px] mt-1 text-gray-400">
                  {tasla.p}
                </p>
                <p className="mt-2 font-medium text-[18px]">{tasla.h1}</p>
                <p className="text-gray-400">{tasla.p2}</p>
                <div className="flex justify-center gap-8 mr-36 mt-4">
                  {Emage.map((emage) => {
                    return (
                      <div className="">
                        <img className="" src={emage.image} alt="" />
                        <p className="hover:text-sky-500 cursor-pointer ">
                          {emage.p3}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Caring Section */}
      <div>
        {Caring.map((caring) => {
          return (
            <div className="mt-24">
              <div className="text-white">
                <h1 className="flex justify-center text-[29px] font-semibold">
                  {caring.h1}
                </h1>
                <div className="flex justify-center">
                  <p className=" text-center text-[14px] w-[40rem] mt-1 mb-5 text-gray-400">
                    {caring.p}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Cards Section */}
      <div className="flex justify-center   mt-5 gap-20  ">
        {Cards.map((card) => {
          return (
            <div className=" ">
              <img className="w-[300px]  rounded-[5px]" src={card.img} alt="" />
            </div>
          );
        })}
      </div>
      {/* CardsData Section */}
      <div className="flex justify-center gap-28 ">
        {CardData.map((data) => {
          return (
            <div className="w-[270px] rounded-[5px] font-semibold text-center -mt-20 mb-10 bg-white p-5 ">
              <p>{data.p}</p>
              <p className="mt-1 hover:text-sky-700 cursor-pointer">{data.p2}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
