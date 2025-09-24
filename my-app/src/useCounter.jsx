//state and logic related to counter
import { useEffect, useState } from "react";
//import { useLocalStorageState } from "./useLocalStorageState";

export function useCounter(icount,step,name) {
  console.log("useCounter Hook Call aindi");
    var [count, setCount] = useState(icount);
    //var [count, setCount] = useLocalStorageState(icount, name);

      useEffect(()=>{
        if(window.localStorage.getItem(name)){
          setCount(+window.localStorage.getItem(name));
        }
        else {
          window.localStorage.setItem(name, icount)
        } 
      }, []);
    
    function incCount(){
      setCount((cv)=>{
        return cv + step;
      });
    }
    useEffect(()=>{
      window.localStorage.setItem(name, count);
      document.title = `${name}:${count}`;
    }, [count, name]);
    function decCount(){
      setCount(count - step);
    }
    return [count, incCount, decCount];
}