"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-cards";

export default function CardsGallery() {
  return (
    <div className="w-full flex justify-center py-20">
      <Swiper
        effect={"cards"}
        grabCursor={true}
        modules={[EffectCards]}
        className="w-[300px] h-[400px] md:w-[350px] md:h-[450px] "
      >
        <SwiperSlide>
          <div className="h-full bg-[#005ef5] flex flex-col justify-between items-center text-white rounded-xl p-6">
            <div className="text-4xl font-bold ">
              Website Development
            </div>
            <div className="text-lg ">
              ROBUST,HIGH-PERFORMANCE WEBSITES BUILT USING MODERN TECHNOLOGIES LIKE REACT.JS,NEXT.JS,AND THE MERN STACK.
            </div>
          </div>
        </SwiperSlide>
        
        <SwiperSlide>
          <div className="h-full bg-[#005ef5] flex flex-col justify-between items-center text-white rounded-xl p-6">
            <div className="text-4xl font-bold ">
              Responsive Design
            </div>
            <div className="text-lg ">
              MOBILE-FIRST,CROSS-DEVICE COMPATIBLE LAYOUTS THAT ENSURE SEAMLESS PERFORMANCE ON ANY SCREEN SIZE.
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="h-full bg-[#005ef5] flex flex-col justify-between items-center text-white rounded-xl p-6">
            <div className="text-4xl font-bold ">
              Cross-Platform Development
            </div>
            <div className="text-lg ">
              UNIFIED CODEBASES THAT WORK FLAWLESSLY ACROSS WEB AND MOBILE PLATFORMS USING REACT NATIVE AND NEXT.JS.
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="h-full bg-[#005ef5] flex flex-col justify-between items-center text-white rounded-xl p-6">
            <div className="text-4xl font-bold ">
              React Native UI Design
            </div>
            <div className="text-lg ">
              INTUITIVE AND ENGAGING MOBILE APP INTERFACES DESIGNED FOR IOS AND ANDROID USING REACT NATIVE.
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="h-full bg-[#005ef5] flex flex-col justify-between items-center text-white rounded-xl p-6">
            <div className="text-4xl font-bold ">
              Website Maintenance & Bug Fixes
            </div>
            <div className="text-lg ">
              ONGOING SUPPORT TO KEEP YOUR WEBSITE SECURE,UPDATED,AND FREE OF PERFORMANCE BOTTLENECKS AND BUGS.
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="h-full bg-[#005ef5] flex flex-col justify-between items-center text-white rounded-xl p-6">
            <div className="text-4xl font-bold ">
              Framer Website Design
            </div>
            <div className="text-lg ">
              VISUALLY RICH,ANIMATED WEBSITES CRAFTED IN FRAMER FOR SEAMLESS STORYTELLING AND SMOOTH INTERACTIONS.
            </div>
          </div>
        </SwiperSlide>

      </Swiper>
    </div>
  );
}