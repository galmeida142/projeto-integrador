function calcular() {
    const n1 = Number(prompt('Digite o primeiro numero:'));
    const operacao = prompt('Digite a operacao (+, -, *, /):');
    const n2 = Number(prompt('Digite o segundo numero:'));

    let total = 0;

    if (operacao === '+') total = n1 + n2;
    else if (operacao === '-') total = n1 - n2;
    else if (operacao === '*') total = n1 * n2;
    else if (operacao === '/') total = n2 !== 0 ? n1 / n2 : 'Erro: divisao por zero';
    else total = 'Operacao invalida';

    alert('Resultado: ' + total);
}

function calcularValorParcela(valorTotal, quantidadeParcelas) {
    return valorTotal / quantidadeParcelas;
}

function calcularParcelamento() {
    const entradaValor = prompt('Digite o valor total da compra:');
    const entradaParcelas = prompt('Digite a quantidade de parcelas:');

    if (entradaValor === null || entradaParcelas === null) {
        alert('Operação cancelada.');
        return;
    }

    const valorTotal = Number(entradaValor.replace(',', '.'));
    const qtdParcelas = Number(entradaParcelas);

    if (isNaN(valorTotal) || valorTotal <= 0) {
        alert('Valor total inválido. Digite um número maior que zero.');
        return;
    }

    if (!Number.isInteger(qtdParcelas) || qtdParcelas < 1) {
        alert('Quantidade de parcelas inválida. Digite um número inteiro maior ou igual a 1.');
        return;
    }

    const valorParcela = calcularValorParcela(valorTotal, qtdParcelas);

    alert(
        `Valor total: R$ ${valorTotal.toFixed(2)}\n` +
        `Quantidade de parcelas: ${qtdParcelas}x\n` +
        `Valor de cada parcela: R$ ${valorParcela.toFixed(2)}`
    );
}

function investimento() {
    const entradaInicial = prompt('Digite o valor inicial do investimento:');
    const entradaAporte = prompt('Digite o valor do aporte mensal:');
    const entradaTaxa = prompt('Digite a taxa de rendimento mensal (%):', '1');
    const entradaMeses = prompt('Digite o período do investimento (em meses):');

    if (
        entradaInicial === null ||
        entradaAporte === null ||
        entradaTaxa === null ||
        entradaMeses === null
    ) {
        alert('Operação cancelada.');
        return;
    }

    const valorInicial = Number(entradaInicial.replace(',', '.'));
    const aporteMensal = Number(entradaAporte.replace(',', '.'));
    const taxaPercentual = Number(entradaTaxa.replace(',', '.'));
    const meses = Number(entradaMeses);

    if (isNaN(valorInicial) || valorInicial < 0) {
        alert('Valor inicial inválido. Digite um número maior ou igual a zero.');
        return;
    }

    if (isNaN(aporteMensal) || aporteMensal < 0) {
        alert('Aporte mensal inválido. Digite um número maior ou igual a zero.');
        return;
    }

    if (isNaN(taxaPercentual)) {
        alert('Taxa de rendimento inválida.');
        return;
    }

    if (!Number.isInteger(meses) || meses < 1) {
        alert('Período inválido. Digite um número inteiro de meses maior ou igual a 1.');
        return;
    }

    const taxaDecimal = taxaPercentual / 100;
    let saldo = valorInicial;

    for (let mes = 1; mes <= meses; mes++) {
        saldo = saldo * (1 + taxaDecimal);
        saldo += aporteMensal;
    }

    const totalInvestido = valorInicial + aporteMensal * meses;
    const rendimentoObtido = saldo - totalInvestido;

    alert(
        `Saldo final: R$ ${saldo.toFixed(2)}\n` +
        `Total investido: R$ ${totalInvestido.toFixed(2)}\n` +
        `Rendimento obtido: R$ ${rendimentoObtido.toFixed(2)}`
    );
}

function despesas() {
    let totalDespesa = 0;
    let valorDespesa;

    do {
        const entradaDespesa = prompt('Digite o valor da despesa (ou 0 para encerrar):');

        if (entradaDespesa === null) {
            alert('Operação cancelada.');
            return;
        }

        valorDespesa = Number(entradaDespesa.replace(',', '.'));

        if (isNaN(valorDespesa) || valorDespesa < 0) {
            alert('Valor inválido. Digite um número maior ou igual a zero.');
            valorDespesa = -1;
            continue;
        }

        totalDespesa += valorDespesa;
    } while (valorDespesa !== 0);

    if (totalDespesa === 0) {
        alert('Nenhuma despesa informada.');
        return;
    }

    const entradaPessoas = prompt('Digite a quantidade de pessoas:');

    if (entradaPessoas === null) {
        alert('Operação cancelada.');
        return;
    }

    const qtdPessoas = Number(entradaPessoas);

    if (!Number.isInteger(qtdPessoas) || qtdPessoas < 1) {
        alert('Quantidade de pessoas inválida. Digite um número inteiro maior ou igual a 1.');
        return;
    }

    const valorPorPessoa = totalDespesa / qtdPessoas;

    alert(
        `Total da despesa: R$ ${totalDespesa.toFixed(2)}\n` +
        `Quantidade de pessoas: ${qtdPessoas}\n` +
        `Valor por pessoa: R$ ${valorPorPessoa.toFixed(2)}`
    );
}