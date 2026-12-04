const display = document.getElementById("display");
const listaHistorico = document.getElementById("listaHistorico");
const temaBtn = document.getElementById("temaBtn");

function adicionar(valor) {
  display.value += valor;
}

function limpar() {
  display.value = "";
}

function apagar() {
  display.value = display.value.slice(0, -1);
}

function calcular() {
  try {
    const expressao = display.value;
    const resultado = eval(expressao)

    display.value = resultado;
    
    adicionarHistorico(`${expressao} = ${resultado}`);

  } catch {
    display.value = "Erro";
  }
}

function adicionarHistorico(conta){
  const item = document.createElement("li");

  item.textContent = conta;

  listaHistorico.prepend(item);
}

//SUPORTE AO TECLADO

document.addEventListener("keydown", (event) => {
  const tecla = event.key;

  if (!isNaN(tecla) || "+-*/,".includes(tecla)){
    adicionar(tecla);
  }
   if (tecla === "Enter") {
    calcular();
  }

  if (tecla === "Backspace") {
    apagar();
  }

  if (tecla === "Escape") {
    limpar();
  }
});

//MODO CLARO/ESCURO

temaBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")){
    temaBtn.textContent = "☀";
  } else{
    temaBtn.textContent = "🌙";
  }
});
