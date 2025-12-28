const light1 = document.getElementById("l1");
const light2 = document.getElementById("l2");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const colors = ["red", "blue", "green", "purple", "yellow", "orange", "white", "black", "DeepPink"]
let i = 1;

function toggleLight(light) {
    if (light.classList.contains("hidden")) {
        light.classList.remove("hidden");
    } else {
        light.classList.add("hidden");
    }

    light1.style.background = `linear-gradient(to right, white 8%, ${pane1.style.background} 18%, ${pane1.style.background} 50%, ${(combination(pane2.style.background, pane1.style.background))} 70%)`;
    light2.style.background = `linear-gradient(to left, white 8%, ${pane2.style.background} 18%, ${pane2.style.background} 50%, ${(combination(pane2.style.background, pane1.style.background))} 70%)`;
}

btn1.onclick = () => toggleLight(light1);
btn2.onclick = () => toggleLight(light2);

const pane1 = document.getElementById("p1");
const pane2 = document.getElementById("p2");
pane1.style.background = "red";
pane2.style.background = "blue";

function combination(color1, color2){
    const cl1 = toRGB(color1);
    const cl2 = toRGB(color2);

    const r = Math.floor((cl1.r + cl2.r) / 2);
    const g = Math.floor((cl1.g + cl2.g) / 2);
    const b = Math.floor((cl1.b + cl2.b) / 2);

    return `rgb(${r}, ${g}, ${b})`
}

function toRGB(color) {
    const temp = document.createElement("div");
    temp.style.color = color;
    document.body.appendChild(temp);

    const rgb = getComputedStyle(temp).color;
    document.body.removeChild(temp);

    const [r, g, b] = rgb.match(/\d+/g).map(Number);
    return { r, g, b };
}


pane1.addEventListener("click", () => {
    i = (i + 1) % colors.length;
    pane1.style.background = colors[i];
    light1.style.background = `linear-gradient(to right, white 8%, ${pane1.style.background} 18%, ${pane1.style.background} 50%, ${(combination(pane2.style.background, pane1.style.background))} 70%)`;
    light2.style.background = `linear-gradient(to left, white 8%, ${pane2.style.background} 18%, ${pane2.style.background} 50%, ${(combination(pane2.style.background, pane1.style.background))} 70%)`;
});
pane2.addEventListener("click", () => {
    i = (i + 1) % colors.length;
    pane2.style.background = colors[i];
    light1.style.background = `linear-gradient(to right, white 8%, ${pane1.style.background} 18%, ${pane1.style.background} 50%, ${(combination(pane2.style.background, pane1.style.background))} 70%)`;
    light2.style.background = `linear-gradient(to left, white 8%, ${pane2.style.background} 18%, ${pane2.style.background} 50%, ${(combination(pane2.style.background, pane1.style.background))} 70%)`;
});
