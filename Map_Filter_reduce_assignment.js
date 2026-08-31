//Q.1
const arr = ["laptop", "mobile", "headphones"];
const UpdatedArr = arr.map(
    value =>{
          return value.toUpperCase();
   }
);
console.log(UpdatedArr); 

//Q.2
const ProductPrices = [100, 250, 500];
const Rates = ProductPrices.map(
    price =>{
          return `₹ ${price}`;
   }
);
console.log(Rates); 

//Q.3
const users =[ 
{ name: "Rahul", email: "rahul@example.com" }, 
{ name: "Priya", email: "priya@example.com" } 
];
const NamesOfUsers = users.map(
    name =>{
          return `${name.name}`;
   }
);
console.log(NamesOfUsers);

//Q.4
const ProductPrices1 = [100, 200, 300] ;
const InceasedPrices = ProductPrices1.map(
    price =>{
         return ` ${price*1.1}`;
   }
);
console.log(InceasedPrices);

//Q.5
const users1 =[ 
{ name: "Rahul", role: "student" }, 
{ name: "Priya", role: "student" } 
];
const NamesOfUsers1 = users1.map(
    user =>{
          return({ ...user, role: "Developer" });
   }
);
console.log(NamesOfUsers1);

//Q.6
const products =[ 
{ name: "Laptop", price: 50000 }, 
{ name: "Mouse", price: 500 } 
] ;
const AvailabilityProducts = products.map(
     product =>{
          return {...product, inStock: true };
   }
);
console.log(AvailabilityProducts);

//Q.7
const FrontendTechnologies = ["HTML", "CSS", "JavaScript"];
const UpdatedTech = []; //requires extra set up as foreach loop doesn't return the updated arr
FrontendTechnologies.forEach(
    value => { UpdatedTech.push(value.toLowerCase());
       
    }
);
 console.log(UpdatedTech);

//Q.8
const FrontendTechnologies1 = ["html", "css", "JavaScript"];
const UpdatedFrontend = FrontendTechnologies1.map(
    value => { 
        return value.toUpperCase();
     
    }
);
  console.log(UpdatedFrontend);


//Q.9
const names =  ["Rahul", "Priya", "Aman"] 
const UpdatedNames = names.map(
    value => {
        return `User : ${value} ` ;
        } 
);
console.log(UpdatedNames);

//Q.10
const products1 =[ 
{ name: "Laptop", inStock: true }, 
{ name: "Mouse", inStock: false } 
] ;
const Instock = products1.filter(
     product =>{
           if ((product.inStock))
          return product;
   }
);
console.log(Instock);

//Q.11
const users2 =[ 
{ name: "Rahul", role: "developer" }, 
{ name: "Priya", role: "student" } 
];
const developers = users2.filter(
    developer =>{
           if ((developer.role ==="developer"))
          return developer;
   }
);
console.log(developers);

//Q.12
const products2 = [ 
{ name: "Mouse", price: 500 }, 
{ name: "Keyboard", price: 1500 } 
] ;
const ExpensiveProduct = products2.filter(
    product =>{
           if ((product.price > 1000))
          return product;
   }
);
console.log(ExpensiveProduct);

//Q.13
const users3 =[ 
{ name: "Rahul", isActive: true }, 
{ name: "Priya", isActive: false } 
] ;
const ActiveUsers = users3.filter(user =>(user.isActive));
console.log(ActiveUsers);

//Q.14
const emails = ["rahul@gmail.com", "priya@yahoo.com", "aman@gmail.com"];
const gmails = emails.filter(email => (email.endsWith('@gmail.com')));
console.log(gmails);

//Q.15
const Product_Prices = [500, 1200, 300];
const TotalPrice = Product_Prices.reduce(
    (Total,price) => {
                  Total+=price;
                  return Total;
    },0
);
console.log(TotalPrice);

//Q.16
const Product = ["Laptop", "Mouse", "Keyboard"];
const TotalProducts = Product.reduce(
    (Total,product) => {
                 if(product)
                  Total+=1;
                  return Total;
    },0
);
console.log(TotalProducts);

//Q.17
const items = [ 
{ name: "Laptop", quantity: 1 }, 
{ name: "Mouse", quantity: 2 } 
] ;
const TotalItems = items.reduce(
    (Total,item) => {
                 
                  Total+=item.quantity;
                  return Total;
    },0
);
console.log(TotalItems);

//Q.18
const Orders = [ 
{ amount: 500 }, 
{ amount: 1000 }, 
{ amount: 750 } 
] ;
const TotalOrders = Orders.reduce(
    (total,order) => {
        total+=order.amount;
        return total;
    },0
);
console.log(TotalOrders);

//Q.19
const Frontend = ["HTML", "CSS", "JavaScript"];
const result = Frontend.reduce((acc,language, idx) => {
  if (idx=== 0) {
    return language;
  }
  return `${acc}, ${language}`;
}, "");

console.log(result); 

//Q.20
const cart = [ 
{ name: "Mouse", price: 500, quantity: 2 }, 
{ name: "Keyboard", price: 1000, quantity: 1 } 
] 
const TotalCart = cart.reduce(
    (Total,quantity) => {
        Total+=(quantity.price * quantity.quantity);
        return Total;
    },0
);
console.log(TotalCart);