export const initialPantry = [
 {id:"p1",name:"Cherry tomatoes",quantity:"250 g",category:"Produce"},
 {id:"p2",name:"Spinach",quantity:"1 bag",category:"Produce"},
 {id:"p3",name:"Chickpeas",quantity:"2 cans",category:"Canned"},
 {id:"p4",name:"Pasta",quantity:"500 g",category:"Grains"},
 {id:"p5",name:"Eggs",quantity:"6",category:"Protein"},
 {id:"p6",name:"Olive oil",quantity:"1 bottle",category:"Staples"}
];
export const recipes = [
 {id:"r1",name:"Tomato & spinach pasta",time:25,tag:"Vegetarian",image:"/images/pasta.svg",ingredients:["Pasta","Cherry tomatoes","Spinach","Olive oil"],steps:["Boil the pasta until tender.","Sauté tomatoes in olive oil, then wilt the spinach.","Toss with pasta and a little cooking water."]},
 {id:"r2",name:"Chickpea harvest bowl",time:20,tag:"Plant based",image:"/images/bowl.svg",ingredients:["Chickpeas","Spinach","Cherry tomatoes","Olive oil"],steps:["Drain and warm the chickpeas in olive oil.","Chop the tomatoes and arrange with spinach.","Add chickpeas and dress to taste."]},
 {id:"r3",name:"Garden veggie omelette",time:15,tag:"High protein",image:"/images/eggs.svg",ingredients:["Eggs","Spinach","Cherry tomatoes","Olive oil"],steps:["Whisk the eggs.","Sauté spinach and tomatoes in olive oil.","Add eggs and cook gently until set."]}
];
export function matches(recipe, pantry) { const names=pantry.map(p=>p.name.toLowerCase().trim()); return recipe.ingredients.filter(i=>names.includes(i.toLowerCase())).length; }
export const days=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];


