# 🏆 Calculadora de Partidas Rankeadas

## 📌 Descrição

Este projeto foi desenvolvido como parte de um desafio de lógica de programação.  
O objetivo é criar uma função que calcula o saldo de vitórias de um jogador e determina seu nível ranqueado com base na quantidade de vitórias.

---

## 🚀 Tecnologias Utilizadas

- JavaScript
- Variáveis
- Operadores
- Estrutura de decisão
- Funções
- Saída de dados
---

## 🎯 Objetivo do Desafio

Criar uma função que:

- Recebe como parâmetro:
  - Quantidade de vitórias
  - Quantidade de derrotas

- Calcula o saldo de vitórias:

```
saldo = vitorias - derrotas
```

- Classifica o jogador conforme a quantidade de vitórias:

| Vitórias | Nível |
|-----------|--------|
| ≤ 10 | Ferro |
| 11 – 20 | Bronze |
| 21 – 50 | Prata |
| 51 – 80 | Ouro |
| 81 – 90 | Diamante |
| 91 – 100 | Lendário |
| ≥ 101 | Imortal |

- Exibe a mensagem final no formato:

```
O Herói tem de saldo de {saldoVitorias} está no nível de {nivel}
```

---

## 💻 Código do Projeto

```javascript
function calcularRankeadas(vitorias, derrotas) {
    
    let saldoVitorias = vitorias - derrotas;
    let nivel;

    if (vitorias <= 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal";
    }

    return { saldoVitorias, nivel };
}

let vitorias = 85;
let derrotas = 20;

let resultado = calcularRankeadas(vitorias, derrotas);

console.log(`O Herói tem de saldo de ${resultado.saldoVitorias} está no nível de ${resultado.nivel}`);
```
---

## 📚 Conceitos Praticados

- Funções com retorno
- Operadores matemáticos
- Estruturas condicionais
- Organização de lógica
- Manipulação de variáveis

---