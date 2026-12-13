// Formatação padrão em Real brasileiro
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// ==========================================
// NAVEGAÇÃO ENTRE TELAS (DOM + EVENTOS)
// ==========================================
const telas = document.querySelectorAll('.tela');
const linksMenu = document.querySelectorAll('.menu-link');
const textoFaixa = document.getElementById('texto-faixa');

function mostrarSecao(idSecao, tituloFaixa) {
    telas.forEach((tela) => tela.classList.remove('ativa'));

    const alvo = document.getElementById(idSecao);
    if (alvo) {
        alvo.classList.add('ativa');
    }

    if (textoFaixa && tituloFaixa) {
        textoFaixa.textContent = tituloFaixa;
    }

    linksMenu.forEach((link) => {
        link.classList.remove('ativo');
        if (
            (idSecao === 'secao-inicio' && link.dataset.destino === 'inicio') ||
            (idSecao.startsWith('ferramenta-') && link.dataset.destino === 'ferramentas') ||
            (idSecao === 'secao-sobre' && link.dataset.destino === 'sobre')
        ) {
            link.classList.add('ativo');
        }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('[data-destino]').forEach((botao) => {
    botao.addEventListener('click', (evento) => {
        evento.preventDefault();
        const destino = botao.dataset.destino;

        switch (destino) {
            case 'inicio':
            case 'ferramentas':
                mostrarSecao('secao-inicio', 'Ferramentas Financeiras e do Cotidiano');
                break;
            case 'sobre':
                mostrarSecao('secao-sobre', 'Sobre a Central de Utilidades');
                break;
        }
    });
});

document.querySelectorAll('.btn-abrir').forEach((botao) => {
    botao.addEventListener('click', () => {
        const ferramenta = botao.dataset.ferramenta;

        switch (ferramenta) {
            case 'descontos':
                mostrarSecao('ferramenta-descontos', 'Calculadora de Descontos');
                break;
            case 'parcelas':
                mostrarSecao('ferramenta-parcelas', 'Calculadora de Parcelas');
                break;
            case 'investimentos':
                mostrarSecao('ferramenta-investimentos', 'Simulador de Investimentos');
                break;
            case 'despesas':
                mostrarSecao('ferramenta-despesas', 'Divisor de Despesas');
                break;
        }
    });
});

// ==========================================
// 1. CALCULADORA DE DESCONTOS
// ==========================================
function calcularPrecoFinal(precoOriginal, percentualDesconto) {
    const valorDesconto = precoOriginal * (percentualDesconto / 100);
    return precoOriginal - valorDesconto;
}

const formDescontos = document.getElementById('form-descontos');
if (formDescontos) {
    formDescontos.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const precoOriginal = Number(document.getElementById('desc-preco').value);
        const percentualDesconto = Number(document.getElementById('desc-percentual').value);
        const campoErro = document.getElementById('erro-descontos');

        if (isNaN(precoOriginal) || precoOriginal <= 0) {
            campoErro.textContent = 'Informe um preço original maior que zero.';
            return;
        }

        if (isNaN(percentualDesconto) || percentualDesconto < 0 || percentualDesconto > 100) {
            campoErro.textContent = 'Informe um percentual de desconto entre 0% e 100%.';
            return;
        }

        campoErro.textContent = '';

        const precoFinal = calcularPrecoFinal(precoOriginal, percentualDesconto);
        const valorEconomizado = precoOriginal - precoFinal;

        document.getElementById('res-desc-original').textContent = formatarMoeda(precoOriginal);
        document.getElementById('res-desc-label').textContent = `Desconto (${percentualDesconto}%):`;
        document.getElementById('res-desc-economia').textContent = formatarMoeda(valorEconomizado);
        document.getElementById('res-desc-final').textContent = formatarMoeda(precoFinal);
    });
}

// ==========================================
// 2. CALCULADORA DE PARCELAS
// ==========================================
function calcularValorParcela(valorTotal, quantidadeParcelas) {
    return valorTotal / quantidadeParcelas;
}

const formParcelas = document.getElementById('form-parcelas');
if (formParcelas) {
    formParcelas.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const valorTotal = Number(document.getElementById('parc-valor').value);
        const qtdParcelas = Number(document.getElementById('parc-qtd').value);
        const campoErro = document.getElementById('erro-parcelas');

        if (isNaN(valorTotal) || valorTotal <= 0) {
            campoErro.textContent = 'Informe um valor total maior que zero.';
            return;
        }

        if (!Number.isInteger(qtdParcelas) || qtdParcelas < 1) {
            campoErro.textContent = 'Informe uma quantidade inteira de parcelas maior ou igual a 1.';
            return;
        }

        campoErro.textContent = '';

        const valorParcela = calcularValorParcela(valorTotal, qtdParcelas);

        document.getElementById('res-parc-total').textContent = formatarMoeda(valorTotal);
        document.getElementById('res-parc-qtd').textContent = `${qtdParcelas}x`;
        document.getElementById('res-parc-valor').textContent = formatarMoeda(valorParcela);
    });
}

// ==========================================
// 3. SIMULADOR DE INVESTIMENTOS
// ==========================================
const formInvestimentos = document.getElementById('form-investimentos');
if (formInvestimentos) {
    formInvestimentos.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const valorInicial = Number(document.getElementById('inv-inicial').value);
        const aporteMensal = Number(document.getElementById('inv-aporte').value);
        const taxaPercentual = Number(document.getElementById('inv-taxa').value);
        const meses = Number(document.getElementById('inv-meses').value);
        const campoErro = document.getElementById('erro-investimentos');

        if (isNaN(valorInicial) || valorInicial < 0) {
            campoErro.textContent = 'Informe um investimento inicial maior ou igual a zero.';
            return;
        }

        if (isNaN(aporteMensal) || aporteMensal < 0) {
            campoErro.textContent = 'Informe um aporte mensal maior ou igual a zero.';
            return;
        }

        if (isNaN(taxaPercentual)) {
            campoErro.textContent = 'Informe uma taxa de rendimento mensal válida.';
            return;
        }

        if (!Number.isInteger(meses) || meses < 1) {
            campoErro.textContent = 'Informe um período inteiro de meses maior ou igual a 1.';
            return;
        }

        campoErro.textContent = '';

        const taxaDecimal = taxaPercentual / 100;
        let saldo = valorInicial;

        for (let mes = 1; mes <= meses; mes++) {
            saldo = saldo * (1 + taxaDecimal);
            saldo += aporteMensal;
        }

        const totalInvestido = valorInicial + aporteMensal * meses;
        const rendimentoObtido = saldo - totalInvestido;

        document.getElementById('res-inv-saldo').textContent = formatarMoeda(saldo);
        document.getElementById('res-inv-investido').textContent = formatarMoeda(totalInvestido);
        document.getElementById('res-inv-rendimento').textContent = formatarMoeda(rendimentoObtido);
        document.getElementById('res-inv-resumo').innerHTML =
            `Investimento inicial: <strong>${formatarMoeda(valorInicial)}</strong><br>` +
            `Aportes (${meses} meses): <strong>${formatarMoeda(aporteMensal * meses)}</strong><br>` +
            `Taxa de rendimento: <strong>${taxaPercentual.toFixed(2).replace('.', ',')}% ao mês</strong>`;
    });
}

// ==========================================
// 4. DIVISOR DE DESPESAS (ARRAYS + OBJETOS + DOM)
// ==========================================
const despesasLista = [];

const formAdicionarDespesa = document.getElementById('form-adicionar-despesa');
const inputDescricao = document.getElementById('desp-descricao');
const inputValorDespesa = document.getElementById('desp-valor');
const inputPessoas = document.getElementById('desp-pessoas');
const erroDespesas = document.getElementById('erro-despesas');

function somarDespesas(lista) {
    let total = 0;
    for (let i = 0; i < lista.length; i++) {
        total += lista[i].valor;
    }
    return total;
}

function removerDespesa(indice) {
    despesasLista.splice(indice, 1);
    atualizarInterfaceDespesas();
}

function atualizarInterfaceDespesas() {
    const ulLista = document.getElementById('lista-despesas');
    const ulDetalhamento = document.getElementById('res-desp-detalhamento');
    const contador = document.getElementById('contador-despesas');

    if (!ulLista || !ulDetalhamento || !contador || !inputPessoas) return;

    ulLista.innerHTML = '';
    ulDetalhamento.innerHTML = '';

    contador.textContent = despesasLista.length === 1
        ? '1 item'
        : `${despesasLista.length} itens`;

    if (despesasLista.length === 0) {
        ulLista.innerHTML = '<li class="lista-vazia">Nenhuma despesa cadastrada ainda.</li>';
        ulDetalhamento.innerHTML = '<li>Nenhuma despesa incluída.</li>';
    } else {
        despesasLista.forEach((despesa, indice) => {
            const li = document.createElement('li');

            const spanDesc = document.createElement('span');
            spanDesc.textContent = despesa.descricao;

            const divDireita = document.createElement('div');
            divDireita.className = 'item-direita';

            const strongValor = document.createElement('strong');
            strongValor.textContent = formatarMoeda(despesa.valor);

            const btnRemover = document.createElement('button');
            btnRemover.type = 'button';
            btnRemover.className = 'btn-remover';
            btnRemover.textContent = 'Remover';
            btnRemover.addEventListener('click', () => removerDespesa(indice));

            divDireita.appendChild(strongValor);
            divDireita.appendChild(btnRemover);
            li.appendChild(spanDesc);
            li.appendChild(divDireita);
            ulLista.appendChild(li);

            const liDetalhe = document.createElement('li');
            liDetalhe.textContent = `${despesa.descricao}: ${formatarMoeda(despesa.valor)}`;
            ulDetalhamento.appendChild(liDetalhe);
        });
    }

    const total = somarDespesas(despesasLista);
    const qtdPessoas = Number(inputPessoas.value);

    document.getElementById('res-desp-total').textContent = formatarMoeda(total);

    if (!Number.isInteger(qtdPessoas) || qtdPessoas < 1) {
        if (erroDespesas) {
            erroDespesas.textContent = 'Informe uma quantidade inteira de pessoas maior ou igual a 1.';
        }
        document.getElementById('res-desp-pessoas').textContent = '-';
        document.getElementById('res-desp-por-pessoa').textContent = formatarMoeda(0);
        return;
    }

    if (erroDespesas) {
        erroDespesas.textContent = '';
    }
    const valorPorPessoa = total / qtdPessoas;

    document.getElementById('res-desp-pessoas').textContent = String(qtdPessoas);
    document.getElementById('res-desp-por-pessoa').textContent = formatarMoeda(valorPorPessoa);
}

if (formAdicionarDespesa) {
    formAdicionarDespesa.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const descricao = inputDescricao.value.trim();
        const valor = Number(inputValorDespesa.value);

        if (descricao === '') {
            erroDespesas.textContent = 'Informe a descrição da despesa.';
            inputDescricao.focus();
            return;
        }

        if (isNaN(valor) || valor <= 0) {
            erroDespesas.textContent = 'Informe um valor maior que zero para a despesa.';
            inputValorDespesa.focus();
            return;
        }

        erroDespesas.textContent = '';

        despesasLista.push({
            descricao: descricao,
            valor: valor
        });

        inputDescricao.value = '';
        inputValorDespesa.value = '';
        inputDescricao.focus();

        atualizarInterfaceDespesas();
    });
}

if (inputPessoas) {
    inputPessoas.addEventListener('input', () => {
        atualizarInterfaceDespesas();
    });
}
