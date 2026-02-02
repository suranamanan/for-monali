const answers_no = [
    "No",
    "Are you sure, Monali?",
    "Are you really sure??",
    "But I'll buy you brownies! 🍫",
    "Think again?",
    "Don't be so cold, Monali...",
    "Maybe we can talk about it?",
    "I am begging you to stop!",
    "Ok, Let's just start over.."
];

const yes_button = document.getElementById('yes-button');
const no_button = document.getElementById('no-button');
const banner = document.getElementById('banner');

let i = 0;
let size = 18; // Initial font size in pixels

no_button.addEventListener('click', () => {
    // Change GIF to the 'sad' one on first click
    if (i === 0) {
        banner.src = "public/images/no.gif";
    }

    // Increase size of Yes button
    size += 20; 
    yes_button.style.fontSize = `${size}px`;
    yes_button.style.padding = `${size/2}px ${size}px`;

    // Change No button text
    if (i < answers_no.length - 1) {
        i++;
        no_button.innerHTML = answers_no[i];
    } else {
        // "Start over" logic
        i = 0;
        size = 18;
        no_button.innerHTML = answers_no[0];
        yes_button.style.fontSize = `18px`;
        yes_button.style.padding = `10px 20px`;
        banner.src = "public/images/mid.gif";
    }
});

yes_button.addEventListener('click', () => {
    banner.src = "public/images/yes.gif";
    document.querySelector('.buttons').style.display = "none";
    document.querySelector('.message').style.display = "block";
    document.getElementById('question-heading').style.display = "none";
});