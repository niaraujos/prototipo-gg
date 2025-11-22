const containerNumeros = document.querySelector('#btn-numeros');
const containerLetrasMaiusculas = document.querySelector('#btn-maiusculas');
const containerLetrasMinusculas = document.querySelector('#btn-minusculas');

let dadosCaracteres = [];
let dadosNumeros = [];
let caractereInicial = '';

async function renderDados() {
  try {
    //busca o json externo
    const resposta = await fetch('dados.json');
    // Converte o arquivo para JavaScript
    const dados = await resposta.json();
    // Salva os dados no nosso array
    dadosCaracteres = dados;

    if (dadosCaracteres.length > 0) {
      caractereInicial = '';
      gerarBotoes();

      clearScreen();
    }
  } catch (erro) {
    console.error('Erro ao carregar o JSON:', erro);
    alert('Erro ao carregar dados.');
  }
}
renderDados();

//renderizando os botoes no html
function gerarBotoes() {
  containerLetrasMaiusculas.innerHTML = '';
  containerLetrasMinusculas.innerHTML = '';
  containerNumeros.innerHTML = '';

  dadosCaracteres.forEach((dado) => {
    const btn = document.createElement('button');
    btn.innerText = dado.conteudo;

    btn.classList.add('btn-click');

    btn.addEventListener('click', () => {
      caractereInicial = dado.conteudo;
      clearScreen();

      document
        .querySelectorAll('btn-click')
        .forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });

    if (dado.tipo === 'letraMaiuscula') {
      btn.classList.add('btn-maiuscula');
      containerLetrasMaiusculas.appendChild(btn);
    } else if (dado.tipo === 'letraMinuscula') {
      btn.classList.add('btn-minuscula');
      containerLetrasMinusculas.appendChild(btn);
    } else if (dado.tipo === 'numero') {
      btn.classList.add('btn-numero');
      containerNumeros.appendChild(btn);
    }
  });
}
