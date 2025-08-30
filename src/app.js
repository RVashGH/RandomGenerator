const randomAnswer = document.getElementById('random-answer');
const randomDiv = document.getElementById('random');
// const input = document.getElementById('input');
const button = document.getElementById('button');

button.addEventListener('click', function() {
    answerNumber = Math.floor(Math.random() * (5-1) + 1);
    console.log(answerNumber);
    switch (answerNumber) {
        case 1:
            answer = "Да"
            break;
        case 2:
            answer = "Нет"
            break;
        case 3:
            answer = "Думаю, что да"
            break;
        case 4:
            answer = "Думаю, что нет"
            break;
        default:
            return;
    };
    console.log(answer);
    randomDiv.style.boxShadow = "0 0 40px white";
    randomAnswer.innerText = "";
    setTimeout(() => {
        randomDiv.style.boxShadow = "0 0 0px white";
        randomAnswer.innerText = answer;
    }, 2000);

});