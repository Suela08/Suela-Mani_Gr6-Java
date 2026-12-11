const titulli = document.getElementById("titulli");
const paragrafi = document.getElementById("p01");

titulli.textContent = "Syllabusi i Webit - Java 7";
titulli.style.color = "blue";

paragrafi.textContent = "Ky paragraf u ndryshua me JavaScript.";
paragrafi.style.backgroundColor = "yellow";





const iPari = document.querySelector(".listTek");
iPari.textContent = "Bazat e HTML";


const iFundit = document.querySelector("li:last-child");
iFundit.style.color = "red";


const teGjitha = document.querySelectorAll(".listTek");
teGjitha.forEach((element) => {
  element.style.fontWeight = "bold";
});



const lista = document.getElementById("syllLenda");
const prindi = lista.parentNode;

console.log(prindi.id); 

prindi.style.border = "2px solid blue";
lista.setAttribute("title", "Lista e lendeve");


const kontenti = document.getElementById("kontenti");
const paragrafiRi = document.createElement("p");

paragrafiRi.textContent = "Ky paragraf u krijua me JavaScript";
paragrafiRi.setAttribute("id", "pRi");
paragrafiRi.style.backgroundColor = "lightgreen";

kontenti.appendChild(paragrafiRi);



const paragrafi = document.getElementById("p01");
paragrafi.parentNode.removeChild(paragrafi);


const lista = document.getElementById("syllLenda");
lista.removeChild(lista.lastElementChild);

const liRi = document.createElement("li");
liRi.textContent = "Python";
lista.appendChild(liRi);



const kontenti = document.getElementById("kontenti");
const btnKuq = document.getElementById("btnKuq");
const btnBlu = document.getElementById("btnBlu");
const btnGjelber = document.getElementById("btnGjelber");
const btnReset = document.getElementById("btnReset");

function ngjyros(ngjyra) {
  kontenti.style.backgroundColor = ngjyra;
}

btnKuq.addEventListener("click", function () {
  ngjyros("lightcoral");
});

btnBlu.addEventListener("click", function () {
  ngjyros("lightblue");
});

btnGjelber.addEventListener("click", function () {
  ngjyros("lightgreen");
});

btnReset.addEventListener("click", function () {
  ngjyros("");
});



const elementetELister = document.querySelectorAll(".listTek");

elementetELister.forEach((item) => {
  item.addEventListener("mouseenter", function () {
    item.classList.add("theksuar");
  });

  item.addEventListener("mouseleave", function () {
    item.classList.remove("theksuar");
  });
});



const inputTitulli = document.getElementById("titulliRi");
const titulli = document.getElementById("titulli");
const mbetur = document.getElementById("mbetur");

const maxKaraktere = 20;
const titulliFillestar = titulli.textContent;

inputTitulli.addEventListener("input", function () {
  const vlera = inputTitulli.value;

  
  titulli.textContent = vlera.trim() === "" ? titulliFillestar : vlera;

 
  const x = maxKaraktere - vlera.length;
  mbetur.textContent = `Mbeten ${x} karaktere`;
  mbetur.style.color = x < 5 ? "red" : "";
});


