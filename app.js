const autoButton = document.getElementById('button');
const digitElements = document.querySelectorAll('.span');

let currentPassword = "";

function getRandomDigit() {
    return Math.floor(Math.random() * 10);
}

autoButton.addEventListener('click', () => {
    digitElements.forEach(element => {
        element.textContent = getRandomDigit();
    });
});


function generateAndSavePassword() {
    let newPassword = [];
    digitElements.forEach(element => {
        const newDigit = getRandomDigit();
        element.textContent = newDigit;
        newPassword.push(newDigit);
    });
    currentPassword = newPassword.join('');

    console.log("Текущий сохраненный пароль:", currentPassword);
}

autoButton.addEventListener('click', generateAndSavePassword);

generateAndSavePassword();