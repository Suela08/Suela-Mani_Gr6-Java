function llogaritPagen(oret, PagesaPerOre){
    const pagaTotale = oret * PagesaPerOre;
    return pagaTotale
}
 const paga40Ore = llogaritPagen(40, 8);
const paga25Ore = llogaritPagen(25, 10);

console.log("Paga për 40 orë (8 €/orë):", paga40Ore + " €"); 
console.log("Paga për 25 orë (10 €/orë):", paga25Ore + " €"); 






const llogaritCmimin = (cmimi, zbritja) => {
  const shumaZbritjes = cmimi * (zbritja / 100);
  const cmimiFinal = cmimi - shumaZbritjes;
  return cmimiFinal;
};


const testi1 = llogaritCmimin(120, 15);
const testi2 = llogaritCmimin(80, 20);

console.log("Çmimi 120 € me 15% zbritje:", testi1 + " €"); 
console.log("Çmimi 80 € me 20% zbritje:", testi2 + " €");  




function llogarit(a, b, veprimi) {
  return veprimi(a, b);
}

const mbledhje = (a, b) => a + b;
const shumezim = (a, b) => a * b;

console.log("Detyra 3 - Mbledhja (12 + 4):", llogarit(12, 4, mbledhje)); 
console.log("Detyra 3 - Shumëzimi (12 * 4):", llogarit(12, 4, shumezim)); 







const kurset = ["HTML", "CSS", "JavaScript"];

kurset.push("PHP");
kurset.unshift("Git");

kurset.pop();
kurset.shift();

console.log("Detyra 4 - Lista përfundimtare:", kurset); 
console.log("Detyra 4 - Gjatësia:", kurset.length); 
console.log("Detyra 4 - Përmban CSS:", kurset.includes("CSS")); 




const cmimet = [20, 45, 100, 150, 80];

const cmimetERritura = cmimet.map((cmimi) => cmimi * 1.1);

console.log("Detyra 5 - Lista origjinale:", cmimet); 
console.log("Detyra 5 - Lista e rritur me 10%:", cmimetERritura);




const numrat = [12, 5, 28, 9, 34, 17, 40, 3];

const numratCift = numrat.filter((n) => n % 2 === 0);
const meTeMedhenjSe15 = numrat.filter((n) => n > 15);

console.log("Detyra 6 - Numrat çift:", numratCift, "| Numri i elementeve:", numratCift.length);
console.log("Detyra 6 - Më të mëdhenj se 15:", meTeMedhenjSe15, "| Numri i elementeve:", meTeMedhenjSe15.length); 




const shpenzimet = [25, 40, 15, 60, 30, 10, 20];

const shumaTotale = shpenzimet.reduce((acc, vlera) => acc + vlera, 0);
const mesatarjaDitore = shumaTotale / shpenzimet.length;
const mbiMesataren = shpenzimet.filter((shpenzim) => shpenzim > mesatarjaDitore);

console.log("Detyra 7 - Shuma totale:", shumaTotale + " €"); 
console.log("Detyra 7 - Mesatarja ditore:", mesatarjaDitore.toFixed(2) + " €");
console.log("Detyra 7 - Shpenzimet mbi mesataren:", mbiMesataren); 



const piket = [35, 48, 60, 75, 82, 90, 50];

const piketMbi50 = piket.filter((pike) => pike >= 50);
const piketMeBonus = piketMbi50.map((pike) => pike + 5);
const shumaPasBonusit = piketMeBonus.reduce((acc, pike) => acc + pike, 0);

console.log("Detyra 8 - Pikët >= 50:", piketMbi50); 
console.log("Detyra 8 - Pas +5 pikë bonus:", piketMeBonus); 
console.log("Detyra 8 - Shuma e pikëve pas bonusit:", shumaPasBonusit);




const produktet = [
  { emri: "Laptop", cmimi: 850 },
  { emri: "Monitor", cmimi: 220 },
  { emri: "Telefon", cmimi: 450 },
  { emri: "Tablet", cmimi: 300 },
  { emri: "Tastierë", cmimi: 50 }
];

const produktetMbi250 = produktet.filter((p) => p.cmimi > 250);
const emratEPercjellur = produktetMbi250.map((p) => p.emri);
const cmimiTotal = produktet.reduce((acc, p) => acc + p.cmimi, 0);

console.log("Detyra 9 - Produktet me çmim > 250 €:", produktetMbi250);
console.log("Detyra 9 - Emrat e produkteve të përzgjedhura:", emratEPercjellur); 
console.log("Detyra 9 - Çmimi total i të gjitha produkteve:", cmimiTotal + " €"); 

console.log("Detyra 9 - Secili emër në rresht të veçantë:");
emratEPercjellur.forEach((emri) => console.log(emri));




const porosite = [
  { produkti: "Laptop", cmimi: 700, sasia: 2 },
  { produkti: "Monitor", cmimi: 150, sasia: 3 },
  { produkti: "Maus", cmimi: 20, sasia: 5 },
  { produkti: "Tastierë", cmimi: 40, sasia: 4 }
];

const llogaritTotalin = (cmimi, sasia) => cmimi * sasia;

const vleratPorosive = porosite.map((porosia) => llogaritTotalin(porosia.cmimi, porosia.sasia));
const porositëMbi300 = vleratPorosive.filter((vlera) => vlera > 300);
const teArdhuratTotale = vleratPorosive.reduce((acc, vlera) => acc + vlera, 0);
const shumaPorosiveMbi300 = vleratPorosive
  .filter((vlera) => vlera > 300)
  .reduce((acc, vlera) => acc + vlera, 0);

console.log("Detyra 10 - Vlerat e secilës porosi:", vleratPorosive); 
console.log("Detyra 10 - Vlerat mbi 300 €:", porositëMbi300); 
console.log("Detyra 10 - Të ardhurat totale:", teArdhuratTotale + " €"); 
console.log("Detyra 10 - Shuma e porosive mbi 300 €:", shumaPorosiveMbi300 + " €"); 