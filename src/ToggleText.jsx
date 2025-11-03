import React, { useState } from "react";

function ToggleText() {
  const [isHello, setIsHello] = useState(true);

  const handleClick = () => {
    setIsHello(!isHello); // toggle the boolean value
  };

  return (
    <div>
      <h2>{isHello ? "Hello World" : "Good Morning"}</h2>
      <button onClick={handleClick}>Change Text</button>
    </div>
  );
}

export default ToggleText;