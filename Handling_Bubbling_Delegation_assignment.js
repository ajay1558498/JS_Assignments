let body = document.querySelector("body");
//Q.1
const Btn = document.createElement("button");
Btn.classList.add("btn");
Btn.textContent = "Click Me"; 

Btn.addEventListener("click" ,
    (e) => console.log("Button Clicked!")
);
  body.append(Btn);

//Q.2
const Btn1 = document.createElement("button");
Btn1.textContent = "Click Me To Change The Sentence"; 
const p = document.createElement("p");
p.textContent="Welcome to my website!";
Btn1.addEventListener("click" ,
    (e) => console.log(p.textContent="Thanks for visiting!")
 );
 body.append(p);
 body.append(Btn1);

//Q.3
const heading = document.createElement("p");
heading.textContent = "JavaScript" ;
heading.addEventListener("mouseover" ,
    (e) => console.log(heading.textContent="Mouse is over the heading!")
);
body.append(heading);

//Q.4
const Btn2 = document.createElement("button");
Btn2.textContent = "Click Me" ;
Btn2.addEventListener("click" ,
    (e) =>  console.log(e.target.tagName)
);
  body.append(Btn2);

//Q.5
const  div1 = document.createElement("div");
const X =   document.createElement("p");
X.textContent=`X : 0`;
const Y =   document.createElement("p");
Y.textContent=`Y :0`;
div1.append(X);
div1.append(Y);
div1.addEventListener("mousemove", (e) => {
           const x = e.clientX;
            const y = e.clientY;

           
        X.textContent = `X: ${x}`;
        Y.textContent = `Y: ${y}`;
        });
body.append(div1);

//Q.6
const input = document.querySelector("input");
input.addEventListener("change" ,
    e => console.log(`You typed: ${e.target.value}`)
)

//Q.7
const Btn3 = document.createElement("button");
Btn3.textContent = "Click Me"; 
function Click() {
    console.log("Button clicked!");
}
Btn3.addEventListener("click" , Click);

Btn3.addEventListener("click" ,
    e => {Btn3.removeEventListener("click" , Click)
    });
  body.append(Btn3);

//Q.8
const Btn4 = document.createElement("button");

Btn4.textContent = "Welcome!"; 

Btn4.addEventListener("click" ,
    (e) => {console.log("Welcome!")
            },
             { once: true });
  body.append(Btn4);

//Q.9
const  div = document.createElement("div");
div.textContent="Stop-propagation";
const  btn5 =   document.createElement("button");
btn5.textContent="Click event!"
div.append(btn5);

div.addEventListener("click", (e) => {
         console.log("Parent clicked");  
        });

        btn5.addEventListener("click", (e) => {
         
         console.log("Button Clicked");  
            e.stopPropagation();
        });
body.append(div);

//Q.10
const div2 = document.querySelector("#parent");
const btn6 = document.querySelector("#child");
div2.addEventListener("click", (e) => {
         console.log("Parent clicked");  
        });

        btn6.addEventListener("click", (e) => {
         
         console.log("Button Clicked");  
            
        });


//Q.11
const  div3 = document.createElement("div");
div3.textContent="Capturing";
const  btn7 =   document.createElement("button");
btn7.textContent="Click Me!"
div3.append(btn7);

div3.addEventListener("click", (e) => {
         console.log("Parent clicked");  
        } ,{ capture: true });

        btn7.addEventListener("click", (e) => {
         
         console.log("Button Clicked");  
            e.stopPropagation();
        }, { capture: true });
body.append(div3);

//Q.12
const div4 = document.querySelector("#buttons");

div4.addEventListener('click', (e) =>{
   if (e.target.tagName === 'BUTTON')
    { console.log(`${e.target.textContent} button clicked `);
        
    }
});

//Q.13
const list = document.querySelector("#skills");

list.addEventListener("click", (e) =>{
   if (e.target.tagName === "LI" )
    { console.log(`You clicked: ${e.target.textContent} `);
        
    }
});