const input=document.getElementById("taskInput");
const list=document.getElementById("taskList");

let tasks=JSON.parse(localStorage.getItem("tasks"))||[];

function save(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function show(){

list.innerHTML="";

tasks.forEach((task,index)=>{

const li=document.createElement("li");

li.innerHTML=`
${task}
<button onclick="removeTask(${index})">Delete</button>
`;

list.appendChild(li);

});

}

document.getElementById("addBtn").onclick=function(){

if(input.value==="") return;

tasks.push(input.value);

save();

show();

input.value="";

}

function removeTask(index){

tasks.splice(index,1);

save();

show();

}

show();