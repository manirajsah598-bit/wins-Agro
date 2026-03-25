// CAMERA
let stream;

async function startCamera() {
    try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        document.getElementById("video").srcObject = stream;
    } catch (err) {
        alert("Camera not working. Use HTTPS (GitHub Pages).");
    }
}

function capture() {
    let random = Math.random();
    let result = document.getElementById("result");

    if (random > 0.5) {
        result.innerText = "Healthy Crop ✅";
    } else {
        result.innerText = "Disease Detected ⚠️";
    }
}

// WEATHER (Demo)
function getWeather() {
    let temp = (25 + Math.random() * 10).toFixed(1);
    document.getElementById("temp").innerText = temp;
}

// PROFIT CALCULATION
function calculate() {
    let yieldVal = document.getElementById("yield").value;
    let cost = document.getElementById("cost").value;

    let price = 2000;
    let revenue = yieldVal * price;
    let profit = revenue - cost;

    document.getElementById("profit").innerText =
        "Profit: ₹ " + profit;
}

// SOIL
function soilCheck() {
    let val = Math.floor(Math.random() * 100);
    document.getElementById("soil").innerText = val + "%";
}

// IRRIGATION
function irrigation() {
    let min = document.getElementById("water").value;
    document.getElementById("waterResult").innerText =
        "Watering for " + min + " minutes 💧";
}