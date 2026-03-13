function showWelcome(){
  alert("Welcome to Jagadeeswaran A R Portfolio Website");
}

function validateForm(){
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  if(name === "" || email === "" || message === ""){
    alert("Please fill all fields");
    return false;
  }

  if(!email.includes("@") || !email.includes(".")){
    alert("Please enter a valid email address");
    return false;
  }

  alert("Message submitted successfully");
  return false;
}

let menuToggle = document.getElementById("menuToggle");
let navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function(){
  navLinks.classList.toggle("show");
});