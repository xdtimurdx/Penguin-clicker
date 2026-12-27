let score = 0;
let clickpower = 1;

let doubleprice = 10;
let doublelevel = 0;

let autoprice = 25;
let autolevel = 0;


const clicker = document.getElementById('clicker');
const scoredisplay = document.getElementById('score');

const buyclick = document.getElementById('buy-double');
const doublepricedisplay = document.getElementById('double-price');
const doubleleveldisplay = document.getElementById('double-level');

const buyautobtn = document.getElementById('buy-auto');
const autopricedisplay = document.getElementById('auto-price');
const autoleveldisplay = document.getElementById('auto-level');

doublepricedisplay.textContent = doubleprice;
autopricedisplay.textContent = autoprice;


clicker.addEventListener('click', () => {
    clicker.classList.remove('pop');
    void clicker.offsetWidth;
    clicker.classList.add('pop');

    setTimeout(() => {
        clicker.classList.remove('pop');

    }, 100);

});


clicker.addEventListener('click', () => {
    score = score + 1;
    scoredisplay.textContent = score;
});

buydoublebtn.addEventListener('click', () => {
    if (score >= doubleprice) {
        score -= doubleprice;
        clickpower *= 2;
        doubleprice *= 4;
        doublelevel += 1;
    

       scoredisplay.textContent = score;
       doublepricedisplay.textContent = doubleprice;
       doubleleveldisplay.textContent = doublelevel;
    }


});

