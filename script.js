//1
document.getElementById("btnColor").addEventListener("click", function(){
    const colorAleatorio = "#" + (Math.floor(Math.random()*15015015)).toString(16);
    document.body.style.background=colorAleatorio;
});

//2
document.getElementById("formulario").addEventListener("submit", function(e){
    e.preventDefault();
    let nombre = document.getElementById("nombre");
    let email = document.getElementById("email");
    let mensaje = document.getElementById("mensaje");

    nombre.classList.remove("error");
    email.classList.remove("error");
    mensaje.textContent = "";
    mensaje.style.color= "red";

    if (nombre.value.trim() === "" || email.value.trim() === ""){
        mensaje.textContent="Todos los campos son obligatorios";
        if (nombre.value.trim() === "") nombre.classList.add("error");
        if (email.value.trim() === "") email.classList.add("error");
        return;
    }
    if (!email.value.includes("@")){
        mensaje.textContent = "El email es incorrecto, falta @";
        email.classList.add("error");
        return;
    }

    mensaje.style.color = "blue";
    mensaje.textContent = "Formulario enviado ";
});

//3
const botonMenu = document.getElementById("botonMenu");
const menu = document.getElementById("menu");
botonMenu.addEventListener("click", () => {
    menu.classList.toggle("oculta")
});
document.addEventListener("click", (e) => {
    if (!botonMenu.contains(e.target) && !menu.contains(e.target)){
        menu.classList.add("oculta")
    }
});

//4
const imgGrande = document.getElementById("imgGrande");
const miniaturas = document.querySelectorAll(".mini");
miniaturas.forEach(mini => {
    mini.addEventListener("click", () => {
        const nuevaImagen = mini.getAttribute("data-grande");
        imgGrande.src = nuevaImagen;
        imgGrande.classList.remove("fade");
        void imgGrande.offsetWidth;
        imgGrande.classList.add("fade");
    });
});

//5
let numero = 0;
const displayNumero = document.getElementById("numero");
const btnSumar = document.getElementById("btn-sumar");
const btnRestar = document.getElementById("btn-restar");

function actualizarNumero() {
  displayNumero.textContent = numero;

  if (numero < 0) {
    displayNumero.classList.add("negativo");
  } else {
    displayNumero.classList.remove("negativo");
  }
}

btnSumar.addEventListener("click", () => {
  numero++;
  actualizarNumero();
});

btnRestar.addEventListener("click", () => {
  numero--;
  actualizarNumero();
});

