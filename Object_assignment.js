//Q.1
let user = {
    Name : "Ajay" ,
    Email : "ajkumar8754@gmail.com" ,
    Role :  "HR"
}
console.log(user)

//Q.2
const product = {
    Name : "EarBuds" ,
    Price : 1999 ,
    Category :  "Electronics"
}
console.log(`Name : ${product.Name}, \n Price : ${product.Price}, \n Categoty : ${product.Category}`)


//Q.3
let user1 = {
    Name : "Ajay" ,
    Email : "ajkumar8754@gmail.com" 
   
}
console.log(user.Email)

//Q.4
const product2 = {
    Name : "EarBuds" ,
    Price : 1999 ,
    Category :  "Electronics"
}
const key = (`${product2.Name}`)
console.log(key)

//Q.5
let user2 = {
    Name : "Ajay" ,
    Role :  "HR"
}
Role = "developer"
console.log(user2)

//Q.6
let profile = {
    Name : "Ajay" ,
    Email : "ajkumar8754@gmail.com" ,
}
profile.isLoggedIn = true
console.log(profile)

//Q.7
let user3 = {
    Name : "Ajay" ,
    Email : "ajkumar8754@gmail.com" ,
    Role :  "HR"
}
console.log(Object.keys(user))

//Q.8
const product3 = {
    Name : "EarBuds" ,
    Price : 1999 ,
    Category :  "Electronics"
}
console.log(Object.values(product3))

//Q.9
const settings = {
    theme : "dark" ,
    language : "hindi",
    notifications :  true
}
console.log(Object.entries(settings))

//Q.10
let user4 = {
    Name : "Ajay" ,
    Email : "ajkumar8754@gmail.com" ,
}
Object.entries(user4).forEach(
    ([key,value]) => {
       console.log(`${key} ${value}`);
});

//Q.11
let user5 = {
    name : "Ajay" ,
    email : "ajkumar8754@gmail.com" ,
    role :  "HR"
}
for( [a,b] of  Object.entries(user5)){
    if(a==="name" || a==="email"){
    console.log(`${b}`)}
}

//Q.12
const product4 = {
    name : "EarBuds" ,
    price : 1999 
};
for(let [a , b] of Object.entries(product4)){
   
    if(a==="name"){
     a = "productName = ";
    console.log( a,b)}
}

//Q.13
const nname = "Rahul"
const email = "ajkauma564@gmail.com"
const role = "HR"

const user6 = {
  nname ,
  email ,
  role
};
console.log(user6)

//Q.14
let user7 = {
    name : "Ajay" ,
    email : "ajkumar8754@gmail.com" ,
    
}
function displayUser(b = Object.values(user7)){
   console.log(`${b}`);

}
displayUser();

//Q.15
let user8 = {
   name: "Rahul",  
    role: "developer" 
}
const newUser = {...user8}
console.log(newUser)

//Q.16
let user9 = {
   name: "Rahul",  
    role: "developer" 
}
const updatedUser9 = {...user8, role : "student"}
console.log(updatedUser9)

//Q.17
const frontend = ["HTML", "CSS", "JavaScript"]
const backend = ["Node.js", "Express"]
const FullStack = [...frontend , ...backend]
console.log(FullStack) 

//Q.18
let profile3 = ["Rahul","JS","HTML","CSS"];
function showSkills(Name, ...Skills){
      console.log(`Name : ${Name}`)
      console.log(`Skills : ${Skills}`)

}

showSkills(profile3[0] ,profile3[1] ,profile3[2] ,profile3[3])