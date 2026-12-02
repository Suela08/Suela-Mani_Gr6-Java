function llogaritPagen(oret, PagesaPerOre){
    const pagaTotale = oret * PagesaPerOre;
    return pagaTotale
}
 const paga40Ore = llogaritPagen(40, 8);
const paga25Ore = llogaritPagen(25, 10);

console.log("Paga për 40 orë (8 €/orë):", paga40Ore + " €"); // 320 €
console.log("Paga për 25 orë (10 €/orë):", paga25Ore + " €"); // 250 €






const llogaritCmimin = (cmimi, zbritja) => {
  const shumaZbritjes = cmimi * (zbritja / 100);
  const cmimiFinal = cmimi - shumaZbritjes;
  return cmimiFinal;
};


const testi1 = llogaritCmimin(120, 15);
const testi2 = llogaritCmimin(80, 20);

console.log("Çmimi 120 € me 15% zbritje:", testi1 + " €"); 
console.log("Çmimi 80 € me 20% zbritje:", testi2 + " €");  

