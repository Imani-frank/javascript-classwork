// higher order function 


//ordinary function
function greet(){
    return "hello!"
}

//HOF 
function execute(action){
    console.log(action())

}

execute(greet)


let produce = ["Bean","Maize","Rice","tomato"]

//

//exersises
const sales = [
  { pricePaid: 2000 },
  { pricePaid: 150 },
  { pricePaid: 3050 },
  { pricePaid: 100 }
];


const totalRevenue = sales.reduce((total, sale) => {
  return total + sale.pricePaid;
}, 0);

console.log("Total revenue for the day:", totalRevenue);

