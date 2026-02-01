function addNumber(num){
    document.getElementById("result").value += num;
}

function clearResult(){
    document.getElementById("result").value = "";
}

function calculate(){
    var x = document.getElementById("result").value;
    document.getElementById("result").value = eval(x);
}
function fToC(){
    var f = document.getElementById("result").value;
    var c = (f - 32) * 5/9;
    document.getElementById("result").value = c.toFixed(2);
}
function cToK(){
    var c = document.getElementById("result").value;
    var k = parseFloat(c) + 273.15;
    document.getElementById("result").value = k.toFixed(2);
}
function cToF(){
    var c = document.getElementById("result").value;
    var f = (c * 9/5) + 32;
    document.getElementById("result").value = f.toFixed(2);
}
