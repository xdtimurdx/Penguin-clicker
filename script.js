let score = 0;
let clickpower = 1;

let doubleprice = 10;
let doublelevel = 0;

let autoprice = 25;
let autolevel = 0;


const clicker = document.getElementById('clicker');
const scoredisplay = document.getElementById('score');

const buyclick = document.getElementById('buyclick');
const doublepricedisplay = document.getElementById('clickprice');
const doubleleveldisplay = document.getElementById('click-level');

const buyautobtn = document.getElementById('buyauto');
const autopricedisplay = document.getElementById('autoprice');
const autoleveldisplay = document.getElementById('autolevel');

doublepricedisplay.textContent = doubleprice;
autopricedisplay.textContent = autoprice;


clicker.addEventListener('click', () => {
    clicker.classList.remove('pop');
    void clicker.offsetWidth;
    clicker.classList.add('pop');

    setTimeout(() => {
        clicker.classList.remove('pop');

    }, 1);

});


clicker.addEventListener('click', () => {
    score = score += clickpower;
    scoredisplay.textContent = score;
});

buyclick.addEventListener('click', () => {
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

buyautobtn.addEventListener('click', () => {
    if (score >= autoprice) {
        score -= autoprice;
        autoprice *= 2;
        autolevel += 1;

        scoredisplay.textConetent = score;
        autopricedisplay.textContent = autoprice;
        autoleveldisplay.textContent = autolevel;
    }
});


setInterval(()=> {
    if (autolevel > 0) {
        score += autolevel;
        scoredisplay.textContent = score;
    }
},1000);
