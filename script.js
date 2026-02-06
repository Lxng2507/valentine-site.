const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const question = document.getElementById("question");
const mainImage = document.getElementById("main-image");

// Textes en Anglais pour le bouton "No"
const noTexts = [
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;("
];

let clickCount = 0;

noBtn.addEventListener("click", () => {
    clickCount++;
    
    // 1. Faire trembler le bouton "No" (effet visuel)
    noBtn.classList.add("shake");
    setTimeout(() => {
        noBtn.classList.remove("shake");
    }, 500);

    // 2. Changer le texte
    if (clickCount < noTexts.length) {
        noBtn.innerText = noTexts[clickCount];
    }

    // 3. Agrandir le bouton "Yes"
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = `${currentSize * 1.4}px`;
    yesBtn.style.padding = `${parseFloat(window.getComputedStyle(yesBtn).padding) * 1.1}px`;
});

yesBtn.addEventListener("click", () => {
    // Changer l'image et le texte
    mainImage.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM2QyZGVhODQ5YmYyODQ5YmYyODQ5YmYyODQ5YmYyODQ5YmYyODQ5JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/T86i6yDyOYz7J6dPhf/giphy.gif";
    question.innerText = "Yeeees! I love you! 💖";
    
    // Cacher les boutons
    yesBtn.style.display = "none";
    noBtn.style.display = "none";

    // Lancer les confettis !
    triggerConfetti();
});

// Fonction pour l'effet de confettis
function triggerConfetti() {
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff4757', '#ff6b81', '#ffffff'] // Couleurs rouge/rose/blanc
    });
}