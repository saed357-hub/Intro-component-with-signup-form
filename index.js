
let submit = document.querySelector("#submit");

let fName = document.getElementsByName("firstName");
let error = document.getElementsByClassName("one");
let errorMessage1 = document.getElementsByClassName("m1");

let lName = document.getElementsByName("lastName");
let error2 = document.getElementsByClassName("two");
let errorMessage2 = document.getElementsByClassName("m2");

let email = document.getElementsByName("email");
let errorMessage3 = document.getElementsByClassName("m3");
let error3 = document.getElementsByClassName("three");

let pass = document.getElementsByName("password");
let error4 = document.getElementsByClassName("four");
let errorMessage4 = document.getElementsByClassName("m4");


if (inputField.value === "") {
    e.preventDefault();
    error.style.display = "inline";
    errorMessage.style.display = "block";
    inputField.style.borderColor = "red";
}

document.forms[0].onsubmit = function (event) {

    if (fName.value === "") {

        event.preventDefault();
        error.style.toggle("error-action");
        errorMessage1.style.toggle("message-action");
        fName.style.toggle("input-action");

        // error.style.display = "inline";
        // errorMessage1.style.display = "block";
        // fName.style.borderColor = "red";
    }
    if (lName.value === "") {

        event.preventDefault();
        error.style.toggle("error-action");
        errorMessage1.style.toggle("message-action");
        fName.style.toggle("input-action");

        // error2.style.display = "inline";
        // errorMessage2.style.display = "block";
        // lName.style.borderColor = "red";
    }
    if (email.value === "") {

        event.preventDefault();
        error3.style.toggle("error-action");
        errorMessage3.style.toggle("message-action");
        email.style.toggle("input-action");

        // error3.style.display = "inline";
        // errorMessage3.style.display = "block";
        // email.style.borderColor = "red";
    }
    if (pass.value === "") {

        event.preventDefault();
        error4.style.toggle("error-action");
        errorMessage4.style.toggle("message-action");
        pass.style.toggle("input-action");

        // error4.style.display = "inline";
        // errorMessage4.style.display = "block";
        // pass.style.borderColor = "red";
    }

}