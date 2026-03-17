async function converter() {

    const reais = document.getElementById("valorReais").value;
    const campoDescricao = document.getElementById("resultado");
    const chave = "634422bb6768d055e48d71b1";
    const url = `https://v6.exchangerate-api.com/v6/${chave}/latest/BRL`;
    try {

        const resposta = await fetch(url);
        const dados = await resposta.json();
        if (dados.result === "success") {
            const cotacao = dados.conversion_rates.USD;
            const total = reais * cotacao;
            campoDescricao.innerHTML = "Em Dólar: $ " + total.toFixed(2);
        } else {

            campoDescricao.innerHTML = "Erro: Chave inválida!";
        }

    } catch (erro) {
        campoDescricao.innerHTML = "Erro: Sem conexão com a internet!";
    }
}