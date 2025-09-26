let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let text = document.getElementById("text");
let currentColor = document.getElementById("currentColor");


function randomColor() {
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    let bodycolor = document.body.style.backgroundColor = `rgb(${r},${g},${b})`;
    currentColor.innerHTML = bodycolor;

    console.log(bodycolor)
}


function changeColor() {
    let color = document.body.style.backgroundColor = text.value;
    currentColor.innerHTML = color;
    console.log(color)

}

btn1.addEventListener("click", randomColor)
btn2.addEventListener("click", changeColor)


