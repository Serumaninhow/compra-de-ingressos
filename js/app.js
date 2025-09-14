let acentos = new Map();
acentos.set('inferior', 400);
acentos.set('superior', 200);
acentos.set('pista', 100);

function atualiza(){
    let elemento;
    for(let [chave, valor] of acentos){
        elemento = document.getElementById(`qtd-${chave}`);
        elemento.textContent = valor;
    }
}

function comprar(){
    let cadeira = document.getElementById("tipo-ingresso");
    let qtd = document.getElementById("qtd").value;
    let disponivel = acentos.get(cadeira.value);

    if(!(isNaN(qtd)) && qtd >= 1 && qtd <= disponivel){
        acentos.set(cadeira.value, acentos.get(cadeira.value) - qtd);
        atualiza();
    }else{
        alert("Valor inválido, Jonho!!!");
        document.getElementById("qtd").value = '';
    }
}
atualiza();