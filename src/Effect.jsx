import React, { useEffect, useState } from "react";

function Effect() {
  const [add, setAdd] = useState(0);
  const [sub, setSub] = useState(50);
  const [mulVal, setMulVal] = useState(0); // store multiplication result

  // Re-run only when `add` changes
  useEffect(() => {
    console.log("******* useEffect called *******");
    setMulVal(add * 10);
  }, [add]);

  return (
    <>
      <h2>UseEffectExample</h2>
      <h2>{mulVal}</h2>
      <h3>{add}</h3>
      <button onClick={() => setAdd(add + 1)}>Addition</button>
      <h3>{sub}</h3>
      <button onClick={() => setSub(sub - 1)}>Subtraction</button>
    </>
  );
}

export default Effect;
// axios
//       .get(
//         `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
//           city
//         )}`
//       )