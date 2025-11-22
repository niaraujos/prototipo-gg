const canvas = document.querySelector('#tela');
const ctx = canvas.getContext('2d');
let currentColor = '#000000';

function desenhar() {
  ctx.font = '400px FonteTracejada';
  ctx.fillStyle = '#cda4e9ff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillText(caractereInicial, canvas.width / 2, canvas.height / 2);
}
// função que cria e carrega a fonte manualmente no JS
const fonteEscolar = new FontFace('FonteTracejada', 'url(Sugar.ttf)');

fonteEscolar
  .load()
  .then(function (fonteCarregada) {
    //  Adiciona a fonte ao documento
    document.fonts.add(fonteCarregada);
    document.fonts.ready.then(() => {
      desenhar();
    });

    // desenha a letra tracejada
  })
  .catch(function (erro) {
    console.error('Erro ao carregar a fonte:', erro);
  });

// Adiciona eventos aos elementos que permitem escolher a cor.
document.querySelectorAll('.coresArea .color').forEach((item) => {
  item.addEventListener('click', colorChoise);
});

// Função que lida com a troca de cor quando o usuário seleciona uma nova.
function colorChoise(e) {
  let color = e.target.getAttribute('data-color'); // Obtém a cor do elemento clicado.
  currentColor = color; // Atualiza a cor

  //Remove o active de uma class e add em outra
  document.querySelector('.color.active').classList.remove('active');
  e.target.classList.add('active');
}

//Limpar a tela
document.querySelector('#clear').addEventListener('click', clearScreen);

function clearScreen() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  desenhar();
}

//Desenhar
let drawing = false;
// Função chamada quando o usuário começa a desenhar.
function startDraw(e) {
  e.preventDefault();
  drawing = true;
  draw(e);
}
// Função que para o desenho quando o usuário solta o botão do mouse.
function endDraw() {
  drawing = false;
  ctx.beginPath();
}
// Função que desenha quando o usuário move o mouse com o botão pressionado.
function draw(e) {
  if (!drawing) return;
  e.preventDefault();

  const rect = canvas.getBoundingClientRect();
  const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
  const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;

  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = currentColor;

  ctx.lineTo(x, y);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y);
}

// Adiciona eventos ao canvas para iniciar, continuar e parar o desenho.

// mouse
canvas.addEventListener('mousedown', startDraw);
canvas.addEventListener('mouseup', endDraw);
canvas.addEventListener('mousemove', draw);

// touch (mobile)
canvas.addEventListener('touchstart', startDraw, { passive: false });
canvas.addEventListener('touchend', endDraw);
canvas.addEventListener('touchmove', draw, { passive: false });
