"use client";

export const NavBar = () => {
  return (
    <div className="w-full m-auto flex justify-between items-center">
      <div className="w-[90%] flex items-center justify-between m-auto my-[40px] py-[12px] px-[30px] bg-white rounded-full">
        <div className="hidden md:block lg:hidden">
          <img src="/align.svg" className="w-[40px] h-[40px]"></img>
        </div>

        <div className="">
          <img src="/logo.svg"></img>
        </div>

        <div className="hidden lg:flex space-x-4">
          <p>НҮҮР ХУУДАС</p>
          <p>БАГЦ</p>
          <p>AI ТУСЛАХ</p>
          <p>АГЕНТ</p>
        </div>

        <div className="flex justify-between items-center py-[8px] px-[8px] rounded-full  bg-[#60c0f7]">
          <p className="hidden lg:block rounded-full bg-white px-[6px] py-[8px]">
            ХЭРЭГЛЭГЧ
          </p>
          <p className="rounded-full px-[6px] py-[8px] ">БАЙГУУЛЛАГА</p>
        </div>
      </div>
    </div>
  );
};
