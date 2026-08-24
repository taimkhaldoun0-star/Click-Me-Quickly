/* =========================================================
   CLICK ME QUICKLY
========================================================= */

const LETTER_SPEED = 32;
const LINE_DELAY = 420;
const SCREEN_DELAY = 500;

const screens = Array.from(
    document.querySelectorAll(".screen")
);

let currentScreen = 0;
let isTyping = false;


/* =========================================================
   GET TYPING ELEMENTS
========================================================= */

function getTypingElements(screen) {
    return Array.from(
        screen.querySelectorAll(".typing")
    );
}


/* =========================================================
   PREPARE TEXT
   Keeps REAL spaces so mobile can wrap naturally.
========================================================= */

function prepareElement(element) {

    if (element.dataset.prepared === "true") {
        return;
    }

    const originalHTML = element.innerHTML;

    const parts = originalHTML.split(
        /<br\s*\/?>/gi
    );

    element.innerHTML = "";

    parts.forEach((part, partIndex) => {

        const text = part
            .replace(/<[^>]*>/g, "")
            .trim();

        const characters = [...text];

        characters.forEach((character) => {

            const span = document.createElement("span");

            span.className = "letter";

            /*
                IMPORTANT:
                Keep normal spaces.
                Do NOT use NBSP.
            */

            span.textContent = character;

            span.style.opacity = "0";

            element.appendChild(span);

        });

        if (partIndex < parts.length - 1) {

            const br = document.createElement("br");

            element.appendChild(br);

        }

    });

    element.dataset.prepared = "true";
}


/* =========================================================
   PREPARE EVERYTHING
========================================================= */

screens.forEach((screen) => {

    getTypingElements(screen).forEach(
        prepareElement
    );

});


/* =========================================================
   BUTTONS
========================================================= */

function hideButton(screen) {

    const button =
        screen.querySelector(".next-btn");

    if (!button) return;

    button.classList.remove("visible");
}


function showButton(screen) {

    const button =
        screen.querySelector(".next-btn");

    if (!button) return;

    button.classList.add("visible");
}


/* =========================================================
   RESET TEXT
========================================================= */

function resetText(screen) {

    getTypingElements(screen).forEach((element) => {

        const letters =
            element.querySelectorAll(".letter");

        letters.forEach((letter) => {

            letter.style.opacity = "0";

        });

    });

}


/* =========================================================
   TYPE ONE ELEMENT
========================================================= */

function typeElement(element) {

    return new Promise((resolve) => {

        const letters =
            Array.from(
                element.querySelectorAll(".letter")
            );

        if (letters.length === 0) {

            resolve();

            return;

        }

        letters.forEach((letter, index) => {

            setTimeout(() => {

                letter.style.opacity = "1";

                if (index === letters.length - 1) {
                    resolve();
                }

            }, index * LETTER_SPEED);

        });

    });

}


/* =========================================================
   WAIT
========================================================= */

function wait(milliseconds) {

    return new Promise((resolve) => {

        setTimeout(resolve, milliseconds);

    });

}


/* =========================================================
   TYPE SCREEN
========================================================= */

async function typeScreen(screen) {

    if (!screen) return;

    isTyping = true;

    hideButton(screen);

    const elements =
        getTypingElements(screen);

    for (const element of elements) {

        await typeElement(element);

        await wait(LINE_DELAY);

    }

    isTyping = false;

    showButton(screen);

}


/* =========================================================
   NEXT SCREEN
========================================================= */

async function nextScreen() {

    if (isTyping) return;

    if (
        currentScreen >=
        screens.length - 1
    ) {
        return;
    }

    const current =
        screens[currentScreen];

    const next =
        screens[currentScreen + 1];

    current.classList.remove("active");

    await wait(SCREEN_DELAY);

    currentScreen++;

    resetText(next);

    hideButton(next);

    next.classList.add("active");

    await wait(350);

    typeScreen(next);

}


/* =========================================================
   START
========================================================= */

function startWebsite() {

    screens.forEach((screen, index) => {

        if (index === 0) {

            screen.classList.add("active");

        } else {

            screen.classList.remove("active");

        }

        resetText(screen);

        hideButton(screen);

    });

    currentScreen = 0;

    setTimeout(() => {

        typeScreen(
            screens[0]
        );

    }, 700);

}


/* =========================================================
   KEYBOARD
========================================================= */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Enter" ||
            event.key === "ArrowRight"
        ) {

            nextScreen();

        }

    }
);


/* =========================================================
   START
========================================================= */

if (
    document.readyState === "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        startWebsite
    );

} else {

    startWebsite();

}