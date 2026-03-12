// pegar elementos da tela
const busca = document.getElementById("busca");
const resultados = document.getElementById("resultados");


// função que cria os cards das doenças
function render(lista){

resultados.innerHTML = "";

lista.forEach(function(d){

const card = document.createElement("div");

card.className = "card";

card.innerHTML = `
<h2>${d.nome}</h2>

<p>
<b>Precaução:</b>
<span class="tag ${d.tipo}">
${d.precaucao}
</span>
</p>

<p>
<b>EPIs:</b> ${d.epis.join(", ")}
</p>
`;

resultados.appendChild(card);

});

}


// evento da busca
busca.addEventListener("input", function(){

const termo = normalizarTexto(busca.value);

const filtrado = doencas.filter(function(d){

const nome = normalizarTexto(d.nome);

const sinonimos = d.sinonimos.map(function(s){
return normalizarTexto(s);
});

return nome.includes(termo) ||
sinonimos.some(function(s){
return s.includes(termo);
});

});

render(filtrado);

});


// mostrar lista inicial
render(doencas);



// REGISTRAR SERVICE WORKER
if("serviceWorker" in navigator){

navigator.serviceWorker.register("service-worker.js")
.then(function(){
console.log("Service Worker registrado");
})
.catch(function(err){
console.log("Erro no Service Worker:", err);
});

}



// BOTÃO INSTALAR APP
let deferredPrompt;

window.addEventListener("beforeinstallprompt", function(e){

e.preventDefault();

deferredPrompt = e;

const btn = document.getElementById("instalarBtn");

if(btn){

btn.style.display = "inline-block";

btn.addEventListener("click", function(){

if(deferredPrompt){

deferredPrompt.prompt();

deferredPrompt.userChoice.then(function(){

deferredPrompt = null;

});

}

});

}

});
