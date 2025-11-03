
import React, { useState,useEffect } from 'react'
import axios from 'axios'
function NewApiCall() {
    const [post,setPost]=useState([])
    useEffect(()=>
    {//get api url 
        axios.get("https://newsapi.org/v2/everything?q=tesla&from=2024-07-01&sortBy=publishedAt&apiKey=8b414dc7b45949b3b0d32be90259ed65")
        .then((response)=>
        {
            console.log(response)
            setPost(response.data.articles )//array of 100 objects in console-data show
        })
        //data show on browser
    })
  return (
<>
{
    post.map((e)=>
    {
        return(
            <>
            <p>{e.author}</p>
           
           
            <img src={e.urlToImage} height={200} width={500}></img>
            <hr></hr>
            </>
        )
    })
}
   </>
  )
}

export default NewApiCall