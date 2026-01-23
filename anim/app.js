window.addEventListener("load", () => {

    gsap.to("#sol", {
        duration: 10,
        ease: "linear",
        repeat: -1,
        rotation: 360,
        transformOrigin: "50% 50%"
    });

    gsap.fromTo(
        "#bici",
        { x: -200 },
        {
            x: 900,
            duration: 10,
            repeat: -1,
            ease: "linear"
        }
    );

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

    gsap.to("#arbol", {
        rotation: 4,
        transformOrigin: "50% 100%", // desde la raíz
        duration: 2,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
    });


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
