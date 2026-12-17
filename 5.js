function calculate(){
    let price = document.getElementById("food").value;
    let quantity = document.getElementById("qty").value;
    let total = price * quantity;
    document.getElementById("result").innerHTML =
    "total amount: $" + total;  
}

