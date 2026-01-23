const input = document.getElementById('texto');
const contador = document.getElementById('contador');

input.addEventListener('input', () => {
    const longitud = input.value.length;
    contador.textContent = `${longitud}`;
});