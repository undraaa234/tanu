"use client";

import { Button } from "@mui/material";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="w-full h-full flex flex-col justify-center items-center gap-[300px] text-blue-500 bg-black ">
      <div className="flex flex-col justify-center items-center gap-[50px]">
        <p className="w-full flex justify-center pt-[50px] font-bold text-6xl">
          Tanu Construction
        </p>

        <div className="w-full flex justify-center gap-[24px]">
          <Button
            variant="outlined"
            className="px-[100px] py-[12px] rounded-2x"
            sx={{ width: "20%", px: "60px", py: "14px" }}
            onClick={() => {
              router.push("/login");
            }}
          >
            Нэвтрэх
          </Button>
          <Button
            variant="outlined"
            className="px-[100px] py-[12px] rounded-2x"
            sx={{ width: "20%", px: "60px", py: "14px" }}
            onClick={() => {
              router.push("/signup");
            }}
          >
            Бүртгүүлэх
          </Button>
        </div>
      </div>

      <div className="w-full flex flex-col gap-[15px]  px-[100px]">
        <p className="">Бидэнтэй холбогдох:</p>
        <div className="flex flex-col gap-[8px]">
          <a
            href="https://tanusoft.mn"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline text-blue-400"
          >
            tanusoft.mn
          </a>

          <p>80122288</p>
        </div>
      </div>
    </div>
  );
}
