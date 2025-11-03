import React from 'react'

function Banana(props) {
    console.log("coming in child component (banana)")
    const{banana,addBanana}=props

    return (
    <div>Banana Price:{banana}
    <br></br>
    <button onClick={addBanana}>Add banana</button>
    
    </div>
  )
}

export default React.memo(Banana);
//1.what is controlled component  in reactjs?
//2.what is uncontrolled component in reactjs?
//3.Explain life cycle methods of reactjs?---- Theory
//4.How to create a custom Hooks in reactjs?
//5.what is Lazy loading?


