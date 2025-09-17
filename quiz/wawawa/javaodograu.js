function calcularResultado() {
    var score = 0;
    var form = document.getElementById('quizForm');

    if (form.q1.value === 'c') score++;
    if (form.q2.value === 'c') score++;
    if (form.q3.value === 'b') score++;
    if (form.q4.value === 'a') score++;
    if (form.q5.value === 'b') score++;
    if (form.q6.value === 'c') score++;
    if (form.q7.value === 'b') score++;
    if (form.q8.value === 'a') score++;
    if (form.q9.value === 'a') score++;

    var resultText = `Você acertou ${score} de 9 perguntas.`;
    if (score === 9) {
        resultText += " Parabéns, você acertou tudo!";
    } else if (score <= 5) {
        resultText += " Tente mais uma vez!";
    }

    document.getElementById('result').innerText = resultText;
}
