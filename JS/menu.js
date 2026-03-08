let foods = JSON.parse(localStorage.getItem("foods"))

//alert(foods);

let menu = document.getElementById("menu");

foods.forEach(food => {
    let div = document.createElement("div")
    div.className = "menu-Item"
    div.innerHTML =`<img src="${food.Image}" alt="${food.name}" /> <div class="food-name">${food.name}</div> 
    <div class="food-price">₹${food.price}</div>,
    <button onclick="addToCart(${food.id})" class="food-button">Add to Cart</button>`
    menu.appendChild(div);
});

function addToCart(id)
{
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    //alert(id);
    let food = foods.find(f => f.id===id)
    cart.push(food)
    localStorage.setItem("cart",JSON.stringify(cart))
    //alert(cart.length);
    alert("Add to Cart")
}