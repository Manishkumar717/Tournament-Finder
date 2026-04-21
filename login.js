const form = document.querySelector("#loginForm");

form.addEventListener("submit", async function(e){

    e.preventDefault();
   console.log("Login button clicked")
    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;

    const response = await fetch("http://localhost:3000/api/auth/login", {

        method: "POST",

        headers:{
            "Content-Type":"application/json"
        },

        body: JSON.stringify({
            email,
            password
        }),
        credentials: "include"

    });

    const data = await response.json();

    if(response.ok){

     

        window.location.href = "index.html";

    }else{

        alert(data.message);

    }

});