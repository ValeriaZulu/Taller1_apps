//Código para manejar los sonidos usando Howler.js
const sonidoAmbiente = new Howl({
    src: ['sonidos/ambiente.mp3'],
    loop: true,
    volume: 0.3
});

const sonidoBici = new Howl({
    src: ['sonidos/bici.mp3'],
    volume: 0.8
});

const sonidoCampana = new Howl({
    src: ['sonidos/campana.mp3'],
    volume: 0.4
});

//Animaciones con GSAP
window.addEventListener("load", () => {

    //Animación para el sol 
    gsap.to("#sol", {
        duration: 10,
        ease: "linear",
        repeat: -1,
        rotation: 360,
        transformOrigin: "50% 50%"
    });

    //Animación para la bicicleta
    gsap.fromTo(
        "#bici",
        { x: -200 },
        {
            x: 900,
            duration: 10,
            repeat: -1,
            ease: "linear",
            //Activar sonidos al iniciar y repetir la animación
            onStart: () => {
                sonidoBici.play();
                sonidoCampana.play();
            },
            onRepeat: () => {
                sonidoBici.play();
                sonidoCampana.play();
            }
        }
    );

    //Animación para la nube
    gsap.to("#nube", {
        x: 900,
        duration: 25,
        repeat: -1,
        ease: "linear"
    });

    gsap.to("#nube", {
        y: "+=40",
        duration: 4,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
    });

    //Animación para el árbol
    gsap.to("#arbol", {
        rotation: 4,
        transformOrigin: "50% 100%",
        duration: 2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
    });

    //Animación para las montañas 
    gsap.to("#nevado", {
        x: -20,
        duration: 8,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
    });

    gsap.to("#nevado2", {
        x: 20,
        duration: 10,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
    });

});

//Reproducir sonidos
window.addEventListener("click", () => {
    sonidoAmbiente.play();
    sonidoBici.play();
    sonidoCampana.play();
}, { once: true });
