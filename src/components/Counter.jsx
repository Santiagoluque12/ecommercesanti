import { useState } from "react"
function Counter() {
    const [Counter,setCounter] = useState(0)
    const suma = ()=>{
        setCounter(Counter + 1)
    }
    const resta = ()=>{
        if(Counter===0){
            setCounter(0)
    }   
    else{
            setCounter(Counter-1)}
    }
    const limpiar = ()=>{
        setCounter(0)
    }
    
    return(<>
        <h1>{Counter}</h1>
        <button onClick={resta}>menos</button>
        <button onClick={suma}>mas</button>
        <button onClick={limpiar}>Reset</button>
        </>
    )
        
    
}
export default Counter