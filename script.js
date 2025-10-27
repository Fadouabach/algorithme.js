  
// function cration
let a = Number(prompt("a"));
let b = Number(prompt("b"));
let c = Number(prompt("c"));

// calculate delta
    let delta = (b*b-4*a*c);

// three sulotions
 if(delta<0){
    console.log("no solution");
 }

 else if(delta==0){
    let x = ((-b)/(2*a));
    console.log('one solution : x =', x);
}

else {
  let x1 = (-b + Math.sqrt(delta)) / (2 * a);
  let x2 = (-b - Math.sqrt(delta)) / (2 * a);
  console.log("Two solutions:");
  console.log("x1 =", x1);
  console.log("x2 =", x2);
}