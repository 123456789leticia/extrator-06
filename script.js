const botaoMostraPalavras = document.querySelector("#botao-palavrachave");
botaoMostraPalavras.addEventListener("click" , MostraPalavrasChave);
function MostraPalavrasChave(){
const texto = document.querySelector("#entrada-de-texto").value;
const campoResultado = document.querySelector("#resultado-palavrachave");
campoResultado.textContent = texto;
const palavrasChave = processaTexto(texto);
campoResultado.textContent = palavras.join(" , ");
}
function processaTexto(texto){
    let palavras = texto.split(/\P{L}+/u);
    const frequencias = contaFrequencias (palavras);
    let ordenadas = Object.keys (frequencias).sort(ordenaPalavra);
    function ordenaPalavra (p1,p2){
        let palavras
        for (let i in palavras){
            palavras [i]= palavras [i]. toLowerCase();
        }
    return frequencias [p1] - frequencias [p2];
    }
    return ordenadas.slice (0,10);
}
    function contaFrequencias(palavras){
        let frequencias = {};
        for (let i of palavras){
            frequencias [i] = 0;
    
            for (let j of palavras){
                if ( i == j){
                    frequencias[i]++;
                }
            }
        }   
    
console.log(frequencias);
    return palavras;
}

