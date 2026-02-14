# 🦸‍♂️ Classificador de Nível de Herói

## 📌 Descrição

Este projeto foi desenvolvido como parte do desafio da DIO com o objetivo de praticar lógica de programação utilizando:

- Variáveis
- Operadores
- Estruturas de decisão (if / else)
- Laços de repetição (conceito aplicado no aprendizado)

O sistema classifica o nível de um herói com base na quantidade de experiência (XP) informada.

---

## 🎯 Objetivo

Criar:

- Uma variável para armazenar o **nome do herói**
- Uma variável para armazenar a **quantidade de XP**
- Uma estrutura de decisão para determinar o nível

---

## 🏆 Classificação por XP

| XP | Nível |
|------|--------|
| Menor que 1.000 | Ferro |
| 1.001 – 2.000 | Bronze |
| 2.001 – 5.000 | Prata |
| 5.001 – 7.000 | Ouro |
| 7.001 – 8.000 | Platina |
| 8.001 – 9.000 | Ascendente |
| 9.001 – 10.000 | Imortal |
| Maior ou igual a 10.001 | Radiante |

---

## 💻 Código do Projeto

```javascript
let nome = prompt("Qual é o nome do herói?");
let xp = parseInt(prompt("Qual é a quantidade de XP do herói?"));
let nivel;

if (xp < 1000) {
  nivel = "Ferro";
} else if (xp >= 1001 && xp <= 2000) {
  nivel = "Bronze";
} else if (xp >= 2001 && xp <= 5000) {
  nivel = "Prata";
} else if (xp >= 5001 && xp <= 7000) {
  nivel = "Ouro";
} else if (xp >= 7001 && xp <= 8000) {
  nivel = "Platina";
} else if (xp >= 8001 && xp <= 9000) {
  nivel = "Ascendente";
} else if (xp >= 9001 && xp <= 10000) {
  nivel = "Imortal";
} else {
  nivel = "Radiante";
}

console.log(`O Herói de nome ${nome} está no nível de ${nivel}`);
```

---

## 📚 Conceitos Praticados

- Estruturas condicionais
- Comparações com operadores lógicos (`>=`, `<=`, `&&`)
- Template strings
- Conversão de string para número (`parseInt`)

---