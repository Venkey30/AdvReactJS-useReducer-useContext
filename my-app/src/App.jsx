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

import { MyContext } from './MyContext';
import Parent from './Parent';

function App() {
  return (
    <MyContext.Provider 
      value={{ myname: "Venky", myage: 31, gender: "Male", company: "Microsoft", location: "Hyderabad" }}>
      <div className='border border-2 border-primary p-2 m-2'>
      <h1>MyContext Branch</h1>
      <Parent></Parent>
    </div>
    </MyContext.Provider>
  );
}

export default App;