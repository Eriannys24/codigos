const tamanhoPainel=20;
const velocidadeMs=50;
const painel=document.getElementById('painel');
let intervalo=null;
let posicaoAtual=0;
let direcao=1;
for (let i=0; i <tamanhoPainel; i++) {
  const divLuz = document.createElement('div');
  divLuz.classList.add('Luz');
  painel.appendChild(divLuz);}
  const ListaDeLuzes= document.querySelectorAll('.Luz');
  function animar () {
    ListaDeLuzes.forEach(luz=>luz.classList.remove('ativa));
ListaDeLuzes[posicaoAtual].classList.add('ativa');
posicaoAtual +=direcao;
    if(posicaoAtual===tamanhoPainel-1|| posicaoAtual===0) {direcao*=-1;}}
function iniciarAnimacao (){
  clearInterval(intervalo);
  intervalo= set interval(animar,velocidadeMs);}
function pararAnimacao(){
  clearInterval(intervalo);
  intervalo=null;}
