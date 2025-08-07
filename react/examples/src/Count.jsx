import React from "react";
import {useState} from "react";
const Count = () => {
    let [count, setCount] = useState(0);
    //let [number, setNumber] = useState(0);
    

    const incrementEvent = () => {
        setCount(count + 1);
        console.log(count);
    };         
    useEffect(() => {
        console.log("react");
    });
    
    return (
        <React.Fragment>
            <button onClick={incrementEvent}>+</button>
            <div id="result">{count}</div>
            
        </React.Fragment>
    );
};
export default Count;