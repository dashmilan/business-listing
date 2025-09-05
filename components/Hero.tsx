import category from "@/data/category";
import Image from "next/image";
import React from "react";

function Hero() {
  return (
    <div className="text-center">
      <div>
        <Image
          src="/bg.jpg"
          alt="hero image"
          width={1024}
          height={200}
          className="w-full absolute z-[-10] "
        />
        <div >
          <h2 className=" text-[40px] text-red-800 tracking-widest font-semibold ">DISCOVER</h2>
          <h2 className="text-[20px]">Your Amazing City</h2>
          
        </div>
        <div>
          <input type="text" placeholder="Search Anything"
          className="bg-white p-3 focus:border-0 mt-2 text-center rounded-full placeholder:text-gray-400 shadow-sm w-[36%]"
          />
        </div>
        <button className="shadow-md cursor-pointer hover:scale-105">
            search
          </button>
      </div>
      <div className="mt-5 flex flex-col justify-center items-center">
        <h2>or Browse the category</h2>

      <div className="grid grid-cols-3 md:grid-cols-7 w-[50%] justify-center  gap-5 mt-3">
        {category.map((item,index)=>(
          <div key={index} className="border-[1px] w-[50px] p-4 bg-[#efefed] rounded-full
          hover:border-red-600 hover:scale-110 cursor-pointer transition-all">
            <Image src={item.icon} alt="item icon" width={30} height={30}/>
          </div>
        ))}
      </div>
      </div>
      

    </div>
  );
}

export default Hero;
