(function(root){
const flavors = [
["Smoky Chipotle","Mexican","chipotle-style salsa","smoked paprika","bell pepper","🌶️"],
["Tandoori","Indian","low-fat yogurt","tandoori masala","onion","🍛"],
["Lemon Herb","Mediterranean","lemon juice","Italian seasoning","zucchini","🍋"],
["Garlic Tomato","Italian","crushed tomatoes","garlic seasoning","Roma tomatoes","🍅"],
["Sichuan Sesame","Chinese-inspired","soy sauce","sesame seeds","frozen mixed vegetables","🥢"],
["Thai Curry","Thai-inspired","Thai curry paste","lime juice","frozen peas","🍜"],
["Hoisin Ginger","Chinese-inspired","hoisin sauce","ginger garlic paste","carrot","🥕"],
["Chaat Masala","Indian street-food inspired","tomato chutney","chaat masala","cucumber","✨"],
["Jalapeño Lime","Tex-Mex","garlic jalapeño sauce","cumin","bell pepper","🌮"],
["Red Pepper","Mediterranean","red pepper paste","paprika","zucchini","🫑"]
];
const styles = [
{name:"Brami Pasta",cuisine:"Pasta",time:30,base:["Brami pasta","300 g","Walmart"],protein:["Chickpeas","1 can (drained)","Walmart"],veg:"Roma tomatoes",vegQty:"3 medium",extra:["Low-fat Greek yogurt","¾ cup","Walmart"],method:"Boil the pasta until just tender. Sauté the vegetables and seasoning, stir in the chickpeas and sauce, then fold in the drained pasta. Remove from the heat and stir through the yogurt. Divide into three portions.",k:560,p:38,f:14,e:"🍝"},
{name:"Rice Power Bowl",cuisine:"Bowl",time:35,base:["Brown rice","180 g dry","Walmart"],protein:["Black beans","2 cans (drained)","Walmart"],veg:"Bell pepper",vegQty:"2 medium",extra:["Low-fat cottage cheese","300 g","Walmart"],method:"Cook the rice. Sauté the vegetables with the seasoning, add the beans and sauce, and simmer until hot. Serve over rice with cottage cheese spooned on top.",k:570,p:36,f:13,e:"🥣"},
{name:"Quinoa Protein Bowl",cuisine:"Bowl",time:30,base:["Quinoa","180 g dry","Walmart"],protein:["Chickpeas","2 cans (drained)","Walmart"],veg:"Cucumber",vegQty:"1 large",extra:["Low-fat Greek yogurt","1 cup","Walmart"],method:"Rinse and cook the quinoa. Warm the chickpeas with the vegetables, sauce and seasoning. Serve over quinoa with the yogurt mixed with a little water as a quick dressing.",k:550,p:35,f:12,e:"🥗"},
{name:"Crispy Bean Wraps",cuisine:"Wrap",time:25,base:["Whole-wheat tortillas","6 medium","Walmart"],protein:["Black beans","2 cans (drained)","Walmart"],veg:"Bell pepper",vegQty:"2 medium",extra:["Low-fat cottage cheese","300 g","Walmart"],method:"Mash one-third of the beans and mix with the remaining beans, vegetables, sauce and seasoning. Divide among tortillas, add cottage cheese, fold and toast in a dry skillet until crisp on both sides.",k:580,p:37,f:15,e:"🌯"},
{name:"Loaded Potato Boats",cuisine:"American-inspired",time:45,base:["Russet potatoes","3 large","Walmart"],protein:["Black beans","1½ cans (drained)","Walmart"],veg:"Frozen peas",vegQty:"1 cup",extra:["Low-fat cottage cheese","450 g","Walmart"],method:"Bake or microwave the potatoes until tender. Halve and fluff the centers. Heat the beans, vegetables, sauce and seasoning; spoon over the potatoes and finish with cottage cheese.",k:545,p:36,f:10,e:"🥔"},
{name:"Three-Bean Skillet",cuisine:"Skillet",time:25,base:["Red beans","2 cans (drained)","Walmart"],protein:["Chickpeas","1 can (drained)","Walmart"],veg:"Onion",vegQty:"1 large",extra:["Low-fat Greek yogurt","¾ cup","Walmart"],method:"Sauté the onion and vegetables with the seasoning. Add both beans, sauce and a splash of water; simmer for 10–12 minutes. Serve with yogurt stirred through or spooned on top.",k:555,p:35,f:11,e:"🍲"},
{name:"Cottage Cheese Flatbread",cuisine:"Flatbread",time:25,base:["Whole-wheat flatbreads","3 large","Walmart"],protein:["Low-fat cottage cheese","450 g","Walmart"],veg:"Roma tomatoes",vegQty:"2 medium",extra:["Chickpeas","1 can (drained)","Walmart"],method:"Heat the oven to 425°F. Spread cottage cheese over the flatbreads, add chickpeas and sliced vegetables, then season and bake 10–12 minutes until the edges crisp. Finish with the sauce.",k:585,p:39,f:13,e:"🫓"},
{name:"Stuffed Bell Peppers",cuisine:"Baked",time:45,base:["Bell peppers","3 large","Walmart"],protein:["Black beans","2 cans (drained)","Walmart"],veg:"Brown rice",vegQty:"120 g dry",extra:["Low-fat cottage cheese","300 g","Walmart"],method:"Cook the rice. Mix with beans, chopped vegetables, sauce and seasoning. Halve and seed the peppers, fill them, top with cottage cheese and bake at 400°F for 25–30 minutes until tender.",k:560,p:36,f:12,e:"🫑"},
{name:"High-Protein Noodles",cuisine:"Noodles",time:25,base:["Brami pasta","300 g","Walmart"],protein:["Edamame","250 g shelled","Walmart"],veg:"Carrot",vegQty:"2 medium",extra:["Low-fat Greek yogurt","½ cup","Walmart"],method:"Boil the pasta until tender. Sauté the vegetables, add edamame, sauce and seasoning, then toss with the drained pasta and a splash of cooking water. Finish off the heat with yogurt if the sauce is creamy.",k:565,p:39,f:12,e:"🍜"},
{name:"Hearty Bean Soup",cuisine:"Soup",time:35,base:["White beans","2 cans (drained)","Walmart"],protein:["Chickpeas","1 can (drained)","Walmart"],veg:"Carrot",vegQty:"2 medium",extra:["Low-fat cottage cheese","300 g","Walmart"],method:"Sauté the vegetables and seasoning. Add beans, sauce and 4 cups water or low-sodium broth. Simmer 20 minutes, mash a small portion to thicken, then serve with cottage cheese stirred in off the heat.",k:540,p:35,f:10,e:"🍵"}
];
const recipes=[];
let id=10;
for(let s=0;s<styles.length;s++) for(let f=0;f<flavors.length;f++){
 const a=styles[s],v=flavors[f], title=v[0]+" "+a.name;
 const ingredients=[a.base,a.protein,[v[4],s===4?"1 cup":s===2?"1 large":"2 medium","Walmart"],[v[2],s===1?"½ cup":"⅓ cup", "Walmart"],[v[3],"2 tsp","Walmart"],a.extra,["Onion","1 medium","Walmart"],["Garlic","2 cloves","Walmart"],["Salt and black pepper","to taste","Pantry"]];
 const unique=[...new Map(ingredients.map(x=>[x[0].toLowerCase(),x])).values()];
 recipes.push({id:id++,name:title,cuisine:v[1]+" · "+a.cuisine,time:a.time,protein:a.p+(f%3-1),kcal:a.k+(f%3-1)*5,fat:a.f+(f%2),emoji:a.e,main:a.protein[0],servings:3,ingredients:unique,instructions:[
  a.method,
  "Taste and adjust salt, acidity and heat. Add a splash of water if the mixture is too thick.",
  "Divide evenly into 3 servings. Refrigerate promptly; use one serving for dinner, one for lunch the next day, and one for your roommate."
 ],tags:[v[0],a.name,"vegetarian","no eggs","no tofu"]});
}
root.MISE_RECIPES=recipes;
})(window);