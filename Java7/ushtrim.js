function llogaritPagen(oret, PagesaPerOre){
const pagaTotale = oret * PagesaPerOre;
return pagaTotale;

}

const paga40Ore = llogaritPagen(40, 8);
const paga25Ore = llogaritPagen(25, 10);

console.log("Paga per 40 ore ", paga40Ore);
console.log("Paga per 25 ore ",paga25Ore );
