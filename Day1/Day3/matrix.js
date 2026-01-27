//factorial 

function factoreal(n){
    if (n===0 || n===1){
        return 1;
    }
    else{
        return n*factoreal(n-1);
    }
}
// calculate the factorial of n/n*(n-1)*(n-2)*...*1

//confirm box
let num = prompt("enter a number to find factorial");
let result = factoreal(num);
alert("the factorial of " + num + " is " + result);