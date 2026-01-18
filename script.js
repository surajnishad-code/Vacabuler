document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const wordEl = document.getElementById('word');
    const pronunciationEl = document.getElementById('pronunciation');
    const meaningEl = document.getElementById('meaning');
    const situationEl = document.getElementById('situation');
    const sentencesEl = document.getElementById('sentences');
    const generateBtn = document.getElementById('generate-btn');
    const card = document.getElementById('word-card');

    let isAnimating = false;
    let lastWordIndex = -1;

    // Function to get a random word
    function getRandomWord() {
        let index;
        do {
            index = Math.floor(Math.random() * vocabulary.length);
        } while (index === lastWordIndex && vocabulary.length > 1);

        lastWordIndex = index;
        return vocabulary[index];
    }

    // Function to update the UI
    function updateCard() {
        if (isAnimating) return;
        isAnimating = true;

        const newWord = getRandomWord();

        // 1. Fade out content
        const elementsToAnimate = [wordEl, pronunciationEl, meaningEl, situationEl, sentencesEl];
        elementsToAnimate.forEach(el => {
            el.classList.add('fade-out');
            el.classList.remove('fade-in');
        });

        // 2. Wait for fade out, then update content and fade in
        setTimeout(() => {
            // Update content
            wordEl.textContent = newWord.word;
            pronunciationEl.textContent = ""; // Data doesn't have pronunciation yet, leaving blank or placeholding
            // Ideally we'd add pronunciation to data.js or fetch it, but requirements didn't strictly ask for it.
            // I'll hide it if empty to keep it clean.
            pronunciationEl.style.display = 'none';

            meaningEl.textContent = newWord.meaning;
            situationEl.textContent = newWord.situation;

            // Clear and rebuild sentences list
            sentencesEl.innerHTML = '';
            newWord.sentences.forEach(sentence => {
                const li = document.createElement('li');
                li.textContent = sentence;
                sentencesEl.appendChild(li);
            });

            // 3. Fade in
            elementsToAnimate.forEach(el => {
                el.classList.remove('fade-out');
                el.classList.add('fade-in');
            });

            // Re-enable clicks after animation
            setTimeout(() => {
                isAnimating = false;
            }, 300);

        }, 300); // Match CSS transition time
    }

    // Event Listeners
    generateBtn.addEventListener('click', updateCard);

    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            e.preventDefault(); // Prevent scrolling
            updateCard();
        }
    });

    // Optional: Click on card to generate (if not selecting text)
    // card.addEventListener('click', (e) => {
    //    if (window.getSelection().toString().length === 0) {
    //        updateCard();
    //    }
    // });

    // Initialize with a random word on load (current HTML has one hardcoded, let's randomize it to show dynamism immediately)
    // Actually, wait a moment so the initial animation plays nice
    setTimeout(() => {
        // updateCard(); // Uncomment if we want to randomise on load.
        // For now, "Serendipity" is a great starter word.
    }, 500);
});
