const km = Number(prompt("Inserisci il numero di km da percorrere"));
const eta = Number(prompt("Inserisci la tua età"));

const prezzoBase = km * 0.21;
let prezzoFinale = prezzoBase;

if (eta < 18) {
  prezzoFinale = prezzoBase - (prezzoBase * 20 / 100);
} else if (eta > 65) {
  prezzoFinale = prezzoBase - (prezzoBase * 40 / 100);
}

console.log(`Il prezzo finale del biglietto è €${prezzoFinale.toFixed(2)}`);