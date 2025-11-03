import React, { useState } from "react";

function Toggleb() {
  // boolean state
  const [isDisabled, setIsDisabled] = useState(true);

  // toggle function
  const toggleButton = () => {
    setIsDisabled(!isDisabled);
  };

  return (
    <div>
      <button onClick={toggleButton}>
        {isDisabled ? "Disable" : "Enable"} Button
      </button>
      <br /><br />

      <button disabled={!isDisabled}>Click Me</button>
    </div>
  );
}

export default Toggleb;