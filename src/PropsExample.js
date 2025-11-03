import React from 'react'

function PropsExample(props) {
  return (
    <>
    {/* <h1>{props.name}</h1>
    <h1>{props.email}</h1>
    <h1>{props.age}</h1> */}

    {/* <h1>{props.info.name}</h1>
    <h1>{props.info.email}</h1>
    <h1>{props.info.age}</h1> */}
    <h1>{props.details.name}</h1>
    <h1>{props.details.email}</h1>
    <h1>{props.details.age}</h1>
    </>
  )
}

export default PropsExample;