/* EcoBrand - script.js
   One script for every page, loaded with "defer" (like in our lesson).
   Built from our lesson file myscript.js: getElementById, innerHTML,
   classList.toggle, Number(), isNaN, if / else if / else, toFixed,
   and forms that call a function with onsubmit="return ...()".
   Nothing is sent anywhere: every result is only written on the page. */


// ---------- Every page: year in the footer (lesson: Date) ----------
document.getElementById("year").innerHTML = new Date().getFullYear();


// ---------- Show / hide an element (lesson: toggleDetails) ----------
// We give the id of the element, so one function works for every FAQ answer.
function toggleDetails(id) {
    document.getElementById(id).classList.toggle("hidden");
}


// ---------- products.html: carbon footprint calculator ----------
// Formula: CO2 (kg) = weight (tonnes) x distance (km) x emission factor (kg CO2 per tonne-km)
// Factors from the EcoBrand case (McKinnon, Browne, Whiteing & Piecyk, 2015):
// air 0.21, road 0.12, sea 0.008. Bike or on foot: 0 (no fuel burnt).
function calculateCarbon() {
    // 1. Read the inputs and convert them from text to numbers
    const weight = Number(document.getElementById("product").value);    // kg for one item
    const quantity = Number(document.getElementById("quantity").value);
    const distance = Number(document.getElementById("distance").value);
    const factor = Number(document.getElementById("transport").value);  // kg CO2 per tonne-km
    const resultBox = document.getElementById("result");

    // 2. Validate: quantity and distance must be numbers greater than 0
    if (isNaN(quantity) || isNaN(distance) || quantity <= 0 || distance <= 0) {
        resultBox.innerHTML = "Enter a number above 0 for the quantity and the distance.";
        return false;
    }

    // 3. Calculate (kg -> tonnes: divide by 1000)
    const tonnes = weight * quantity / 1000;
    const totalKg = tonnes * distance * factor;
    const airKg = tonnes * distance * 0.21;    // same order by plane, to compare

    // 4. Choose a rating with if / else if / else
    let rating;
    if (totalKg <= 0.1) {
        rating = "Low impact";
    } else if (totalKg <= 0.5) {
        rating = "Medium impact";
    } else {
        rating = "High impact";
    }

    // 5. Show the result on the page
    resultBox.innerHTML = "Transport to Lyon: about " + totalKg.toFixed(3) +
        " kg of CO2. " + rating + ". By air freight, the same order would emit about " +
        airKg.toFixed(3) + " kg of CO2.";
    return false;
}


// ---------- impact.html: CO2 saved by a low-carbon delivery in Lyon ----------
// Reference: a delivery van, with the road factor of the case (0.12 kg CO2 per tonne-km).
// Runner, bike and sailing boat: 0 kg during the trip.
function calculateSaving() {
    const mode = document.getElementById("mode").value;
    const weight = Number(document.getElementById("parcelWeight").value);   // kg
    const distance = Number(document.getElementById("cityDistance").value); // km
    const resultBox = document.getElementById("savingResult");

    if (isNaN(weight) || isNaN(distance) || weight <= 0 || distance <= 0) {
        resultBox.innerHTML = "Enter a number above 0 for the weight and the distance.";
        return false;
    }

    const vanGrams = weight / 1000 * distance * 0.12 * 1000;   // kg -> grams
    const ecoGrams = 0;
    const savedGrams = vanGrams - ecoGrams;
    const savedPer1000 = savedGrams;    // grams for 1 parcel = kg for 1,000 parcels

    resultBox.innerHTML = "By van: about " + vanGrams.toFixed(1) + " g of CO2. " +
        mode + ": " + ecoGrams + " g during the trip. Saved: about " +
        savedGrams.toFixed(1) + " g for this parcel, or " + savedPer1000.toFixed(1) +
        " kg for 1,000 parcels like this one.";
    return false;
}


// ---------- faq.html: feedback form ----------
function sendFeedback() {
    let name = document.getElementById("fbName").value.trim();
    const message = document.getElementById("fbMessage").value.trim();
    const resultBox = document.getElementById("fbResult");

    if (message === "") {
        resultBox.innerHTML = "Please write your question or feedback first.";
    } else {
        if (name === "") {
            name = "friend";
        }
        resultBox.innerHTML = "Thank you, " + name +
            "! This is a demo: your message is not sent, but on the real platform our team would answer within two working days.";
    }
    return false;
}


// ---------- regpay.html: registration ----------
// The grading grid asks for "var", "if" and operators: this function uses all three.
function register() {
    var name = document.getElementById("regName").value.trim();
    var email = document.getElementById("regEmail").value.trim();
    var password = document.getElementById("regPassword").value;
    var confirmPassword = document.getElementById("regConfirm").value;
    var accountType = document.getElementById("regType").value;
    var resultBox = document.getElementById("regResult");

    if (name === "" || email === "" || password === "") {
        resultBox.innerHTML = "Please fill in your name, email and password.";
    } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        resultBox.innerHTML = "This email address does not look right: it needs an @ and a dot, " +
            "for example name@example.com.";
    } else if (password.length < 8) {
        resultBox.innerHTML = "Your password needs at least 8 characters.";
    } else if (password !== confirmPassword) {
        resultBox.innerHTML = "The two passwords are not the same.";
    } else {
        resultBox.innerHTML = "Thank you for registering, " + name + "! Your " +
            accountType + " account is created (demo: nothing is saved).";
    }
    return false;
}


// ---------- regpay.html: is the expiry date written MM/YY? ----------
// Only things from our lesson: length, charAt, substring, Number and isNaN.
// The function answers true or false, so pay() stays easy to read.
function checkExpiry(expiry) {
    if (expiry.length !== 5) {
        return false;
    }
    if (expiry.charAt(2) !== "/") {
        return false;
    }

    var month = Number(expiry.substring(0, 2));
    var year = Number(expiry.substring(3, 5));

    if (isNaN(month) || isNaN(year)) {
        return false;
    }
    if (month < 1 || month > 12) {
        return false;
    }
    return true;
}


// ---------- regpay.html: payment ----------
function pay() {
    var price = Number(document.getElementById("payProduct").value);   // euros
    var quantity = Number(document.getElementById("payQuantity").value);
    var delivery = Number(document.getElementById("payDelivery").value); // euros
    var code = document.getElementById("payCode").value.trim();
    var holder = document.getElementById("payHolder").value.trim();
    var card = document.getElementById("payCard").value.trim();
    var expiry = document.getElementById("payExpiry").value.trim();
    var resultBox = document.getElementById("payResult");

    if (isNaN(quantity) || quantity <= 0) {
        resultBox.innerHTML = "Please choose a quantity of at least 1.";
    } else if (holder === "") {
        resultBox.innerHTML = "Please write the name printed on the card.";
    } else if (card.length !== 16 || isNaN(Number(card))) {
        // length is not enough: "abcd" has 4 characters but is not a number.
        // Number("1234abcd...") gives NaN, so isNaN catches letters.
        resultBox.innerHTML = "The card number must be 16 digits, numbers only " +
            "(use the test number 1234567812345678).";
    } else if (checkExpiry(expiry) === false) {
        resultBox.innerHTML = "The expiry date must be written MM/YY, with a month between 01 and 12.";
    } else {
        var total = price * quantity + delivery;
        if (code === "ECOB10") {
            total = total - total * 0.10;    // 10 % discount for the #EcoB community
        }
        resultBox.innerHTML = "Payment accepted (demo, no money is taken). Total: " +
            total.toFixed(2) + " €. Thank you for your order!";
    }
    return false;
}
