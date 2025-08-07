const url = "http://localhost:3001/fotos";

const carrossel = document.getElementById("carrossel");
const legenda = document.getElementById("legenda");
const botaoAnterior = document.getElementById("botao-anterior");
const botaoProximo = document.getElementById("botao-proximo");

let indiceAtual = 0;
let listaFotos = [];
let intervalo;

async function carregarFotos() {
  try {
    const resposta = await fetch(url);
    listaFotos = await resposta.json();

    listaFotos.forEach(foto => {
      const imagem = document.createElement("img");
      imagem.src = foto.imagem;
      imagem.alt = foto.legenda;
      carrossel.appendChild(imagem);
    });

    atualizarLegenda();
    iniciarAutoSlide();
  } catch (erro) {
    console.error("Erro ao carregar fotos:", erro);
  }
}

function atualizarLegenda() {
  const atual = listaFotos[indiceAtual];
  legenda.textContent = `${atual.legenda} - ${atual.data}`;
}

function mostrarSlide(indice) {
  const deslocamento = indice * carrossel.offsetWidth;
  carrossel.style.transform = `translateX(-${deslocamento}px)`;
  atualizarLegenda();
}

function slideAnterior() {
  indiceAtual = (indiceAtual - 1 + listaFotos.length) % listaFotos.length;
  mostrarSlide(indiceAtual);
  reiniciarAutoSlide();
}

function slideProximo() {
  indiceAtual = (indiceAtual + 1) % listaFotos.length;
  mostrarSlide(indiceAtual);
  reiniciarAutoSlide();
}

function iniciarAutoSlide() {
  intervalo = setInterval(slideProximo, 5000);
}

function reiniciarAutoSlide() {
  clearInterval(intervalo);
  iniciarAutoSlide();
}

botaoAnterior.addEventListener("click", slideAnterior);
botaoProximo.addEventListener("click", slideProximo);

carregarFotos();
