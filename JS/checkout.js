let ords = JSON.parse(localStorage.getItem("cart"))
let cartDiv = document.getElementById("checkout")
let total = 0
//alert(ords.length)
ords.forEach(item => {

    let div = document.createElement("div")
    div.className = "menu-Item"
    div.innerHTML = `
    <img src="${item.Image}" alt="${item.name}" /> <div class="food-name">${item.name}</div> 
    <div class="food-price">₹${item.price}</div>`
    cartDiv.appendChild(div)
    total += item.price
});

document.getElementById("total").innerHTML = total;
