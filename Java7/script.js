function llogaritPagen(oret, PagesaPerOre){
    const pagaTotale = oret * PagesaPerOre;
    return pagaTotale
}
 const paga40Ore = llogaritPagen(40, 8);
const paga25Ore = llogaritPagen(25, 10);

console.log("Paga për 40 orë (8 €/orë):", paga40Ore + " €"); // 320 €
console.log("Paga për 25 orë (10 €/orë):", paga25Ore + " €"); // 250 €








