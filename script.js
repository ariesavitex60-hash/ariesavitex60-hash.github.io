const button = document.getEelementById("helloButten");
const intro = document.getElementById("introduction");

const sayThanks = function() {
    intro.textContent = "hello! Thanks for visiting my page!";
}
button.addEventListener("click",sayThanks);