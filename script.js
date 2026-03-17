let employees = JSON.parse(localStorage.getItem("employees")) || [];

// LOGIN
function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if(user === "admin" && pass === "1234") {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
    displayEmployees();
    animateBoxes();
  } else {
    alert("Wrong username or password");
  }
}

function logout() {
  document.getElementById("loginBox").style.display = "flex";
  document.getElementById("mainContent").style.display = "none";
}

// ADD EMPLOYEE
function addEmployee() {
  let name = document.getElementById("name").value;
  let salary = document.getElementById("salary").value;
  let attendance = document.getElementById("attendance").value;
  let age = document.getElementById("age").value;
  let address = document.getElementById("address").value;
  let email = document.getElementById("email").value;

  if(!name || !salary || !attendance || !age || !address || !email) {
    alert("Fill all fields!");
    return;
  }

  employees.push({name, salary, attendance, age, address, email});
  localStorage.setItem("employees", JSON.stringify(employees));
  displayEmployees();

  document.getElementById("name").value = "";
  document.getElementById("salary").value = "";
  document.getElementById("attendance").value = "";
  document.getElementById("age").value = "";
  document.getElementById("address").value = "";
  document.getElementById("email").value = "";
}

// DELETE
function deleteEmployee(index){
  employees.splice(index,1);
  localStorage.setItem("employees", JSON.stringify(employees));
  displayEmployees();
}

// EDIT
function editEmployee(index){
  let newName = prompt("New Name:");
  let newSalary = prompt("New Salary:");
  let newAttendance = prompt("New Attendance:");
  let newAge = prompt("New Age:");
  let newAddress = prompt("New Address:");
  let newEmail = prompt("New Email:");

  if(newName && newSalary && newAttendance && newAge && newAddress && newEmail){
    employees[index] = {name:newName, salary:newSalary, attendance:newAttendance, age:newAge, address:newAddress, email:newEmail};
    localStorage.setItem("employees", JSON.stringify(employees));
    displayEmployees();
  }
}

// TOGGLE ATTENDANCE
function toggleAttendance(index){
  employees[index].attendance = (employees[index].attendance === "Present") ? "Absent" : "Present";
  localStorage.setItem("employees", JSON.stringify(employees));
  displayEmployees();
}

// DISPLAY
function displayEmployees(data=employees){
  let list = document.getElementById("list");
  list.innerHTML = "";
  data.forEach((e,index)=>{
    let li = document.createElement("li");
    li.innerHTML = `
      ${e.name} | ₹${e.salary} | ${e.attendance} | Age: ${e.age} | ${e.address} | ${e.email} <br>
      <button onclick="editEmployee(${index})">Edit</button>
      <button onclick="toggleAttendance(${index})">Toggle</button>
      <button onclick="deleteEmployee(${index})">Delete</button>
    `;
    list.appendChild(li);
  });
}

// SEARCH
function searchEmployee(){
  let search = document.getElementById("search").value.toLowerCase();
  let filtered = employees.filter(e=>e.name.toLowerCase().includes(search));
  displayEmployees(filtered);
}

// Animate boxes on load
function animateBoxes(){
  let boxes = document.querySelectorAll('.box');
  boxes.forEach((box, i)=>{
    setTimeout(()=>{ box.style.opacity = 1; }, i*200);
  });
}