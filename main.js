let input = document.querySelector('input');
let result = document.querySelector('p');

const emailRegex = /^\+996(?:[ -]?\d{3}){3}/$;

input.addEventListener("input", () => {
    const value = input.value;
    if (emailRegex.test(value)) {
        result.textContent = "Valid number";
    } else{
        result.textContent = "Invalid number";
        result.style.color = "red"
    }
});
