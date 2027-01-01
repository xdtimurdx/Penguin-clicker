let score = 0;
let clickpower = 1;

let doubleprice = 10;
let doublelevel = 0;

let autoprice = 25;
let autolevel = 0;

let totalclicks = 0;


const clicker = document.getElementById('clicker');
const scoredisplay = document.getElementById('score');

const buyclick = document.getElementById('buyclick');
const doublepricedisplay = document.getElementById('clickprice');
const doubleleveldisplay = document.getElementById('click-level');

const buyautobtn = document.getElementById('buyauto');
const autopricedisplay = document.getElementById('autoprice');
const autoleveldisplay = document.getElementById('autolevel');

const volumeslider = document.getElementById("volume-slider");
const volumevalue = document.getElementById("volume-value");

const bgmusic = document.getElementById("bgmusic");

const savedvolume = localStorage.getItem('bgvolume');
const parsedvolume = parseFloat(savedvolume);
const initialvolume = Number.isFinite(parsedvolume) ? parsedvolume : 0.3;

const totalclickdisplay = document.getElementById('totalclicks');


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




buyclick.addEventListener('click', () => {
    if (score >= doubleprice) {
        score -= doubleprice;
        clickpower *= 2;
        doubleprice *= 3;
        doublelevel += 1;
    
       scoredisplay.textContent = score;
       doublepricedisplay.textContent = doubleprice;
       doubleleveldisplay.textContent = doublelevel;
       savegame();
    }


});

buyautobtn.addEventListener('click', () => {
    if (score >= autoprice) {
        score -= autoprice;
        autoprice *= 2;
        autolevel += 1;

        scoredisplay.textContent = score;
        autopricedisplay.textContent = autoprice;
        autoleveldisplay.textContent = autolevel;
        savegame();
    }
});




function savegame () {
    const gamedata = {
        score: score,
        clickpower: clickpower,
        doubleprice: doubleprice,
        doublelevel: doublelevel,
        autoprice: autoprice,
        autolevel: autolevel,
        totalclicks: totalclicks,
    };

    localStorage.setItem('PenguinClickerSave', JSON.stringify(gamedata));
}

function loadgame () {
    const saved = localStorage.getItem('PenguinClickerSave');
    if (saved) {
        const gameData = JSON.parse(saved);

        score = gameData.score;
        clickpower = gameData.clickpower;
        doubleprice = gameData.doubleprice;
        doublelevel = gameData.doublelevel;
        autoprice = gameData.autoprice;
        autolevel = gameData.autolevel;
        totalclicks = gameData.totalclicks ?? 0;
        
    }


    bgmusic.volume = initialvolume;
    volumeslider.value = initialvolume;
    volumevalue.textContent = Math.round(initialvolume * 100) + '%'
    
    
    scoredisplay.textContent = score;
    doublepricedisplay.textContent = doubleprice;
    doubleleveldisplay.textContent = doublelevel;
    autopricedisplay.textContent = autoprice;
    autoleveldisplay.textContent = autolevel;
    totalclickdisplay.textContent = totalclicks;
}

loadgame();


function popup() {
    document.getElementById('settingpopup').style.display = "flex";
    document.getElementById('overlaybg').style.display = "block";
}

function exit() {
    document.getElementById('settingpopup').style.display = "none";;
    document.getElementById('overlaybg').style.display = "none";;
}

function resetprog() {
    if (!confirm("You sure??!!")) {
        return;
    }
        localStorage.clear();
        location.reload();

}




function startMusic() {
    bgmusic.play().catch(() => {

    });

}

    startMusic();

    document.addEventListener('click', startMusic, {once: true});




    volumeslider.addEventListener("input", () => {
        bgmusic.volume = volumeslider.value;

        volumevalue.textContent = Math.round(volumeslider.value * 100) + "%";
        localStorage.setItem('bgvolume', volumeslider.value);

    });


    clicker.addEventListener('click', () => {
        score += clickpower;
        totalclicks += clickpower;

        scoredisplay.textContent = score;
        totalclickdisplay.textContent = totalclicks;
        savegame();

    });

    setInterval(() => {
        if (autolevel > 0) {
            score += autolevel;
            totalclicks += autolevel;

            scoredisplay.textContent = score;
            totalclickdisplay.textContent = totalclicks;
        }
    }, 1000);

