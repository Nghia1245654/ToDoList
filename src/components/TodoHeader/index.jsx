import React from "react";

const TodoHeader = () => {
  return (
    <div
      className="bg-cyan-300 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rounded-none p-6 mb-6"
      bis_skin_checked="1"
    >
      <div className="text-center" bis_skin_checked="1">
        <h2 className="text-2xl font-black text-black mb-4">MISSION PROGRESS</h2>
        <div className="text-3xl font-black text-black mb-4" bis_skin_checked="1">
          <span>You've completed 2/3 tasks</span>
        </div>
        <div
          class="bg-white border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-none h-8 overflow-hidden"
          bis_skin_checked="1"
        >
          <div
            className="bg-green-400 h-full border-r-3 border-black transition-all duration-500 flex items-center justify-center w-[60%]"
           
            bis_skin_checked="1"
          >
            <span className="text-black font-black text-sm">66%</span>
          </div>
        </div>
        <p className="text-lg font-bold text-black mt-4">1 mission remaining</p>
      </div>
    </div>
  );
};

export default TodoHeader;
