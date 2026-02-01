// Paragraphs array
const paragraphs = [
    `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum euismod nisi vel consectetur interdum.`,
    `Typing speed is a crucial skill in today’s digital world. Practice makes perfect and improves accuracy.`,
    `The quick brown fox jumps over the lazy dog. This sentence contains every letter in the English alphabet.`,
    `JavaScript allows you to create dynamic and interactive web applications with ease.`,
    `Flask is a lightweight Python web framework that is perfect for small to medium web apps.`
];

let currentParagraph = "";

// DOM Elements
const textDisplay = document.getElementById("text-to-type");
const textInput = document.getElementById("text-input");
const timerDisplay = document.getElementById("timer");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const resetBtn = document.getElementById("reset-btn");
const progressBar = document.getElementById("progress-bar");

// Audio
const startSound = new Audio("start.mp3");
const errorSound = new Audio("error.mp3");
const finishSound = new Audio("finish.mp3");

// Timer
let startTime;
let timerInterval;

// Pick a random paragraph
function getRandomParagraph() {
    const index = Math.floor(Math.random() * paragraphs.length);
    return paragraphs[index];
}

// Display paragraph with span for each char
function displayText() {
    currentParagraph = getRandomParagraph();
    textDisplay.innerHTML = "";
    currentParagraph.split("").forEach(char => {
        const span = document.createElement("span");
        span.innerText = char;
        span.classList.add("pending");
        textDisplay.appendChild(span);
    });
    textInput.value = "";
    textInput.disabled = false;
    timerDisplay.innerText = 0;
    wpmDisplay.innerText = 0;
    accuracyDisplay.innerText = 0;
    progressBar.style.width = "0%";
    startTime = null;
    clearInterval(timerInterval);
}

// Start timer
function startTimer() {
    startTime = new Date();
    timerInterval = setInterval(() => {
        const timeElapsed = Math.floor((new Date() - startTime) / 1000);
        timerDisplay.innerText = timeElapsed;
    }, 1000);
}

// Calculate WPM
function calculateWPM(typedText, timeElapsedSec) {
    const wordsTyped = typedText.trim().split(/\s+/).length;
    const minutes = timeElapsedSec / 60;
    return Math.round(wordsTyped / minutes);
}

// Calculate Accuracy
function calculateAccuracy(typedText, textToType) {
    let correctChars = 0;
    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === textToType[i]) {
            correctChars++;
        }
    }
    return typedText.length === 0 ? 0 : Math.round((correctChars / typedText.length) * 100);
}

// Event listener for typing
textInput.addEventListener("input", () => {
    const typedText = textInput.value;
    const spans = textDisplay.querySelectorAll("span");
    const lastIndex = typedText.length - 1;

    // Start timer and sound on first input
    if (!startTime && typedText.length === 1) {
        startTimer();
        startSound.play();
    }

    // Highlight letters & play error sound
    spans.forEach((span, index) => {
        const typedChar = typedText[index];
        if (typedChar == null) {
            span.className = "pending";
        } else if (typedChar === span.innerText) {
            span.className = "correct";
        } else {
            span.className = "incorrect";
            if (index === lastIndex) errorSound.play();
        }
    });

    // Update WPM & Accuracy
    const timeElapsed = (new Date() - startTime) / 1000;
    if (timeElapsed > 0 && typedText.length > 0) {
        wpmDisplay.innerText = calculateWPM(typedText, timeElapsed);
        accuracyDisplay.innerText = calculateAccuracy(typedText, currentParagraph);
    }

    // Update progress bar
    const progressPercent = Math.min((typedText.length / currentParagraph.length) * 100, 100);
    progressBar.style.width = progressPercent + "%";

    // Stop timer and disable input when complete
    if (typedText.length >= currentParagraph.length) {
        clearInterval(timerInterval);
        finishSound.play();
        textInput.disabled = true;
        alert("Typing Complete!");
    }
});

// Reset button
resetBtn.addEventListener("click", displayText);

// Initial setup
displayText();
