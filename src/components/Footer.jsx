import React from "react";
import { FooterData, Subscribe } from "./FooterData";
import { Footer1, FooterImag } from "./GetstartedData";

export default function Footer() {
  return (
    <div>
      <div className="flex justify-between mt-40 text-white p-16  ">
        {FooterData.map((footer) => {
          return (
            <div className="mt-10">
              <h1 className="font-bold  mb-3">{footer.h1}</h1>
              <p className="mb-1">{footer.p1}</p>
              <p className="mb-1">{footer.p2}</p>
              <p className="mb-1">{footer.p3}</p>
              <p className="mb-1">{footer.p4}</p>
              <p className="mb-1">{footer.p5}</p>
            </div>
          );
        })}
        <div className="w-[350px] bg-black rounded-[10px] p-10">
          {Subscribe.map((subscribe) => {
            return (
              <div>
                <p className="text-[20px] font-semibold mb-3">
                  {subscribe.h10}
                </p>
                <div className="flex">
                  <input
                    className="py-3 flex-grow focus:outline-none px-10 text-black rounded-[5px] mb-5 mt-1"
                    type="Email"
                    placeholder="Email address"
                  />
                  <button className="bg-sky-700 px-10 h-12 mt-1 -ml-16 hover:bg-sky-950"></button>
                </div>
                <p className="text-[14px] text-gray-400">{subscribe.p0}</p>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex justify-between  border-t  border-gray-500  p-10">
        {Footer1.map((footer1) => {
          return (
            <div className="">
              <img src={footer1.imgage} alt="" />
              <p className="text-[14px] text-gray-400 ">{footer1.p}</p>
              <ul className="flex gap-16 text-white">
                <li className=" hover:text-sky-600 cursor-pointer">{footer1.p1}</li>
                <li className=" hover:text-sky-600 cursor-pointer">{footer1.p2}</li>
                <li className=" hover:text-sky-600 cursor-pointer">{footer1.p3}</li>
              </ul>
            </div>
          );
        })}

        <div className="flex gap-5">
          {FooterImag.map((footerImge) => {
            return (
              <div>
                <img className="hover:bg-gray-700 cursor-pointer rounded-[50px]" src={footerImge.imagee} alt="" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
