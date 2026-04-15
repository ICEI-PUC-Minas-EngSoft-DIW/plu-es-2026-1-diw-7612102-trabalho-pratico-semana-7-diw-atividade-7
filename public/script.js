let nome;
let renda;
let despesas;
let inputDespesa;
let somaDespesas = 0;
let sobra;


do {
    nome = prompt("Qual seu nome?");
    renda = parseFloat(prompt("Qual sua renda mensal?"));
    despesas = parseInt(prompt("Quantas despesas você quer registrar (1 a 5)?"));

    if (despesas < 1){
        despesas = 1;
    } else if (despesas > 5) {
        despesas = 5;
    }

} while (isNaN(renda) || isNaN(despesas));


for (let i = 0; i < despesas; i++) {
    inputDespesa = parseFloat(prompt("Digite o valor da despesa " + (i+1)));
    somaDespesas += inputDespesa;
}

if (somaDespesas > renda) {
    alert("⚠️ Atenção: você gastou mais do que ganhou.");

} else {
    sobra = renda - somaDespesas;
    if (sobra >= (renda*30)/100) {
        alert("✅ Ótimo: boa margem de sobra.")
    } else {
        alert("🙂 Ok: dá para melhorar a sobra.")
    }
}

alert(`" Nome: ${nome} \n Renda: ${renda.toFixed(2)} \n Despesas totais: ${somaDespesas} \n Sobra: ${sobra}"`)

console.log(`"Nome: ${nome} \n Renda: ${renda.toFixed(2)} \n Despesas totais: ${somaDespesas.toFixed(2)} \n Sobra: ${sobra.toFixed(2)}"`)