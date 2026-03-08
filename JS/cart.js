let cart = JSON.parse(localStorage.getItem("cart"))
let cartDiv = document.getElementById("cart")
let total = 0
cart.forEach(item => {

    let div = document.createElement("div")
    div.className = "menu-Item"
    div.innerHTML = `
    <img src="${item.Image}" alt="${item.name}" /> <div class="food-name">${item.name}</div> 
    <div class="food-price">₹${item.price}</div>`
    cartDiv.appendChild(div)
    total += item.price
});

document.getElementById("total").innerHTML = total;

function placeOrder(){
    let orders = JSON.parse(localStorage.getItem("orders")) || []

    orders.push({
        items:cart,
        total:total,
        date:new Date()
    })

    
    localStorage.setItem("orders",orders)

    //localStorage.removeItem("cart")

    alert("Order Place")
    window.location.href = "checkout.html"
   //location.reload()

}