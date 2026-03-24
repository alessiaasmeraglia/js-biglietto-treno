# Biglietto del treno

## Descrizione

Il programma chiede all’utente il numero di chilometri che vuole percorrere e l’età del passeggero.

In base ai dati inseriti, calcola il prezzo del biglietto secondo queste regole:

- il prezzo base è di **0.21 € al km**
- ai **minorenni** si applica uno sconto del **20%**
- agli **over 65** si applica uno sconto del **40%**

Alla fine il programma mostra il **prezzo finale** in modo leggibile, con **due decimali**.

---

## Ragionamento

Per prima cosa il programma deve chiedere due informazioni all’utente:
- i chilometri da percorrere
- l’età del passeggero

I valori ottenuti con `prompt` sono stringhe, quindi devono essere trasformati in numeri per poter fare i calcoli.

Dopo la conversione, si calcola il **prezzo base** moltiplicando i chilometri per `0.21`.

Successivamente si controlla l’età:
- se il passeggero ha meno di 18 anni, si applica uno sconto del 20%
- se il passeggero ha più di 65 anni, si applica uno sconto del 40%
- in tutti gli altri casi, il prezzo resta uguale al prezzo base

Infine il prezzo viene mostrato con **due cifre decimali**, così da visualizzare correttamente anche i centesimi.

---

## Pseudocodice

```text
chiedi all’utente il numero di chilometri da percorrere
chiedi all’utente l’età del passeggero

trasforma i valori inseriti in numeri

calcola il prezzo base:
    prezzoBase = km * 0.21

imposta prezzoFinale uguale a prezzoBase

se età < 18
    applica sconto del 20%
altrimenti se età > 65
    applica sconto del 40%
altrimenti
    lascia invariato il prezzo

mostra il prezzo finale con due decimali
```

---

## Esempi

### Esempio 1
- **100 km**
- **10 anni**

Prezzo base:

```text
100 * 0.21 = 21.00 €
```

Sconto 20%:

```text
21.00 * 0.8 = 16.80 €
```

Prezzo finale:

```text
16.80 €
```

### Esempio 2
- **100 km**
- **70 anni**

Prezzo base:

```text
100 * 0.21 = 21.00 €
```

Sconto 40%:

```text
21.00 * 0.6 = 12.60 €
```

Prezzo finale:

```text
12.60 €
```

---

## Obiettivo dell’esercizio

Questo esercizio serve per fare pratica con:

- input utente tramite `prompt`
- conversione da stringa a numero
- variabili
- operatori matematici
- condizioni `if / else if / else`
- formattazione dei numeri con due decimali
