# TypeScript: Rifai un Esercizio

<img src="favicon.svg" alt="TypeScript" width="48" />

Esercizio di migrazione da JavaScript a TypeScript, dal mio corso web dev (specializzazione Frontend).

> Per questo esercizio ho scelto [Dashboard della città](ex-js-promise-combinators-dashboard/README.md).
>
> Per il bonus ho scelto [Lista di Politici](https://github.com/emanuelefavero/ex-react-usememo-politici).

## Sviluppo locale

Prima di cominciare avvia il backend di [boolean-it/resources](https://github.com/boolean-it/resources) sulla porta `3333`.

### Dashboard della città

```bash
npm ci --prefix ex-js-promise-combinators-dashboard
npm run dev
```

### Lista di Politici (bonus)

```bash
npm ci --prefix ex-react-usememo-politici
npm run dev:bonus
```

### Controlli

| Comando            | Dashboard           | Lista di Politici         |
| ------------------ | ------------------- | ------------------------- |
| Controllo dei tipi | `npm run typecheck` | `npm run typecheck:bonus` |
| Lint               | `npm run lint`      | `npm run lint:bonus`      |

Per creare la build del bonus e provarla in locale, esegui `npm run build:bonus` e poi `npm run preview:bonus`.

## Soluzioni

Puoi trovare le soluzioni ai rispettivi esercizi nelle seguenti cartelle:

- Esercizio base: [ex-js-promise-combinators-dashboard](ex-js-promise-combinators-dashboard)
- Bonus: [ex-react-usememo-politici](ex-react-usememo-politici)

## Consegna

Scegli un esercizio tra [**Il compleanno dello chef**](https://github.com/emanuelefavero/ex-js-async-chef) e [**Dashboard della città**](https://github.com/emanuelefavero/ex-js-promise-combinators-dashboard) del Modulo 1 – Advanced JavaScript e riscrivilo utilizzando TypeScript.

Tipizza tutte le variabili, funzioni e strutture dati in modo esplicito, e verifica che il comportamento finale sia identico alla versione in JavaScript.

Puoi partire da un nuovo progetto Vite oppure aggiungere TypeScript a un progetto esistente.

### Bonus

Scegli un esercizio tra [**Carrello della Spesa**](https://github.com/emanuelefavero/ex-react-usereducer-spesa), [**Lista di Politici**](https://github.com/emanuelefavero/ex-react-usememo-politici), [**Autocomplete**](https://github.com/emanuelefavero/ex-react-usecallback-autocomplete) e [**Web Developer Signup**](https://github.com/emanuelefavero/ex-react-useref-signup) del Modulo 2 – Advanced React e riscrivilo in React + TypeScript.

Tipizza gli elementi seguenti:

- Le props dei componenti
- Eventuali hook (`useState`, `useReducer`, `useRef`, `useContext`)

Avvia il progetto e verifica che tutte le tipizzazioni siano corrette.

&nbsp;

---

&nbsp;

[**Go To Top &nbsp; ⬆️**](#typescript-rifai-un-esercizio)
