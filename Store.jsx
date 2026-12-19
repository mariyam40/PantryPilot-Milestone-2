"use client";
import {createContext,useContext,useEffect,useState} from "react";
import {initialPantry,recipes} from "../lib/data";
const KitchenContext=createContext(null);
export function KitchenProvider({children}) {
 const [data,setData]=useState({pantry:initialPantry,plan:{},shopping:[],saved:[],custom:[]});
 const [ready,setReady]=useState(false);
 useEffect(()=>{try {const raw=localStorage.getItem("pantrypilot-v1"); if(raw) setData(old=>({...old,...JSON.parse(raw)}));} catch {} setReady(true);},[]);
 useEffect(()=>{if(ready) localStorage.setItem("pantrypilot-v1",JSON.stringify(data));},[data,ready]);
 const update=fn=>setData(fn);
 const addItem=item=>update(d=>({...d,pantry:[...d.pantry,{...item,id:crypto.randomUUID()}]}));
 const editItem=item=>update(d=>({...d,pantry:d.pantry.map(p=>p.id===item.id?item:p)}));
 const removeItem=id=>update(d=>({...d,pantry:d.pantry.filter(p=>p.id!==id)}));
 const setPlan=(day,recipe)=>update(d=>({...d,plan:{...d.plan,[day]:recipe}}));
 const toggleSaved=id=>update(d=>({...d,saved:d.saved.includes(id)?d.saved.filter(x=>x!==id):[...d.saved,id]}));
 const addShopping=name=>update(d=>({...d,shopping:d.shopping.some(x=>x.name.toLowerCase()===name.toLowerCase())?d.shopping:[...d.shopping,{id:crypto.randomUUID(),name,checked:false}]}));
 const toggleShopping=id=>update(d=>({...d,shopping:d.shopping.map(x=>x.id===id?{...x,checked:!x.checked}:x)}));
 const removeShopping=id=>update(d=>({...d,shopping:d.shopping.filter(x=>x.id!==id)}));
 const addRecipe=recipe=>update(d=>({...d,custom:[...d.custom,{...recipe,id:crypto.randomUUID()}]}));
 return <KitchenContext.Provider value={{...data,recipes:[...recipes,...data.custom],addItem,editItem,removeItem,setPlan,toggleSaved,addShopping,toggleShopping,removeShopping,addRecipe}}>{children}</KitchenContext.Provider>;
}
export function useKitchen(){return useContext(KitchenContext);}

