const main = document.querySelector("#main");
const body = document.body;

let z = 1;
let activeWindow = null;

function setActive(win) {
    if (activeWindow === win) return;

    if (activeWindow) {
        activeWindow.classList.remove("active");
    }
    win.classList.add("active");
    activeWindow = win;
}

function makeDraggable(win) {
    const bar = win.querySelector(".window-title");
    let offsetX = 0;
    let offsetY = 0;

    win.addEventListener("mousedown", function() {
        z++;
        win.style.zIndex = z;
        setActive(win);
    });

    bar.addEventListener("mousedown", function(e) {
        e.preventDefault();

        offsetX = e.clientX - win.offsetLeft;
        offsetY = e.clientY - win.offsetTop;

        function move(e) {
            body.style.cursor = "grabbing";

            const mainRect = main.getBoundingClientRect();

            let newLeft = e.clientX - offsetX;
            let newTop = e.clientY - offsetY;

            const maxLeft = mainRect.width - win.offsetWidth;
            const maxTop = mainRect.height - win.offsetHeight;

            newLeft = Math.max(0, Math.min(newLeft, maxLeft));
            newTop = Math.max(0, Math.min(newTop, maxTop));

            win.style.left = `${newLeft}px`;
            win.style.top = `${newTop}px`;
        }

        function release() {
            body.style.cursor = "default";
            document.removeEventListener("mousemove", move);
            document.removeEventListener("mouseup", release);
        }

        document.addEventListener("mousemove", move);
        document.addEventListener("mouseup", release);
    });
}

const incrementer = document.getElementById("increment");
const counter = document.getElementById("counter");
let count = Number(localStorage.getItem("count")) || 0;

incrementer.addEventListener("click", function() {
    count++;
    localStorage.setItem("count", count);
    counter.textContent = count;
});

const notes = document.getElementById("notes");
notes.value = localStorage.getItem("notes") || "";

notes.addEventListener("input", function() {
    localStorage.setItem("notes", notes.value);
});

const clock = document.getElementById("clock");

setInterval(function() {
    const now = new Date();
    const time24 = now.toLocaleTimeString("en-US", { hour12: false });

    clock.textContent = time24;
    console.log(time24);
}, 1000);

document.querySelectorAll(".window").forEach(makeDraggable);
counter.textContent = count;