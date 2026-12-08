const button = document.getElementById("halloButten");
const intro = document.getElementById("introduction");

const sayThanks = function() {
    intro.textContent = "hello! Thanks for visiting my page!";
}
button.addEventListener("click",sayThanks);