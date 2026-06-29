const body = document.body;

/* SAKURA RAIN BACKGROUND */
function createPetal() {
    const petal = document.createElement("div");
    petal.className = "petal";

    petal.style.left = Math.random() * window.innerWidth + "px";
    petal.style.animationDuration = (Math.random() * 4 + 5) + "s";
    petal.style.transform = `rotate(${Math.random() * 360}deg)`;

    body.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 9000);
}

setInterval(createPetal, 280);


/* MINI SHINY SAKURA CLICK PARTICLES */
function createBurst(x, y) {
    const sakura = document.createElement("div");
    sakura.className = "click-sakura";

    sakura.style.left = x + "px";
    sakura.style.top = y + "px";

    const randomX = (Math.random() - 0.5) * 120;
    const randomY = (Math.random() - 0.5) * 120;
    const randomRotate = Math.random() * 360;

    sakura.style.setProperty("--x", randomX + "px");
    sakura.style.setProperty("--y", randomY + "px");
    sakura.style.setProperty("--r", randomRotate + "deg");

    body.appendChild(sakura);

    setTimeout(() => {
        sakura.remove();
    }, 1000);
}


/* CLICK EVENT */
window.addEventListener("click", function(e) {
    for (let i = 0; i < 16; i++) {
        createBurst(e.clientX, e.clientY);
    }
});