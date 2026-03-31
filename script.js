alert("JS conectado");
let vendas = []
let editando = -1

function salvar() {
  let produto = document.getElementById("produto").value
  let quantidade = document.getElementById("quantidade").value
  let preco = document.getElementById("preco").value
  
  let venda = {
    produto,
    quantidade,
    preco
  }
  
  if (editando === -1) {
    vendas.push(venda)
  } else {
    vendas[editando] = venda
    editando = -1
  }

  mostrar()
}

function mostrar() {
  let lista = document.getElementById("lista")
  lista.innerHTML = ""

  for (let i = 0; i < vendas.length; i++) {
    lista.innerHTML += "<li>" 
    + vendas[i].produto + " - " 
    + vendas[i].quantidade + " - " 
    + vendas[i].preco + 
    " <button onclick=\"editar(" + i + ")\">Editar</button>" +
    " <button onclick=\"deletar(" + i + ")\">Excluir</button>" +
    "</li>"
  }
}

function deletar(index) {
  vendas.splice(index, 1)
  mostrar()
}

function editar(index) {
  let venda = vendas[index]

  console.log("VALOR:", venda)

  document.getElementById("produto").value = venda.produto
  document.getElementById("quantidade").value = venda.quantidade
  document.getElementById("preco").value = venda.preco

  console.log("INPUT PRODUTO:", document.getElementById("produto"))

  editando = index
}