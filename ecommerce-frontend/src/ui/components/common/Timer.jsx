import React from 'react'
import { useEffect, useState } from 'react'
const Timer = ({duration}) => {

    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        mins: 0,
        secs: 0,
      });
    
      const deadline = new Date("Feburary 05, 2026").getTime();
    
      const updateTime = () => {
        const now = Date.now();
        const timeDiff = deadline - now;
    
        if (timeDiff > 0) {
          setTimeLeft({
            days: Math.floor(timeDiff / (1000 * 60 * 60 * 24)),
            hours: Math.floor((timeDiff / (1000 * 60 * 60)) % 24),
            mins: Math.floor((timeDiff / (1000 * 60)) % 60),
            secs: Math.floor((timeDiff / 1000) % 60),
          });
        } else {
          setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 }); 
        }
      };
    
      useEffect(() => {
        updateTime(); 
        const interval = setInterval(updateTime, 1000);
    
        return () => clearInterval(interval); 
      }, []);
  return (
   <>
   <div className="flex items-center gap-2">
  <div className=" hidden sm:block text-center">
    <h2 className="font-semibold text-[16px] bg-[#606060] text-white rounded px-3 py-2">
      {timeLeft.days < 10 ? "0" + timeLeft.days : timeLeft.days}
    <p className="text-[0.7rem] font-light text-white">Days</p>
    </h2>
  </div>


  <div className="text-center">
    <h2 className="font-semibold text-[16px] bg-[#606060] text-white rounded px-3 py-2">
      {timeLeft.hours < 10 ? "0" + timeLeft.hours : timeLeft.hours}
    <p className="text-[0.7rem] font-light text-white">Hour</p>
    </h2>
  </div>


  <div className="text-center">
    <h2 className="font-semibold text-[16px] bg-[#606060] text-white rounded px-3 py-2">
      {timeLeft.mins < 10 ? "0" + timeLeft.mins : timeLeft.mins}
    <p className="text-[0.7rem] font-light text-white">Min</p>
    </h2>
  </div>


  <div className="text-center">
    <h2 className="font-semibold text-[16px] bg-[#606060] text-white rounded px-3 py-2">
      {timeLeft.secs < 10 ? "0" + timeLeft.secs : timeLeft.secs}
    <p className="text-[0.7rem] font-light text-white">Sec</p>
    </h2>
  </div>
</div>

   </>

  )
}

export default Timer