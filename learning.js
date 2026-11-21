/* EcoBrand - learning.js
   Only for learning.html: the image model that proposes a category to a seller.
   We trained it on Teachable Machine (Google) with photos of our own products,
   so it knows four categories: T-shirt, Sweater, Trousers and Shoes.
   We started from the code the Teachable Machine export panel gives, and
   rewrote it as a real .js file: the export is an HTML block, which cannot be
   loaded with <script src="...">, and its code only worked with a webcam.
   Two things are new compared with script.js:
   - the page loads two Google libraries (TensorFlow.js and Teachable Machine);
   - the functions are "async", and "await" means "wait for this line to finish
     before running the next one", because loading the model and reading the
     camera take time.
   Everything else comes from our lesson: getElementById, innerHTML, for, if /
   else if / else, toFixed, and forms that call a function with
   onsubmit="return ...()".
   Nothing is sent anywhere: the photo stays in the browser. */


// ---------- The model ----------

// The address of our model, given by the Teachable Machine export panel
const MODEL_URL = "https://teachablemachine.withgoogle.com/models/i7J0EuHzl/";

// Typical weight of one item, to pre-fill the seller's form.
// Same weights as the carbon footprint calculator on products.html.
const CATEGORY_WEIGHT = {
    "T-shirt": 0.2,
    "Sweater": 0.6,
    "Trousers": 0.5,
    "Shoes": 0.9
};

let model;              // the trained model: loaded once, then kept in memory
let webcam;             // the Teachable Machine camera object
let cameraOn = false;   // true while the camera is running


// ---------- Load the model (only the first time) ----------
async function loadModel() {
    const statusBox = document.getElementById("learningStatus");

    if (model) {        // already in memory: nothing to do
        return true;
    }

    statusBox.innerHTML = "Loading the model, please wait...";

    // try / catch: without internet we say it, instead of failing silently
    try {
        model = await tmImage.load(MODEL_URL + "model.json", MODEL_URL + "metadata.json");
    } catch (error) {
        statusBox.innerHTML = "The model could not be loaded. Check your internet connection.";
        return false;
    }

    statusBox.innerHTML = "Model ready: " + model.getTotalClasses() + " categories.";
    return true;
}


// ---------- Show the scores and propose a category ----------
// "source" is the photo chosen by the seller, or the picture from the camera.
async function showPredictions(source) {
    const prediction = await model.predict(source);

    // 1. Find the category with the highest probability
    let best = 0;
    for (let i = 1; i < prediction.length; i++) {
        if (prediction[i].probability > prediction[best].probability) {
            best = i;
        }
    }
    const bestName = prediction[best].className;
    const bestPercent = prediction[best].probability * 100;

    // 2. Write one line per category, the best one highlighted
    let list = "";
    for (let i = 0; i < prediction.length; i++) {
        const percent = prediction[i].probability * 100;
        if (i === best) {
            list = list + "<li class='best'>";
        } else {
            list = list + "<li>";
        }
        list = list + "<span>" + prediction[i].className + "</span><span>" +
            percent.toFixed(1) + " %</span></li>";
    }
    document.getElementById("scores").innerHTML = list;

    // 3. Say how sure the model is (if / else if / else, like the calculator)
    let message;
    if (bestPercent >= 80) {
        message = "Suggested category: " + bestName + " (" + bestPercent.toFixed(1) +
            " % sure).";
    } else if (bestPercent >= 50) {
        message = "This looks like " + bestName + ", but the model is only " +
            bestPercent.toFixed(1) + " % sure: please check it before publishing.";
    } else {
        message = "The model is not sure (best guess " + bestName + ", only " +
            bestPercent.toFixed(1) + " %). Please choose the category yourself.";
    }
    document.getElementById("learningResult").innerHTML = message;

    // 4. Pre-fill the category and the weight in the form below
    document.getElementById("newCategory").value = bestName;
    document.getElementById("newWeight").value = CATEGORY_WEIGHT[bestName];
}


// ---------- The seller chooses a photo on the computer ----------
// The form calls this function, and it has to return false so that the page
// does not reload, exactly like the forms in script.js. That is why it is not
// "async": an async function always gives back a promise, never false, and the
// page would reload before we see the answer. The slow part is done by
// readPhoto() below.
function classifyPhoto() {
    const input = document.getElementById("photoFile");
    const resultBox = document.getElementById("learningResult");

    if (input.files.length === 0) {
        resultBox.innerHTML = "Please choose a photo of the garment first.";
        return false;
    }

    readPhoto(input.files[0]);
    return false;
}


// ---------- Read the photo and ask the model ----------
async function readPhoto(file) {
    const preview = document.getElementById("preview");

    const ready = await loadModel();
    if (ready === false) {
        return;
    }

    // The photo is only displayed, never uploaded: createObjectURL reads it
    // from the computer. We wait for onload, because the model can only read a
    // picture that the browser has already displayed.
    preview.onload = function () {
        showPredictions(preview);
    };
    preview.src = window.URL.createObjectURL(file);
    preview.classList.remove("hidden");
}


// ---------- Or the seller uses the camera ----------
async function startCamera() {
    const statusBox = document.getElementById("learningStatus");

    if (cameraOn) {     // already running
        return false;
    }

    const ready = await loadModel();
    if (ready === false) {
        return false;
    }

    // 224 pixels: the size of the photos the model was trained on
    const flip = true;  // a webcam shows you like a mirror
    webcam = new tmImage.Webcam(224, 224, flip);

    try {
        await webcam.setup();   // asks permission to use the camera
        await webcam.play();
    } catch (error) {
        statusBox.innerHTML = "No camera available, or permission refused. " +
            "You can still use a photo from your computer.";
        return false;
    }

    cameraOn = true;
    const container = document.getElementById("webcam-container");
    container.innerHTML = "";
    container.appendChild(webcam.canvas);
    window.requestAnimationFrame(cameraLoop);
    return false;
}


// ---------- The camera loop: one prediction for every picture ----------
async function cameraLoop() {
    if (cameraOn === false) {
        return;
    }
    webcam.update();                    // take the next picture
    await showPredictions(webcam.canvas);
    window.requestAnimationFrame(cameraLoop);
}


// ---------- Stop the camera ----------
function stopCamera() {
    if (cameraOn === false) {
        return false;
    }
    cameraOn = false;
    webcam.stop();
    document.getElementById("webcam-container").innerHTML = "";
    document.getElementById("learningStatus").innerHTML =
        "Camera stopped. The last suggestion stays in the form below.";
    return false;
}


// ---------- The seller publishes the product (demo, like register() ) ----------
function publishProduct() {
    var name = document.getElementById("newName").value.trim();
    var category = document.getElementById("newCategory").value;
    var weight = Number(document.getElementById("newWeight").value);
    var price = Number(document.getElementById("newPrice").value);
    var resultBox = document.getElementById("publishResult");

    if (name === "") {
        resultBox.innerHTML = "Please give your product a name.";
    } else if (isNaN(price) || price <= 0) {
        resultBox.innerHTML = "Enter a price above 0 euros.";
    } else if (isNaN(weight) || weight <= 0) {
        resultBox.innerHTML = "Enter a weight above 0 kg.";
    } else {
        resultBox.innerHTML = "Thank you! Your product " + name +
            " is saved in the category " + category + " (" + weight.toFixed(2) +
            " kg, " + price.toFixed(2) + " €). Demo: nothing is published, and " +
            "our team checks every new product before it goes online.";
    }
    return false;
}
