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