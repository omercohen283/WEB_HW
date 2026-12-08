/* שימוש ב-setTimeout

  setTimeout מריצה פונקציה אחרי זמן שקובעים (באלפיות שנייה).
  השתמשתי בה כדי לעצור קול של חיה אחרי 4 שניות, כי חלק מהקולות ארוכים מדי.
  כשלוחצים על חיה אחרת, clearTimeout מבטלת את הטיימר הקודם
  כדי שלא יקטע את הקול החדש.
*/

// בונה אובייקט לכל חיה, עם המקש והקול שלה
function Animal(id, name, keyCode, soundFile, fact) {
    this.id = id;                      
    this.name = name;
    this.keyCode = keyCode;             
    this.sound = new Audio(soundFile); 
    this.fact = fact;
}

var animals = [
    new Animal("koala", "Koala", "KeyK", "sounds/koala.mp3", "Koalas can sleep up to 20 hours a day"),
    new Animal("cheetah", "Cheetah", "KeyC", "sounds/cheetah.mp3", "Cheetahs can run faster than 100 km/h"),
    new Animal("chicken", "Chicken", "KeyH", "sounds/chicken.mp3", "Chickens can recognize many different faces"),
    new Animal("dog", "Dog", "KeyD", "sounds/dog.mp3", "A dog's sense of smell is far stronger than ours"),
    new Animal("monkey", "Monkey", "KeyM", "sounds/monkey.mp3", "Monkeys groom each other to build friendships"),
    new Animal("pig", "Pig", "KeyP", "sounds/pig.mp3", "Pigs are very smart and can learn their names"),
    new Animal("sheep", "Sheep", "KeyS", "sounds/sheep.wav", "Sheep can remember faces for years")
];

var backgroundMusic = new Audio("sounds/background.mp3");
backgroundMusic.loop = true;
backgroundMusic.volume = 0.25;   

var musicOn = true;     

const MAX_SOUND_TIME = 4000;  
var soundTimer;            

// כותבת הודעה בעמוד
function showMessage(text) {
    document.getElementById("message").innerHTML = text;
}

// מפעילה את מוזיקת הרקע אם היא לא כבויה
function startMusic() {
    if (musicOn) {
        backgroundMusic.play();
    }
}

// הכפתור שמדליק ומכבה את המוזיקה
function toggleMusic() {
    if (musicOn && backgroundMusic.paused) {
        startMusic();
        return;
    }

    musicOn = !musicOn;
    if (musicOn) {
        startMusic();
        document.getElementById("musicBtn").innerHTML = "Music: On";
    } else {
        backgroundMusic.pause();
        document.getElementById("musicBtn").innerHTML = "Music: Off";
    }
}

// מורידה את ההדגשה מהכרטיס
function resetCard(id) {
    document.getElementById(id).setAttribute("class", "card");
}

// עוצרת את כל הקולות כדי שלא יתנגנו ביחד
function stopAllSounds() {
    for (var animal of animals) {
        animal.sound.pause();
        animal.sound.currentTime = 0;
        resetCard(animal.id);
    }
}

// משמיעה את החיה, מדגישה את הכרטיס ומציגה עובדה עליה
function playAnimal(index) {
    var animal = animals[index];

    stopAllSounds();
    clearTimeout(soundTimer);   
    animal.sound.play();
    soundTimer = setTimeout(stopAllSounds, MAX_SOUND_TIME);  
    document.getElementById(animal.id).setAttribute("class", "card active");

    showMessage("<strong>" + animal.name + "</strong>: " + animal.fact);
}

/* אלמנט שלא למדנו בכיתה: findIndex
   עוברת על המערך ומחזירה את המיקום של האיבר הראשון שמתאים לתנאי.
   אם אין איבר כזה היא מחזירה 1-.
   כאן היא מוצאת איזו חיה שייכת למקש שנלחץ. */
function handleKey(event) {
    startMusic();
    var index = animals.findIndex(function (animal) {
        return animal.keyCode === event.code;
    });
    if (index !== -1) {
        playAnimal(index);
    }
}

// מחברת לכל כרטיס לחיצה, ומורידה את ההדגשה כשהקול נגמר
function connectAnimal(index) {
    var animal = animals[index];

    document.getElementById(animal.id).addEventListener("click", function () {
        playAnimal(index);
    });

    animal.sound.addEventListener("ended", function () {
        resetCard(animal.id);
    });
}

for (var i = 0; i < animals.length; i++) {
    connectAnimal(i);
}

document.getElementById("musicBtn").addEventListener("click", toggleMusic);
document.addEventListener("click", startMusic);
document.addEventListener("keydown", handleKey);

window.addEventListener("load", startMusic);
