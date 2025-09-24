// import React, { useCallback } from 'react';
// //import Counter from './Counter';
// import ChildComp from './Childcomp';


// function App() {
//   var [myname, setMyname] = React.useState('');
//   var k = React.useMemo(()=>{
//     return [22, 33];
//   }, []);
//   var o = React.useMemo(()=>{
//     return {country:'India'};
//   }, []);
//   var greeting = useCallback(()=>{
//     alert("Hello Venky");
//   }, []);
//     return (
//     <div className="border border-2 border-primary p-2 m-2">
//       <h1>App Component</h1>
//       {/* <Counter></Counter> */}
//       <input 
//         type="text" 
//         onChange={(e)=>{
//           setMyname(e.target.value);
//         }}>
//         </input>
//         <h1>My Name is: {myname}</h1>
//       <ChildComp x={2} y={"venkey"} z={k} w={o} t={greeting}></ChildComp>
      
//     </div>
//   );
// }
// export default App;


//using Counter Component by useReducer Hook

// import React from 'react';
// import Counter from './Counter';
// import Todolist from './Todolist';

// function App() {
//   return (
//     <div className='border border-2 border-primary p-2 m-2'>
//       <h1>App Component</h1>
//       {/* <Counter></Counter> */}
//       <Todolist></Todolist>
//     </div>
//   )
// }

// export default App;




//context API

// import { MyContext } from './MyContext';
// import Parent from './Parent';

// function App() {
//   return (
//     <MyContext.Provider 
//       value={{ myname: "Venky", myage: 31, gender: "Male", company: "Microsoft", location: "Hyderabad" }}>
//       <div className='border border-2 border-primary p-2 m-2'>
//       <h1>MyContext Branch</h1>
//       <Parent></Parent>
//     </div>
//     </MyContext.Provider>
//   );
// }

// export default App;



// useRef Hook and forwardRef

// import React, { use } from 'react';
// import { useState, useRef} from 'react';
// import { useEffect } from 'react';
// import Todolist from './Todolist';

// function App() {
//   // var [name, setName] = useState();
//   // var aRef = useRef();
//   // var bRef = useRef();
  
//   // function handleClick(){
//   //   var x = aRef.current.value;
//   //   bRef.current.innerText = x;
    
//   //   //document.getElementById("d2").innerText = x;
//   // }
//   // useEffect(() => {
//   //   aRef.current.focus();
//   // }, []);

//   return (
//     <div className='border border-2 border-primary p-2 m-2'>
//       <h1>Master Branch</h1>
//       <Todolist></Todolist>

//       {/* <input type="text" ref={aRef}
//         // onChange={(e) => 
//         // setName(e.target.value)} 
//         />
//         <button onClick={() =>{handleClick()}}>Show Text</button>
//       <h3>My Name is :: <span ref= {bRef}></span></h3> */}
//     </div>
//   )
// }

// export default App;

//forwardRef

// import React from 'react';
// import A from './A';

// function App() {
//   return (
//     <div className='border border-2 border-primary p-2 m-2'>
//       <h1>ForwardRef Component</h1>
//       <A></A>
//     </div>
//   )
// }

// export default App;


//useCustom Hook

import React from 'react';
import Counter from './Counter';

function App() {
  window.localStorage.setItem("yourname", "Venky");
  console.log(window.localStorage.getItem("age"));
  return (
    <div className='border border-2 border-primary p-2 m-2'>
      <h1>Custom Hook Component</h1>
      <Counter ic={10} is={5} name="counter1"></Counter> 
      {/* <Counter ic={20} is={8}></Counter> */}
      <Counter ic={49} is={49} name="counter2"></Counter>
    </div>
  )
}

export default App;

