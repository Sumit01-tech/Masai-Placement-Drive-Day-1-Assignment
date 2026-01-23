//Hoisting
function runHoistingTest() {
    var a;
    var box = document.getElementById("output");
    box.textContent = "";
    box.textContent += "var value: " + a + "\n";

    try {
        box.textContent += b;
    } catch (err) {
        box.textContent += "let error: " + err.message + "\n";
    }
    try {
        box.textContent += c;
    } catch (err) {
        box.textContent += "const error: " + err.message + "\n";
    }
    a = 10;
    let b = 20;
    const c = 30;
}
// Buggy buttons
for (var i = 1; i <= 5; i++) {
    var btn = document.createElement("button");
    btn.innerText = "Button " + i;
    btn.onclick = function () {
        alert("Button " + i);
    };
    document.getElementById("buggy").appendChild(btn);
}
// Fixed buttons using function scope
for (var j = 1; j <= 5; j++) {
    createButton(j);
}
function createButton(num) {
    var btn = document.createElement("button");
    btn.innerText = "Button " + num;
    btn.onclick = function () {
        alert("Button " + num);
    };
    document.getElementById("fixed").appendChild(btn);
}
function createCounter() {
    var value = 0;

    return {
        add: function () {
            value++;
            return value;
        },
        subtract: function () {
            value--;
            return value;
        }
    };
}
var counter = createCounter();

function plus() {
    document.getElementById("count").innerText = counter.add();
}

function minus() {
    document.getElementById("count").innerText = counter.subtract();
}

//Block Scope
function checkBlock() {
    try {
        {
            let x = 100;
        }
        alert(x);
    } catch (err) {
        alert("Block scope error");
    }
}

//Timer using Closure
var startTime = Date.now();

function showTime() {
    var seconds = Math.floor((Date.now() - startTime) / 1000);
    alert(seconds + " seconds passed");
}
