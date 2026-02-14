let users = JSON.parse(localStorage.getItem("users")) || [];
let editIndex = -1;

function el(id){return document.getElementById(id)}

function render(){
let table="";
users.forEach((u,i)=>{
table+=`
<tr>
<td>${u.name}</td>
<td>${u.email}</td>
<td>${u.role}</td>
<td>${u.status}</td>
<td>
<button onclick="editUser(${i})">Edit</button>
<button onclick="deleteUser(${i})">Delete</button>
</td>
</tr>`;
});
el("userTable").innerHTML=table;
}

function openForm(){el("modal").style.display="flex"}
function closeForm(){
el("modal").style.display="none";
editIndex=-1;
el("name").value="";
el("email").value="";
el("role").value="User";
el("status").value="Active";
}

function saveUser(){

let name=el("name").value;
let email=el("email").value;
let role=el("role").value;
let status=el("status").value;

if(name==""||email==""){alert("Isi semua");return}

let data={name,email,role,status};

if(editIndex==-1) users.push(data);
else users[editIndex]=data;

localStorage.setItem("users",JSON.stringify(users));
closeForm();
render();
}

function editUser(i){
editIndex=i;
let u=users[i];
openForm();
el("formTitle").innerText="Edit User";
el("name").value=u.name;
el("email").value=u.email;
el("role").value=u.role;
el("status").value=u.status;
}

function deleteUser(i){
if(confirm("Hapus user?")){
users.splice(i,1);
localStorage.setItem("users",JSON.stringify(users));
render();
}
}

function searchUser(){
let key=el("search").value.toLowerCase();
document.querySelectorAll("#userTable tr").forEach(r=>{
r.style.display=r.innerText.toLowerCase().includes(key)?"":"none";
});
}

render();
