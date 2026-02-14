function getUsers(){
return JSON.parse(localStorage.getItem("users")) || [];
}

function getProducts(){
return JSON.parse(localStorage.getItem("products")) || [];
}

function renderDashboard(){

let users=getUsers();
let products=getProducts();

document.getElementById("totalUsers").innerText=users.length;
document.getElementById("totalProducts").innerText=products.length;

let list=document.getElementById("latestUsers");
list.innerHTML="";

users.slice(-5).reverse().forEach(u=>{
let li=document.createElement("li");
li.innerText=u.name+" - "+u.email;
list.appendChild(li);
});

}

renderDashboard();
