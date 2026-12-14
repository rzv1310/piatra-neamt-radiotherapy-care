export type ProcessStep = {
  n: string;
  title: string;
  body: string;
  tag: string;
};

export const processSteps: ProcessStep[] = [
  {
    n: "01",
    title: "Programare și consultație",
    body: "Întâlnire inițială, evaluarea documentelor medicale și a investigațiilor existente.",
    tag: "ziua 0",
  },
  {
    n: "02",
    title: "Simulare CT și conturare",
    body: "Pe imaginile CT, medicul radioterapeut delimitează zona de tratat și organele care trebuie protejate.",
    tag: "săpt. 1",
  },
  {
    n: "03",
    title: "Planificare dozimetrică",
    body: "Fizicianul medical elaborează planul; medicul aprobă schema înainte de începerea tratamentului.",
    tag: "săpt. 1-2",
  },
  {
    n: "04",
    title: "Ședințe de tratament",
    body: "Sesiuni scurte, programate, cu verificare imagistică la fiecare etapă a parcursului.",
    tag: "săpt. 2+",
  },
  {
    n: "05",
    title: "Monitorizare",
    body: "Controale periodice după finalizarea tratamentului, în colaborare cu medicul oncolog curant.",
    tag: "post-tratament",
  },
];
