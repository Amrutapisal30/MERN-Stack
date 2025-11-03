import React from 'react'
import {useParams} from "react-router-dom"

function UserDetails() {
    const {id}=useParams();

    const userInfo=[
        {
           userId:"123",
           userName:"John",
           role:"Admin",
           city:"Pune"
        },
        {
            userId:"456",
            userName:"Blake",
            role:"Account",
            city:"Mumbai"
        },
        {
            userId:"987",
            userName:"Martin",
            role:"Developer",
            city:"Delhi"
        },
        {
            userId:"124",
            userName:"Amruta",
            role:"Hr",
            city:"Pune"
         },
    ]
  return (

    <>
    <br></br>
    <h3>User Info-</h3>
    {
        userInfo.map((e)=>
        {
            if(e.userId===id)
            {
                return(<div>
                    <p>{e.userId}</p>
                    <p>{e.userName}</p>
                    <p>{e.role}</p>
                    <p>{e.city}</p>
                </div>)
            }
           else  if(e.userName===id)
                {
                    return(<div>
                        <p>{e.userId}</p>
                        <p>{e.userName}</p>
                        <p>{e.role}</p>
                        <p>{e.city}</p>
                    </div>)
                }
               else  if(e.role===id)
                    {
                        return(<div>
                            <p>{e.userId}</p>
                            <p>{e.userName}</p>
                            <p>{e.role}</p>
                            <p>{e.city}</p>
                        </div>)
                    }
                   else  if(e.city===id)
                        {
                            return(<div>
                                <p>{e.userId}</p>
                                <p>{e.userName}</p>
                                <p>{e.role}</p>
                                <p>{e.city}</p>
                            </div>)
                        }
        })
    }
    </>
  )
}

export default UserDetails
