const inputClave = document.querySelector(".clave");
const botones = document.querySelectorAll(".tecla:not(.borrar)");
const botonBorrar = document.querySelector(".borrar");
const teclado = document.getElementById("teclado");
let numerosOriginales = [];

// Mezclar los números aleatoriamente
function mezclarNumeros() {
    const numeros = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    for (let i = numeros.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [numeros[i], numeros[j]] = [numeros[j], numeros[i]];
    }

    botones.forEach((boton, index) => {
        boton.value = numeros[index];
    });
}

// Mostrar asteriscos cuando el mouse está sobre el teclado
teclado.addEventListener("mouseenter", () => {
    numerosOriginales = Array.from(botones).map(boton => boton.value);

    botones.forEach(boton => {
        boton.value = "*";
    });
});

// Restaurar los números cuando el mouse sale del teclado
teclado.addEventListener("mouseleave", () => {

    botones.forEach((boton, index) => {
        boton.value = numerosOriginales[index];
    });
});

// Evento click para los botones numéricos
botones.forEach(boton => {
    boton.addEventListener("click", () => {
        const valorReal = numerosOriginales[Array.from(botones).indexOf(boton)];

        inputClave.value += valorReal;

        mezclarNumeros();

        numerosOriginales = Array.from(botones).map(boton => boton.value);

        botones.forEach(boton => {
            boton.value = "*";
        });
    });
});

// Botón borrar
botonBorrar.addEventListener("click", () => {
    inputClave.value = inputClave.value.slice(0, -1);
});

mezclarNumeros();
