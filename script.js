let score = 0;

const clicker = document.getElementById('clicker');
const scoreDisplay = document.getElementById('score');


clicker.addEventListener('click', () => {
    clikcer.classList.remve('pop');
    void clicker.offsetWidth;
    clicker.classList.add('pop');

    setTimeout(() => {
        clicker.classList.remove('pop');

    }, 100);

});


clicker.addEventListener('click', () => {
    score = score + 1;
    scoreDisplay.textContent = score;
});
