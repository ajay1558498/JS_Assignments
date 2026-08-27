//Q.1
let arr = ["Pomegranate","Berries","Guava","Kiwi","Avagado"]
console.log(arr)

//Q.2
let language =  ["HTML", "CSS"]
language.push('JavaScript')
console.log(language)

//Q.3
let language1 =  ["HTML", "CSS", "JavaScript"]
language.pop()
console.log(language)

//Q.4
let color =  ["Red", "Blue", "Green"] 
color.shift()
console.log(color)

//Q.5
let language2 =  ["HTML", "CSS"]
language2.unshift('JavaScript')
console.log(language2)

//Q.6
let language3 =  ["HTML", "CSS"]
language3.push("React")
console.log(language3)

//Q.7
let language4 = ["HTML", "CSS", "JavaScript", "React"] 
language4.splice(1,1)
console.log(language4)

//Q.8
let language5 = ["HTML", "JavaScript"] 
language5.splice(1,0,"CSS")
console.log(language5)

//Q.9
let language6 = ["HTML", "CSS", "Java"] 
language6.splice(2,1,"JavaScript")
console.log(language6)

//Q.10
const OriginalLanguages = ["HTML", "CSS", "JavaScript", "React", "Node.js"]
let UpdatedLanguages = OriginalLanguages.slice(1,4)
console.log(OriginalLanguages)
console.log( UpdatedLanguages )

//Q.11
const OriginalLanguages1 = ["HTML", "CSS", "JavaScript", "React", "Node.js"]
let UpdatedLanguages1 =OriginalLanguages1.slice()
console.log(OriginalLanguages1)
console.log(UpdatedLanguages1)

//Q.12
let ProgrammingLanguage =  ["HTML", "CSS", "JavaScript", "React", "Node.js"]
const index = ProgrammingLanguage.indexOf("JavaScript")
console.log(`Index of Javascript : ${index}`)

//Q.13
let ProgrammingLanguage1 =  ["HTML", "CSS", "JavaScript", "React", "Node.js"]
const position = ProgrammingLanguage1.indexOf('React')
console.log(`Position of React : ${position+1}`)

//Q.14
let users = [
    { name: "Rahul", age: 20 }, 
    { name: "Priya", age: 22 } 
]
const FoundUser = users.find(user  => user.name ==="Rahul")
console.log(`User is =   ${FoundUser.name} , age : ${FoundUser.age}`)

//Q.15
const IndexOfUser = users.findIndex(index => index.name ==="Priya")
console.log(`Index of Priya :   ${IndexOfUser}`)

//Q.16
const arr1 = [1, 2, [3, 4]]
console.log(arr1.flat()) 

//Q.17
const arr2 =  [1, [2, [3, 4]]]
console.log(arr2.flat(2,2)) 

//Q.18
const colors = ["Red","Grey","Green","Black","Blue"]
Object.values(colors).forEach(color => console.log(color))

//Q.18
const language7 = ["HTML", "CSS", "JavaScript", "React"] 
Object.entries(colors).forEach((color) => console.log(`${color}`))

//Q.20
const ProgrammingLanguages =  ["HTML", "CSS", "JavaScript"]
console.log(ProgrammingLanguages)
ProgrammingLanguages.push("React")
ProgrammingLanguages.shift()
const UpdatedProgrammingLanguages = ProgrammingLanguages
console.log(UpdatedProgrammingLanguages)