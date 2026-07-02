// Student Registration

const form = document.getElementById("registrationForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let mobile = document.getElementById("mobile").value.trim();
let department = document.getElementById("department").value.trim();
let course = document.getElementById("course").value;
let dob = document.getElementById("dob").value;
let address = document.getElementById("address").value.trim();

let gender = document.querySelector('input[name="gender"]:checked');

let skills = [];

document.querySelectorAll(".skills input:checked").forEach(function(skill){

skills.push(skill.value);

});

if(name=="" || email=="" || mobile=="" || department=="" || course=="" || dob=="" || address=="" || !gender){

alert("Please fill all the required fields.");

return;

}


let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){

alert("Please enter a valid email.");

return;

}



let mobilePattern=/^[0-9]{10}$/;

if(!mobile.match(mobilePattern)){

alert("Mobile number must contain exactly 10 digits.");

return;

}


let birth=new Date(dob);

let today=new Date();

let age=today.getFullYear()-birth.getFullYear();

let month=today.getMonth()-birth.getMonth();

if(month<0 || (month===0 && today.getDate()<birth.getDate())){

age--;

}

if(age<18){

alert("Age must be greater than 18.");

return;

}


let student={

name:name,

email:email,

mobile:mobile,

gender:gender.value,

department:department,

course:course,

skills:skills.join(", "),

dob:dob,

address:address

};


let students=JSON.parse(localStorage.getItem("students")) || [];

students.push(student);

localStorage.setItem("students",JSON.stringify(students));

alert("Registration Successful!");

form.reset();

window.location.href="students.html";

});

}