"use client";

import { NavBar } from "@/components/NavBar";

export default function Home() {
  return (
    <div className="w-full h-full bg-[#6ec0f0]">
      <NavBar></NavBar>
      <div className="w-full m-auto flex justify-center items-center py-[50px] text-white">
        <div className=" m-auto flex flex-col gap-[30px]">
          <div className="m-auto flex flex-col font-medium text-2xl">
            <p className="m-auto">ЦАГ ЗАХИАЛГЫГ ХЭЗЭЭ Ч, ХААНААС Ч, ХАМГИЙН</p>
            <p className="m-auto">ХЯЛБАРААР..</p>
          </div>
          <p className="m-auto">
            Та өөрт хамгийн тохиромжтой өдөр, цагийг сонгон, хүссэн үйлчилгээгээ
            урьдчилан захиалаарай!
          </p>
        </div>
      </div>

      <img src="/home-mockup 1.svg" className="w-[50%] h-[50%] m-auto"></img>
    </div>
  );
}
