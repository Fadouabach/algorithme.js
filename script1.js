function solve(){
let a=parseFloat(document.getElementById("a").value);
let b=parseFloat(document.getElementById("b").value);
let c=parseFloat(document.getElementById("c").value);
let result =document.getElementById("result");

// calculate delta
let delta = b*b-4*a*c;

 if(delta<0){
    result.innerHTML=("no solution");
 }

 else if(delta==0){
    let x = (-b)/(2*a);
    result.innerHTML=('one solution : x ='+ x);
}
else {
  let x1 = (-b + Math.sqrt(delta)) / (2 * a);
  let x2 = (-b - Math.sqrt(delta)) / (2 * a);
  result.innerHTML = "Two solutions:<br>x1 = " + x1 + "<br>x2 = " + x2;
}
}