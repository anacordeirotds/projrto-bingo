const numero = Array.from({length: 10}, (_,i) =>i+1);
const sorteados = [];

function sortear(){
    if(numeros.length === 0){
        if('todos os numeros sorteados');
        return;
    }
    const i = Math.floor(Math.random()* numero.length);
    const n = numero.splice(i,1)[0];
    sorteados.push(n);
    document.getElementById('bola').textContent = n;
    document.getElementById('numeros').textContent="numeros soreteados: " + sorteados.join(", ");
}