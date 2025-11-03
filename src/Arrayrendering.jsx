import React from 'react'

export default function Arrayrendering() {
    var arr=['c','cpp','java','testing','python','MERN']
      var ans=arr.filter((e)=>{
                    return e.length>3
                })
        return(
            <>
            <h1>{ans}</h1>
            </>
        )

    }
//   return (
//    <>
//    {
//    arr.map((e)=>  
//    {
//     if(e.length>=3)
//     {
//     return (
//         <p>{e}</p>
//     )
// }
//    })
// }
//    </>
//   )
// }
//1.To display product information-'laptop','mobile'
//2.To display course whose length is greater than 3

