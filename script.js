// Seleção de produtos
const botoesProduto = document.querySelectorAll(".select-product");
const carrinhoLateral = document.getElementById("carrinho-lateral");
const abrirCarrinhoBtn = document.getElementById("abrir-carrinho");
const fecharCarrinhoBtn = document.getElementById("fechar-carrinho");
const itensCarrinhoDiv = document.getElementById("itens-carrinho-lateral");
const totalCarrinhoSpan = document.getElementById("total-carrinho");
const finalizarLateral = document.getElementById("finalizar-lateral");

let carrinho = [];

botoesProduto.forEach(botao => {
  botao.addEventListener("click", () => {
    const card = botao.parentElement;
    const nomeProduto = card.querySelector("h4").innerText;
    const precoProduto = parseFloat(card.dataset.preco);
    sessionStorage.setItem("produtoSelecionado", JSON.stringify({ nome: nomeProduto, preco: precoProduto }));
    alert(`Você selecionou: ${nomeProduto}. Agora personalize seu pedido!`);
    document.getElementById("pedido").scrollIntoView({ behavior: "smooth" });
  });
});

// Função para mostrar popup
function mostrarPopup(mensagem) {
  let popup = document.createElement("div");
  popup.className = "popup";
  popup.innerText = mensagem;
  document.body.appendChild(popup);
  popup.style.display = "block";
  setTimeout(() => {
    popup.remove();
  }, 2000);
}

// Adicionar ao carrinho (modificado)
document.getElementById("form-pedido").addEventListener("submit", e => {
  e.preventDefault();
  const produto = JSON.parse(sessionStorage.getItem("produtoSelecionado"));
  if (!produto) return alert("Selecione um produto primeiro!");

  const acompanhamento = document.getElementById("acompanhamento").value;
  const molho = document.getElementById("molho").value;
  const bebida = document.getElementById("bebida").value || "Nenhuma";

  if (!acompanhamento || !molho) return alert("Selecione acompanhamento e molho!");

  const item = { nome: produto.nome, preco: produto.preco, acompanhamento, molho, bebida };
  carrinho.push(item);
  atualizarCarrinho();
  e.target.reset();
  abrirCarrinho();
  mostrarPopup(`✅ ${produto.nome} adicionado ao carrinho!`);
});


// Atualiza carrinho lateral
function atualizarCarrinho() {
  itensCarrinhoDiv.innerHTML = "";
  if (carrinho.length === 0) {
    itensCarrinhoDiv.innerHTML = "<p>Nenhum item adicionado ainda.</p>";
    totalCarrinhoSpan.innerText = "0.00";
    return;
  }

  let total = 0;
  carrinho.forEach((item, index) => {
    total += item.preco;
    const p = document.createElement("p");
    p.innerText = `${item.nome} - ${item.acompanhamento} - ${item.molho} - ${item.bebida} | €${item.preco.toFixed(2)}`;
    itensCarrinhoDiv.appendChild(p);
  });
  totalCarrinhoSpan.innerText = total.toFixed(2);
}

// Abrir / Fechar carrinho
function abrirCarrinho() { carrinhoLateral.classList.add("aberto"); }
function fecharCarrinho() { carrinhoLateral.classList.remove("aberto"); }

abrirCarrinhoBtn.addEventListener("click", abrirCarrinho);
fecharCarrinhoBtn.addEventListener("click", fecharCarrinho);

// Finalizar pedido
finalizarLateral.addEventListener("click", () => {
  if (carrinho.length === 0) return alert("Adicione itens ao carrinho antes de finalizar!");
  alert("Pedido finalizado! Obrigado por pedir no Canada Chicken 🍗");
  carrinho = [];
  atualizarCarrinho();
  fecharCarrinho();
});
