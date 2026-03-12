let checkbox = document.getElementById("showpass");
let password = document.getElementById("password");
let email = document.getElementById("Email");

// show password

checkbox.addEventListener("click", function(){

    if(password.type === "password"){
        password.type = "text";
    } 
    else{
        password.type = "password";
    }

});

// Enter press → password focus

email.addEventListener("keypress", function(event){

    if(event.key == "Enter"){

        event.preventDefault();
        password.focus();

    }

});

// login function

function login(){

let error = document.getElementById("error");

if(email.value === "" || password.value === ""){

error.innerText = "Please enter email and password";

}

else{

document.querySelector("form").reset();
window.location.href = "home.html";

}

}
