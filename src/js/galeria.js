const imagens = document.querySelectorAll(".grid-galeria img");

const modal = document.getElementById("modal-imagem");
const modalImg = document.getElementById("img-grande");

const fechar = document.querySelector(".fechar");

const setaEsquerda = document.querySelector(".esquerda");
const setaDireita = document.querySelector(".direita");

let imagemAtual = 0;

imagens.forEach(function(img, index){

img.addEventListener("click", function(){

modal.style.display = "flex";
modalImg.src = img.src;

imagemAtual = index;

});

});

fechar.onclick = function(){
modal.style.display = "none";
}

modal.onclick = function(e){

if(e.target === modal){
modal.style.display = "none";
}

}

setaDireita.onclick = function(){

imagemAtual++;

if(imagemAtual >= imagens.length){
imagemAtual = 0;
}

modalImg.src = imagens[imagemAtual].src;

}

setaEsquerda.onclick = function(){

imagemAtual--;

if(imagemAtual < 0){
imagemAtual = imagens.length - 1;
}

modalImg.src = imagens[imagemAtual].src;

}