let products = JSON.parse(localStorage.getItem("products")) || [];
let editIndex = -1;

function el(id){return document.getElementById(id)}

function render(){
let table="";
products.forEach((p,i)=>{
table+=`
<tr>
<td>${p.name}</td>
<td>Rp ${p.price}</td>
<td>${p.stock}</td>
<td>${p.category}</td>
<td>
<button onclick="editProduct(${i})">Edit</button>
<button onclick="deleteProduct(${i})">Delete</button>
</td>
</tr>`;
});
el("productTable").innerHTML=table;
}

function openForm(){el("modal").style.display="flex"}
function closeForm(){
el("modal").style.display="none";
editIndex=-1;
el("name").value="";
el("price").value="";
el("stock").value="";
el("category").value="";
}

function saveProduct(){

let name=el("name").value;
let price=el("price").value;
let stock=el("stock").value;
let category=el("category").value;

if(name==""||price==""||stock==""||category==""){alert("Isi semua");return}

let data={name,price,stock,category};

if(editIndex==-1) products.push(data);
else products[editIndex]=data;

localStorage.setItem("products",JSON.stringify(products));
closeForm();
render();
}

function editProduct(i){
editIndex=i;
let p=products[i];
openForm();
el("formTitle").innerText="Edit Product";
el("name").value=p.name;
el("price").value=p.price;
el("stock").value=p.stock;
el("category").value=p.category;
}

function deleteProduct(i){
if(confirm("Hapus produk?")){
products.splice(i,1);
localStorage.setItem("products",JSON.stringify(products));
render();
}
}

function searchProduct(){
let key=el("search").value.toLowerCase();
document.querySelectorAll("#productTable tr").forEach(r=>{
r.style.display=r.innerText.toLowerCase().includes(key)?"":"none";
});
}

render();
