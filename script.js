let mapmul=[1, 2, 3, 4, 5]

let map=mapmul.map((item)=>{
   return item*3
})
console.log(map);

// done

let filter=[12, 5, 8, 130, 44] 
let filt=filter.filter((num)=>{
    return num>10
})
console.log(filt);
// done

const users = [ 
{ name: "Ali", age: 22 }, 
{ name: "Sara", age: 18 }, 
{ name: "Ahmed", age: 25 } 
]; 

let use=users.map((nam)=>{
    return nam.name
})

console.log(use);

// done

const products = [ 
{ id: 1, name: "Laptop" }, 
{ id: 2, name: "Phone" }, 
{ id: 3, name: "Tablet" } 
]; 

let prod=products.find((ids)=>{
    return ids.id=2
})
console.log(prod);

// done

const scores = [70, 85, 90, 60];

let mark=scores.every((num)=>{
    return num>50
})
console.log(mark);

// done

const emails = ["test@gmail.com", "hello@yahoo.com", "admin@gmail.com"];

let eml=emails.some((emailnum)=>{
    return emailnum.includes([0])
})
console.log(eml);


// done


let each=["apple", "banana", "mango"]

let fruits=each.forEach(fruit=>{
    console.log("Fruit :",fruit);
    
    return fruit;

})

// console.log(fruits);


