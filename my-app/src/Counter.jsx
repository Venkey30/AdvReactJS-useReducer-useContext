// import { useState, useEffect} from "react";

// function Counter(){
//     var [count, setCountFn] = useState(0);

//     useEffect(()=>{
//         setInterval(() => {
//         setCountFn((cv) => {
//             return cv + 1;
//         });
//         console.log("setinterval call aindi")
//         }, 1000);
//     }, []);

//     function incCount(){
//         for (var i = 1; i <= 4; i++){
//             setCountFn(count + 2);
//             setCountFn((cv) => {
//                 return cv + 1;
//             });
//         }
//     }
//     function decCount(){
//         setCountFn(count - 1);
//     }
//     return (
//         <div className="border border-2 border-success p-2 m-2">
//             <h1>Counter::{count}</h1>
//             <button 
//                 onClick={()=>{
//                     incCount()}}>
//                         Increment</button>

//             <button onClick={()=>{
//                 decCount();
//                     }}>Decrement</button>
//         </div>
//     );
// }
// export default Counter;



//Using useReducer Hook

// import React, { useReducer } from 'react';
// const initialState = {
//     count: 0
// }
// function reducer(state = initialState, action) {
//     // if(action.type === "INC"){
//     //     return {...state, count: state.count + 1};
//     // }
//     // if(action.type === "DEC"){
//     //     return {...state, count: state.count - 1};
//     // }
//     switch(action.type){
//         case "INC":
//             return {...state, count: state.count + 1};
//         case "DEC":
//             return {...state, count: state.count - 1};
//         default:
//             return state;
//     }
// }

// function Counter() {
//     var [state, dispatch] = useReducer(reducer, initialState);
//   return (
//     <div className='border border-2 border-success p-2 m-2'>
//         <h1>Counter:{state.count}</h1>
//         <button onClick={() => dispatch({ type: "INC" })}>Increment</button>
//         <button onClick={() => dispatch({ type: "DEC" })}>Decrement</button>
//     </div>
//   )
// }

// export default Counter;




//useCounter Hook

import React from 'react';
import { useCounter } from './useCounter';

function Counter({ic,is,name}) {  
    var [count, incCount, decCount] = useCounter(ic,is,name);
    return (
        <div className='border border-2 border-success p-2 m-2'>
            <h1>Counter:{count}</h1>
            
            <button 
                onClick={()=>{
                    incCount()}}>
                        Increment</button>  

            <button onClick={()=>{
                decCount();
                    }}>Decrement</button>
        </div>
    )
} 

export default Counter;
    



