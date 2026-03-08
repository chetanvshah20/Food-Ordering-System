if(localStorage.getItem("foods"))
{
    localStorage.clear();
    //alert("Remove all Storage");
}
if(!localStorage.getItem("foods"))
{
    const foods = [
        {id:1,name:"Pizza",price:250,Image:"/Images/Pizza2.jpeg"},
        {id:2,name:"Burger",price:120,Image:"/Images/Burger.webp"},
        {id:3,name:"Pasta",price:180,Image:"/Images/Pasta1.jpeg"},
        {id:4,name:"Sandwich",price:90,Image:"/Images/Sandwich.jpeg"},
        {id:5,name:"Noodles",price:150,Image:"/Images/Noodles.jpeg"},
        {id:6,name:"Snacks",price:100,Image:"/Images/Snacks2.jpeg"},
        {id:7,name:"Salad",price:130,Image:"/Images/Salad.jpeg"},
        {id:8,name:"French Fries",price:100,Image:"/Images/French Fries.webp"},
        {id:9,name:"Hot Drink",price:80,Image:"/Images/coffee.jpeg"},
        {id:10,name:"Cool Drink",price:100,Image:"/Images/ColdDrink.webp"},
        {id:11,name:"Cake",price:175,Image:"/Images/Cake.jpeg"}
    ]
    localStorage.setItem("foods",JSON.stringify(foods))
}