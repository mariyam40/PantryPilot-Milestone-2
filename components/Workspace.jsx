"use client";
import {useState} from "react";
import Link from "next/link";
import {LayoutDashboard,Boxes,CalendarDays,Compass,ShoppingBasket,Leaf,Sparkles,Plus,ArrowRight,Clock,Check,Heart,Menu,X,Trash2,Pencil,BookOpen,LoaderCircle,Utensils,ChevronRight} from "lucide-react";
import {KitchenProvider,useKitchen} from "./Store";
import {days,matches} from "../lib/data";
const nav=[["overview","Overview",LayoutDashboard,"/"],["pantry","My pantry",Boxes,"/pantry"],["planner","Meal planner",CalendarDays,"/planner"],["discover","Discover recipes",Compass,"/discover"],["shopping","Shopping list",ShoppingBasket,"/shopping"]];
function Sidebar({section,open,onClose}){
 return <><div className={open?"overlay show":"overlay"} onClick={onClose}/><aside className={open?"sidebar open":"sidebar"}>
 <Link href="/" className="brand" onClick={onClose}><span className="brandmark"><Leaf size={25}/></span><span>PantryPilot<small>KITCHEN WORKSPACE</small></span></Link>
 <div className="navlabel">WORKSPACE</div><nav>{nav.map(([key,label,Icon,url])=><Link key={key} href={url} onClick={onClose} className={section===key?"navitem active":"navitem"}><Icon size={19}/>{label}{section===key&&<ChevronRight size={15} className="navarrow"/>}</Link>)}</nav>
 <div className="sidebottom"><div className="sideicon"><Utensils size={19}/></div><div><b>Home kitchen</b><small>Personal workspace</small></div></div>
 </aside></>;
}
function Button({children,onClick,variant="primary",type="button",disabled=false}){return <button type={type} disabled={disabled} onClick={onClick} className={"btn inline-flex items-center justify-center gap-2 font-semibold "+variant}>{children}</button>}
function Heading({eyebrow,title,description,children}){return <div className="heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{children}</div>}
function RecipeCard({recipe,onOpen}){
 const {pantry,saved,toggleSaved}=useKitchen();
 const count=matches(recipe,pantry);
 return <article className="recipe"><div className="recipephoto" style={{backgroundImage:recipe.image?"url('"+recipe.image+"')":undefined}}><span className="tag"><Leaf size={13}/>{recipe.tag||"Recipe"}</span><button className={"heart "+(saved.includes(recipe.id)?"liked":"")} aria-label="Save recipe" onClick={()=>toggleSaved(recipe.id)}><Heart size={17} fill={saved.includes(recipe.id)?"currentColor":"none"}/></button></div>
 <div className="recipebody"><div className="recipeinfo"><span><Clock size={14}/>{recipe.time} min</span><span><Check size={14}/>{count}/{recipe.ingredients.length} in pantry</span></div><h3>{recipe.name}</h3><button className="textlink" onClick={()=>onOpen(recipe)}>View recipe <ArrowRight size={15}/></button></div></article>;
}
function Modal({title,children,onClose}){return <div className="modalback" onMouseDown={onClose}><section role="dialog" aria-modal="true" aria-label={title} className="modal" onMouseDown={e=>e.stopPropagation()}><div className="modalhead"><h2>{title}</h2><button className="iconbtn" onClick={onClose} aria-label="Close"><X size={20}/></button></div>{children}</section></div>}
function RecipeDetail({recipe,onClose}){
 const {addShopping,setPlan}=useKitchen(); const [day,setDay]=useState("Monday"); const [message,setMessage]=useState("");
 return <Modal title={recipe.name} onClose={onClose}><p className="muted">{recipe.time} minutes · {recipe.tag}</p><h3>Ingredients</h3><ul>{recipe.ingredients.map((i,n)=><li key={n}>{i}</li>)}</ul><h3>Method</h3><ol>{recipe.steps.map((s,n)=><li key={n}>{s}</li>)}</ol><div className="formrow"><select value={day} onChange={e=>setDay(e.target.value)}>{days.map(d=><option key={d}>{d}</option>)}</select><Button onClick={()=>{setPlan(day,recipe);setMessage("Added to "+day)}}>Add to plan</Button></div><Button variant="secondary" onClick={()=>{recipe.ingredients.forEach(addShopping);setMessage("Ingredients added to shopping list")}}>Add ingredients to shopping list</Button>{message&&<p className="notice">{message}</p>}</Modal>;
}
function Overview({onOpen,onPantry}){
 const {pantry,recipes,plan}=useKitchen();
 return <><Heading eyebrow="KITCHEN DASHBOARD" title="Your kitchen overview" description="A fresh look at your pantry and meal plans."/>
 <section className="hero"><div className="herocopy"><span className="herokicker"><Sparkles size={15}/> PANTRY INTELLIGENCE</span><h2>Cook with what<br/>you already have.</h2><p>Turn your pantry ingredients into delicious meal ideas and make every grocery trip count.</p><Link className="btn light" href="/discover">Explore recipes <ArrowRight size={17}/></Link></div><div className="heroart"><div className="plate"><img src="/images/bowl.svg" alt="Fresh vegetable bowl"/></div><span className="floatleaf"><Leaf size={24}/></span></div></section>
 <div className="stats"><div><span className="staticon"><Boxes size={21}/></span><div><small>Pantry items</small><strong>{pantry.length}</strong></div></div><div><span className="staticon peach"><CalendarDays size={21}/></span><div><small>Meals planned</small><strong>{Object.values(plan).filter(Boolean).length}</strong></div></div><div><span className="staticon lavender"><BookOpen size={21}/></span><div><small>Recipe collection</small><strong>{recipes.length}</strong></div></div></div>
 <div className="sectionhead"><div><div className="eyebrow">MADE FOR YOUR PANTRY</div><h2>Recipe ideas</h2></div><Link href="/discover" className="textlink">View all <ArrowRight size={16}/></Link></div>
 <div className="cards grid gap-4">{recipes.slice(0,3).map(r=><RecipeCard key={r.id} recipe={r} onOpen={onOpen}/>)}</div>
 <div className="pantryhint"><Leaf size={20}/><span>Keep your pantry updated for better meal suggestions.</span><button className="textlink" onClick={onPantry}>Manage pantry <ArrowRight size={15}/></button></div></>;
}
function Pantry(){
 const {pantry,addItem,editItem,removeItem}=useKitchen(); const [form,setForm]=useState(null); const [error,setError]=useState("");
 const blank={name:"",quantity:"",category:"Produce"};
 function save(e){e.preventDefault();if(!form.name.trim()||!form.quantity.trim()){setError("Enter a name and quantity.");return;} const item={...form,name:form.name.trim(),quantity:form.quantity.trim()};form.id?editItem(item):addItem(item);setForm(null);setError("");}
 return <><Heading eyebrow="INVENTORY" title="My pantry" description="Track the ingredients you have at home."><Button onClick={()=>{setForm(blank);setError("")}}><Plus size={17}/> Add item</Button></Heading>
 <div className="panel"><div className="tablehead"><span>Ingredient</span><span>Quantity</span><span>Category</span><span>Actions</span></div>{pantry.map(p=><div className="tablerow" key={p.id}><b>{p.name}</b><span>{p.quantity}</span><span className="pill">{p.category}</span><div className="actions"><button className="iconbtn" aria-label={"Edit "+p.name} onClick={()=>setForm(p)}><Pencil size={16}/></button><button className="iconbtn" aria-label={"Delete "+p.name} onClick={()=>removeItem(p.id)}><Trash2 size={16}/></button></div></div>)}{!pantry.length&&<p className="empty">Your pantry is empty. Add an ingredient to begin.</p>}</div>
 {form&&<Modal title={form.id?"Edit ingredient":"Add ingredient"} onClose={()=>setForm(null)}><form onSubmit={save}><label>Ingredient name<input value={form.name} maxLength={80} onChange={e=>setForm({...form,name:e.target.value})} required/></label><label>Quantity<input value={form.quantity} maxLength={40} placeholder="e.g. 250 g" onChange={e=>setForm({...form,quantity:e.target.value})} required/></label><label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{["Produce","Protein","Grains","Canned","Dairy","Staples","Other"].map(c=><option key={c}>{c}</option>)}</select></label>{error&&<p className="error">{error}</p>}<Button type="submit">Save item</Button></form></Modal>}</>;
}
function Discover({onOpen}){
 const {recipes,pantry,addRecipe}=useKitchen();const [query,setQuery]=useState("");const [remote,setRemote]=useState([]);const [status,setStatus]=useState("");const [ai,setAi]=useState([]);const [busy,setBusy]=useState(false);
 async function search(e){e.preventDefault();if(!query.trim())return;setStatus("Searching…");setRemote([]);try{const r=await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s="+encodeURIComponent(query));if(!r.ok)throw Error();const j=await r.json();setRemote((j.meals||[]).map(m=>({id:"meal-"+m.idMeal,name:m.strMeal,image:m.strMealThumb,time:30,tag:m.strArea||"Recipe",ingredients:Array.from({length:20},(_,i)=>m["strIngredient"+(i+1)]).filter(x=>x&&x.trim()),steps:(m.strInstructions||"").split(/\r?\n/).filter(Boolean)})));setStatus(j.meals?"":"No recipes found.");}catch{setStatus("Could not load recipes. Try again.");}}
 async function generate(){setBusy(true);setStatus("");setAi([]);try{const r=await fetch("/api/ideas",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pantry})});const j=await r.json();if(!r.ok)throw Error(j.error);setAi(j.ideas.map((x,i)=>({...x,id:"ai-"+Date.now()+i,tag:x.tag||"AI idea",time:Number(x.time)||25})));}catch(e){setStatus(e.message)}finally{setBusy(false)}}
 return <><Heading eyebrow="RECIPE LIBRARY" title="Discover recipes" description="Search the recipe library or generate ideas from your pantry."/>
 <div className="airow"><div><Sparkles size={21}/><div><b>AI meal suggestions</b><p>Generate recipes based on your current ingredients.</p></div></div><Button onClick={generate} disabled={busy||!pantry.length}>{busy?<LoaderCircle size={16}/>:<Sparkles size={16}/>} {busy?"Generating…":"Generate ideas"}</Button></div>
 {ai.length>0&&<><h2>AI suggestions</h2><div className="cards grid gap-4">{ai.map(r=><div key={r.id}><RecipeCard recipe={r} onOpen={onOpen}/><Button variant="secondary" onClick={()=>{addRecipe(r);setAi(a=>a.filter(x=>x.id!==r.id))}}>Save to collection</Button></div>)}</div></>}
 <form className="search" onSubmit={search}><input placeholder="Search recipes, e.g. chicken" value={query} onChange={e=>setQuery(e.target.value)} required/><Button type="submit">Search</Button></form>{status&&<p className="notice">{status}</p>}
 {remote.length>0&&<><h2>Search results</h2><div className="cards grid gap-4">{remote.map(r=><RecipeCard key={r.id} recipe={r} onOpen={onOpen}/>)}</div></>}
 <div className="sectionhead"><h2>Recipe collection</h2></div><div className="cards grid gap-4">{recipes.map(r=><RecipeCard key={r.id} recipe={r} onOpen={onOpen}/>)}</div></>;
}
function Planner({onOpen}){
 const {plan,setPlan,recipes}=useKitchen();
 return <><Heading eyebrow="WEEKLY SCHEDULE" title="Meal planner" description="Choose a recipe for each day of your week."/><div className="panel">{days.map(d=><div className="dayrow" key={d}><b>{d}</b>{plan[d]?<><button className="textlink" onClick={()=>onOpen(plan[d])}>{plan[d].name}</button><button className="iconbtn" aria-label={"Clear "+d} onClick={()=>setPlan(d,null)}><X size={16}/></button></>:<select value="" onChange={e=>setPlan(d,recipes.find(r=>r.id===e.target.value))}><option value="">Choose a meal</option>{recipes.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}</select>}</div>)}</div></>;
}
function Shopping(){
 const {shopping,addShopping,toggleShopping,removeShopping}=useKitchen();const [name,setName]=useState("");
 return <><Heading eyebrow="GROCERY NOTES" title="Shopping list" description="Keep track of ingredients to pick up."/><form className="search" onSubmit={e=>{e.preventDefault();if(name.trim()){addShopping(name.trim());setName("")}}}><input value={name} onChange={e=>setName(e.target.value)} placeholder="Add an ingredient" required/><Button type="submit"><Plus size={16}/> Add</Button></form><div className="panel">{shopping.map(x=><div className="dayrow" key={x.id}><label className="checklabel"><input type="checkbox" checked={x.checked} onChange={()=>toggleShopping(x.id)}/><span className={x.checked?"done":""}>{x.name}</span></label><button className="iconbtn" aria-label={"Remove "+x.name} onClick={()=>removeShopping(x.id)}><Trash2 size={16}/></button></div>)}{!shopping.length&&<p className="empty">Your list is empty. Add an item or ingredients from a recipe.</p>}</div></>;
}
function Content({section}){
 const [recipe,setRecipe]=useState(null);const [open,setOpen]=useState(false);
 return <div className="shell"><Sidebar section={section} open={open} onClose={()=>setOpen(false)}/><main><header className="topbar"><button className="menubtn iconbtn" onClick={()=>setOpen(true)} aria-label="Open menu"><Menu size={22}/></button><span>Workspace <ChevronRight size={14}/> <b>{nav.find(n=>n[0]===section)?.[1]}</b></span><span className="avatar">HK</span></header><div className="content">{section==="overview"&&<Overview onOpen={setRecipe} onPantry={()=>window.location.href="/pantry"}/>}{section==="pantry"&&<Pantry/>}{section==="discover"&&<Discover onOpen={setRecipe}/>}{section==="planner"&&<Planner onOpen={setRecipe}/>}{section==="shopping"&&<Shopping/>}</div></main>{recipe&&<RecipeDetail recipe={recipe} onClose={()=>setRecipe(null)}/>}</div>;
}
export default function Workspace({section}){return <KitchenProvider><Content section={section}/></KitchenProvider>}



