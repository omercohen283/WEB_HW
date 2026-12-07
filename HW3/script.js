/*
=================================================================
  *** אלמנט שלא למדנו בכיתה: האובייקט Audio ***

  new Audio("path") יוצר ב-JavaScript נגן שמע עבור קובץ קול,
  בלי להוסיף תגית ל-HTML. לאובייקט שנוצר יש:
    play()      - מתחיל לנגן
    pause()     - עוצר את הניגון
    currentTime - המיקום בקטע בשניות (0 = חזרה להתחלה)
    paused      - true כשהקטע לא מתנגן כרגע
    loop        - אם true, הקטע מתנגן שוב ושוב
    volume      - עוצמת הקול, בין 0 ל-1
    "ended"     - אירוע שקורה כשהקטע מסתיים
=================================================================
  *** אלמנט שלא למדנו בכיתה: setTimeout ***

  setTimeout(function, milliseconds) מפעילה פונקציה פעם אחת,
  אחרי שעבר הזמן שהוגדר (1000 אלפיות שנייה = שנייה אחת).
  היא מחזירה מספר מזהה של הטיימר, ו-clearTimeout(מזהה)
  מבטלת טיימר שעוד לא הופעל.
  אצלנו: עוצרים קול של חיה אחרי 4 שניות, כי חלק מהקטעים ארוכים.
=================================================================
*/

// ===== בנאי (constructor) לאובייקט של חיה =====
function Animal(id, name, keyCode, soundFile, fact) {
    this.id = id;                       // ה-id של הכרטיס ב-HTML
    this.name = name;
    this.keyCode = keyCode;             // מקש המקלדת של החיה
    this.sound = new Audio(soundFile);  // *** Audio - לא למדנו בכיתה ***
    this.fact = fact;
}

// ===== משתנים =====
var animals = [
    new Animal("koala", "Koala", "KeyK", "sounds/koala.mp3", "Koalas can sleep up to 20 hours a day."),
    new Animal("cheetah", "Cheetah", "KeyC", "sounds/cheetah.mp3", "Cheetahs can run faster than 100 km/h."),
    new Animal("chicken", "Chicken", "KeyH", "sounds/chicken.mp3", "Chickens can recognize many different faces."),
    new Animal("dog", "Dog", "KeyD", "sounds/dog.mp3", "A dog's sense of smell is far stronger than ours."),
    new Animal("monkey", "Monkey", "KeyM", "sounds/monkey.mp3", "Monkeys groom each other to build friendships."),
    new Animal("pig", "Pig", "KeyP", "sounds/pig.mp3", "Pigs are very smart and can learn their names."),
    new Animal("sheep", "Sheep", "KeyS", "sounds/sheep.wav", "Sheep can remember faces for years.")
];

var backgroundMusic = new Audio("sounds/background.mp3");
backgroundMusic.loop = true;
backgroundMusic.volume = 0.25;   // שקט, כדי שישמעו את החיות

var musicOn = true;       // האם המשתמש רוצה מוזיקה

const MAX_SOUND_TIME = 4000;  // אורך מקסימלי לקול של חיה, באלפיות שנייה
var soundTimer;               // מזהה הטיימר שעוצר את הקול

// ===== פונקציות עזר =====

// מציגה הודעה למשתמש
function showMessage(text) {
    document.getElementById("message").innerHTML = text;
}

// ===== מוזיקת רקע =====
function startMusic() {
    if (musicOn) {
        // דפדפנים חוסמים ניגון לפני שהמשתמש לחץ על משהו.
        // במקרה כזה catch מונע שגיאה, והמוזיקה תתחיל בלחיצה הראשונה בעמוד.
        backgroundMusic.play().catch(function () {
            console.log("Autoplay blocked, music will start after a click");
        });
    }
}

function toggleMusic() {
    // אם המוזיקה עדיין לא התחילה (נחסמה בטעינה), הלחיצה רק מפעילה אותה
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

// ===== קולות החיות =====

// מחזירה כרטיס למצב הרגיל
function resetCard(id) {
    document.getElementById(id).setAttribute("class", "card");
}

// עוצרת את כל קולות החיות, כדי שלא יתנגנו כמה יחד
function stopAllSounds() {
    for (var animal of animals) {
        animal.sound.pause();
        animal.sound.currentTime = 0;
        resetCard(animal.id);
    }
}

// נקראת בלחיצה על כרטיס או על מקש
function playAnimal(index) {
    var animal = animals[index];

    stopAllSounds();
    clearTimeout(soundTimer);   // מבטלים את הטיימר של הקול הקודם
    animal.sound.play();
    soundTimer = setTimeout(stopAllSounds, MAX_SOUND_TIME);  // *** setTimeout - לא למדנו בכיתה ***
    document.getElementById(animal.id).setAttribute("class", "card active");

    showMessage("<strong>" + animal.name + "</strong>: " + animal.fact);
}

// ===== מקלדת =====
function handleKey(event) {
    startMusic();   // למקרה שהמוזיקה נחסמה בטעינה
    // event.code מזהה את המקש הפיזי, ולכן עובד גם כשהמקלדת בעברית
    for (var i = 0; i < animals.length; i++) {
        if (event.code === animals[i].keyCode) {
            playAnimal(i);
        }
    }
}

// ===== חיבור האירועים =====

// מחברת לכרטיס אחד את הלחיצה ואת סיום הקול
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

// ניסיון לנגן את מוזיקת הרקע מיד עם טעינת העמוד
window.addEventListener("load", startMusic);
