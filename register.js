
const loginLink = document.getElementById("loginLink");

loginLink.addEventListener("click", function() {
    window.location.href = "login.html";
    console.log("Register clicked");
    if(loginLink){
    loginLink.addEventListener("click", function() {
        

});
    }});

const form = document.querySelector("#registerForm");

form.addEventListener("submit", async function(e) {

    e.preventDefault();

    const username = document.querySelector("#username").value;
    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;

    const response = await fetch("http://localhost:3000/api/auth/register", {

        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            username,
            email,
            password
        }),
        credentials: "include"

    });

    const data = await response.json();

    if(response.ok){

       
        window.location.href = "login.html";

    } else {

        alert(data.message);

    }

});