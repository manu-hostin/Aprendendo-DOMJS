// Trocar nome
const nome_input = document.getElementById("nome-input");
const cartao_nome = document.getElementById("cartao-nome");

nome_input.addEventListener('input', function () {
    cartao_nome.textContent = nome_input.value;
});


// Trocar cor cartão
const cartaoFundo = document.getElementById("cartao");

const btnAzul = document.getElementById("btn-azul");
const btnVerde = document.getElementById("btn-verde");

btnAzul.addEventListener('click', function(){
    cartaoFundo.classList.remove('fundo-verde');
    cartaoFundo.classList.add('fundo-azul');
});

btnVerde.addEventListener('click', function(){
    cartaoFundo.classList.remove('fundo-azul');
    cartaoFundo.classList.add('fundo-verde');
});


// Trocar fonte
const btnFonte = document.getElementById("btn-fonte");
btnFonte.addEventListener('click', function() {
    cartaoFundo.classList.toggle('fonte-alternativa');
});

// Mudar Ícone
const cartaoImg = document.getElementById("cartao-img");
const imagemSelect  = document.getElementById("imagem-select");

imagemSelect.addEventListener('change', function(){
    const icone = imagemSelect.value;

    cartaoImg.setAttribute('src', icone);
})

// Adicionar habilidade
const habilidadeInput = document.getElementById('habilidade-input');
const btnAdd = document.getElementById('btn-adicionar');
const lista = document.getElementById('lista-habilidades');

btnAdd.addEventListener('click', function(){
    const li = document.createElement('li');

    li.textContent = habilidadeInput.value;
    lista.appendChild(li);
})
