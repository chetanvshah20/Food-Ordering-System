function addFood()
{

let name = document.getElementById("name").value;
let price = document.getElementById("price").value;
let confirm = true;

if(name === "" || name === null)
{
    alert("Please enter menu name");
    confirm = false;
}
else if(price === 0 || price === null)
{
   alert("Please enter price")
   confirm = false;
}

if(confirm)
{
let menu = JSON.parse(localStorage.getItem("foods")) || [];

let newFood = {
    id: menu.length + 1,
    name: name,
    price: price,
    Image: "/Images/default-food.png"
};

menu.push(newFood);
alert("Sucessfully Add Menu Item!!!")
localStorage.setItem("foods", JSON.stringify(menu));

loadMenu();
document.getElementById("name").value = "";
document.getElementById("price").value = "";

}
}

function loadMenu()
{

let menu = JSON.parse(localStorage.getItem("foods")) || [];

let table = document.getElementById("menuTable");

table.innerHTML = "";

menu.forEach(food => {

table.innerHTML += `
<tr class="border">
<td class="p-2">${food.name}</td>
<td class="p-2">₹${food.price}</td>
<td class="p-2">
<button onclick="deleteFood(${food.id})" class="bg-red-500 text-white px-2 py-1">
Delete
</button>
</td>
</tr>
`;

});

}

function deleteFood(id)
{

    if(confirm("Are you sure delete select mennu?"))
    {
let menu = JSON.parse(localStorage.getItem("foods"));

menu = menu.filter(food => food.id !== id);

localStorage.setItem("foods", JSON.stringify(menu));
alert("Sucessfully Delete Menu Item!!!")
loadMenu();

}
}
loadMenu();