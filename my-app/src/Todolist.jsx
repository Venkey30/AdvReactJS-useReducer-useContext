import React, { use, useState } from 'react';

// import React from 'react';
// import { alltodos } from './todos';
// import { useReducer } from 'react';
// import { v4 as uuidv4 } from 'uuid';
// import { useState } from 'react';

// const initialState = {
//     todos: [...alltodos],
//     newState:{
//         title:"", 
//         status:false, 
//         id:uuidv4()
//     }
// };
// const reducer = (state = initialState, action) => {
//     switch (action.type) {
//         case "ADDTODO":
//             return {...state, todos: [...state.todos, { ...state.newState }] };
//             case "UPDATENEWTODO":
//                 return {...state, newState: {...state.newState, title: action.payload}};
//     }
// }
// function Todolist() {
//     var  [state, dispatch] = useReducer(reducer, initialState);
//   return (
//     <div>
//         <h1>Todolist</h1>
//         <input 
//             type="text"
//             onChange={(e)=>{
//                 dispatch({type:"UPDATENEWTODO", payload:e.target.value})
//                 }}/>

//         <button 
//             onClick={()=>{
//                 dispatch({type:"ADDTODO"});
//             }}>Add Todo</button>

//         <ul>
//             {
//                 state.todos.map((todo)=>{
//                     return <li key={todo.id}>{todo.title}</li>
//                 })
//             }
//         </ul>
//     </div>
//   );
// }

// export default React.memo(Todolist);


//useRef -forwardRef
// import { useRef } from 'react';
// import { useEffect } from 'react';

// function Todolist() {
//     const [todos, setTodos] = useState([]);
//     const [input, setInput] = useState('');
//     const tref = useRef();
//     const bref = useRef();

//     const handleAddTodo = () => {
//         if (input.trim() === '') return;
//         setTodos([...todos, { id: Date.now(), title: input }]);
//         setInput('');
//     };

//     function checkEnter(ev){
//         if(ev.key === 'Enter'){
//             bref.current.focus();
//         }
            
//     }

//     useEffect(() => {tref.current.focus();}, []);

//     return (
//         <div>
//             <h1>Todolist</h1>
//             <input
//                 type="text"
//                 value={input}
//                 onChange={e => setInput(e.target.value)}
//                 onKeyUp={(e)=>{checkEnter(e)}}
//                 ref={tref}
//             />
//             <button onClick={handleAddTodo}
//                 ref={bref}
//             >
//                 Add Todo
//             </button>
//             <ul>
//                 {todos.map(todo => (
//                     <li key={todo.id}>{todo.title}</li>
//                 ))}
//             </ul>
//         </div>
//     );
// }

// export default React.memo(Todolist);


//forwardRef

