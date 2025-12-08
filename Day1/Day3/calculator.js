// z = document.getElementById("result");
function add() {
  let x = parseFloat(document.getElementById("num1").value);
  let y = parseFloat(document.getElementById("num2").value);

  let z = x + y;
  // console.log(z);
  // return z;
  document.getElementById("result").textContent = "Result:" + z;
}

function sub() {
  z = x - y;
  return z;
}
function mul() {
  z = x * y;
  return z;
}
function div() {
  if (y != 0) {
    z = x / y;
    return z;
  } else {
    return "Division by zero is not allowed";
  }
}

while (y == 0) {
  y = prompt("Enter a non-zero value for y:");
}

do {
  y = prompt("Enter a non-zero value for y:");
} while (y == 0);
for (let i = 1; i <= 10; i++) {
  console.log(i);
}
