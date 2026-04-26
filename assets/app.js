function criarCartao(categoria, pergunta, resposta) {
    let container = document.getElementById('container');
    let cartao = document.createElement('article');
    cartao.className = 'cartao';

    cartao.innerHTML = `<p>${pergunta}</p>`;

    let mostrandoResposta = false;

    cartao.addEventListener('click', () => {
        mostrandoResposta = !mostrandoResposta;
        

        if (mostrandoResposta) {
            cartao.innerHTML = `<p>${resposta}</p>`;
            cartao.classList.add('respondido');
        } else {
            cartao.innerHTML = `<p>${pergunta}</p>`;
            cartao.classList.remove('respondido');
        }
    });

    container.appendChild(cartao);
}