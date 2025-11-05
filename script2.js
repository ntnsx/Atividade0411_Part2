// Função para somar 'var'
function caucularComVar() {
    // Declaração das variaveis com 'var'
    var num1 = parseFloat(document.getElementById("num1").value);
    var num2 = parseFloat(document.getElementById("num2").value);
    var soma = num1 + num2;

    // Verificação e exibição do resultado
    if (isNaN(soma)) {
        document.getElementById("resultado").innerHTML = "Por Favor, insira os números válidos"
    } else {
        document.getElementById("resultado"),innerHTML = "Resultado com var: " + soma;
    }
}

//Função para somar usando 'let'
function caucularComLet() {
    // Declaração das variaveis com 'var'
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let soma = num1 + num2;

    // Verificação e exibição do resultado
    if (isNaN(soma)) {
        document.getElementById("resultado").innerHTML = "Por Favor, insira os números válidos"
    } else {
        document.getElementById("resultado"),innerHTML = "Resultado com let: " + soma;
    }
}

// Função para somar usando 'const'
function caucularComComs() {
    // Declaração das variaveis com 'var'
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const soma = num1 + num2;

    // Verificação e exibição do resultado
    if (isNaN(soma)) {
        document.getElementById("resultado").innerHTML = "Por Favor, insira os números válidos"
    } else {
        document.getElementById("resultado"),innerHTML = "Resultado com var: " + soma;
    }
}