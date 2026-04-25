import React, { ReactNode } from "react";

function Title({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-start items-center gap-4">
      <div className="bg-[#f4fa94] h-3 w-3 rounded-[50%]"></div>
      <h2 className="text-white text-4xl font-semibold">{children}</h2>
    </div>
  );
}

export default Title;
