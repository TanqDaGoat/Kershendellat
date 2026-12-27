
let shakeUnlocked = false;
let lastShake = 0;

const openButton = document.getElementById("openButton");

// bllok
openButton.disabled = true;

async function enableShake() {

    if (typeof DeviceMotionEvent === "undefined") {
        alert("Motion detection is not supported on this device.");
        return;
    }

    // per iphone
    if (typeof DeviceMotionEvent.requestPermission === "function") {
        try {
            const permission =
                await DeviceMotionEvent.requestPermission();

            if (permission !== "granted") {
                alert("Motion permission was denied.");
                return;
            }
        } catch (error) {
            alert("Could not enable motion detection.");
            return;
        }
    }

    window.addEventListener("devicemotion", detectShake);

    alert("Shake your phone to unlock Santa's letter! 🎅");
}

function detectShake(event) {

    if (shakeUnlocked) return;

    const acceleration = event.accelerationIncludingGravity;

    if (!acceleration) return;

    const movement =
        Math.abs(acceleration.x || 0) +
        Math.abs(acceleration.y || 0) +
        Math.abs(acceleration.z || 0);

    const now = Date.now();

    if (movement > 35 && now - lastShake > 1500) {

        lastShake = now;
        shakeUnlocked = true;

        openButton.disabled = false;
        openButton.innerHTML = "🎄 Open Santa's Letter";
        openButton.classList.add("unlocked");

        window.removeEventListener("devicemotion", detectShake);
    }
}

// funksioni me qel letren \\

function openMainLetter() {

    if (!shakeUnlocked) return;

    const envelope = document.getElementById("envelope");

    envelope.classList.add("open");

    setTimeout(() => {

        document.getElementById("letterTitle").innerHTML =
            "A Special Delivery 🎄";

        document.getElementById("letterContent").innerHTML =
            mainLetter;

        document.getElementById("modal").classList.add("show");

    }, 500);
}

// !!ky seni me ornamentet!!

let openedOrnaments = new Set();

function checkOrnaments(index) {

    // mark the ornament as opened
    openedOrnaments.add(index);

    // checking
    if (openedOrnaments.size === 6) {
        unlockStar();
    }
}

function unlockStar() {

    const star = document.getElementById("memoryStar");

    star.disabled = false;
    star.classList.remove("locked");
    star.classList.add("unlocked");

    star.innerHTML = "★";
}

// FIVE PHOTO MEMORY SLIDESHOW

const memories = [
    "./images/IMG_8479.jpg",
    "./images/IMG_7550.jpg",
    "./images/IMG_8152.jpg",
    "./images/IMG_8651.jpg",
    "./images/IMG_9314.jpg"
];

let currentPhoto = 0;

function openMemories() {

    const star = document.getElementById("memoryStar");

    if (star.disabled) return;

    currentPhoto = 0;

    document.getElementById("photoModal")
        .classList.add("show");

    updatePhoto();
}

function nextPhoto() {

    currentPhoto++;

    // Loop back to first photo
    if (currentPhoto >= memories.length) {
        currentPhoto = 0;
    }

    updatePhoto();
}

function updatePhoto() {

    document.getElementById("memoryPhoto").src =
        memories[currentPhoto];

    document.getElementById("photoCounter").innerText =
        `${currentPhoto + 1} / ${memories.length}`;
}

function closeMemories() {

    document.getElementById("photoModal")
        .classList.remove("show");
}