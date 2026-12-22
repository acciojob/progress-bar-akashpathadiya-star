//your JS code here. If required.

let prev = document.getElementById("prev");
let next = document.getElementById("next");
let progress = document.getElementById("progress");

let circles = document.querySelectorAll(".circle");

let currentActive = 1;

next.addEventListener("click", function() {
    currentActive++;

    update();
});

prev.addEventListener("click", function() {
    currentActive--;

    update();
});

function update() {

    for (let i = 0; i < circles.length; i++) {

        if (i < currentActive) {
            circles[i].classList.add("active");
        } else {
            circles[i].classList.remove("active");
        }
    }

    let actives = document.querySelectorAll(".active");

    progress.style.width =
        ((actives.length - 1) / (circles.length - 1)) * 100 + "%";

    if (currentActive === 1) {
        prev.disabled = true;
    } else {
        prev.disabled = false;
    }

    if (currentActive === circles.length) {
        next.disabled = true;
    } else {
        next.disabled = false;
    }
}
