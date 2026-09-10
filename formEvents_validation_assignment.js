//Q.1+Q.2
const form = document.querySelector("#UserName");
form.addEventListener("submit" ,
    e => {document.querySelector("h2").classList.remove("hidden")
        e.preventDefault();
    });
    
//Q.3
const input = document.querySelector("#textArea");
input.addEventListener("input" ,
    e => console.log(`You entered: ${input.value}`)
    );

//Q.4
const change = document.querySelector("#skills");
change.addEventListener("change" ,
    e => console.log(`Selected Language: ${change.value}`)
    );

//Q.5
const focus = document.querySelector("#backGround");
focus.addEventListener("focus" ,
    e => focus.style.backgroundColor = "yellow"
    );

//Q.6
const Blur = document.querySelector("#message");
Blur.addEventListener("blur" ,
    e => console.log("You left the input field.")
    );

//Q.10
 function Error(element,errorMessage){
    element.parentElement.querySelector(".error").textContent= errorMessage;}

function NoError(element){
    element.parentElement.querySelector(".error").textContent= "";}

function validForm(element){
    if(element.name==="username" && element.value.trim().length===0){
        Error(element, "Name must not be empty");
        return false;    }
     if(element.name==="useremail" && element.value.trim().length===0){
        Error(element, "Enter a valid email");
        return false;} 
    if(element.name==="userpassword" && element.value.length<6){
        Error(element, "Password must be atleast 6 characters long");
        return false}
NoError(element);
return true;}

const Form = document.querySelector("#form");
Form.addEventListener("submit",
    e => {
        e.preventDefault();
        let IsFormValid = true;
        for (const element of Form.elements) {
            if(element.name){
        if(!validForm(element))
          IsFormValid = false;
        };}



    if(IsFormValid)
    {console.log("Form is valid")}
    else 
    {"Form invalid"}
});

