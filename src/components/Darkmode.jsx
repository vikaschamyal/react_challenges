import React, {useState} from "react";

import { MdDarkMode } from "react-icons/md";
import { FaRegSun } from "react-icons/fa";

const Darkmode = () => {
  const [toggle, settoggle] = useState(false);

  return (
    <div className={toggle ? "bg-black text-white shadow-xl/20 p-3 rounded-md m-2" : "bg-white text-black shadow-xl/20 p-3 rounded-md m-2"}>
        <h1>Toggle </h1>
      <button onClick={() => settoggle(!toggle)}>
        {toggle == false  ? <MdDarkMode /> : <FaRegSun />}
      </button>
    </div>
  );
};

export default Darkmode;
