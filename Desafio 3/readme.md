# 🧙‍♂️ Escrevendo as Classes de um Jogo

## 📌 Descrição

Este projeto foi desenvolvido como parte de um desafio prático da DIO com o objetivo de aplicar conceitos fundamentais de programação orientada a objetos em JavaScript.

O sistema simula heróis de um jogo de aventura, onde cada herói possui características próprias e um método de ataque específico conforme seu tipo.

---

## 🚀 Tecnologias e Conceitos Utilizados

- JavaScript
- Variáveis
- Operadores
- Estruturas de decisão (if / else)
- Funções
- Classes
- Objetos

---

## 🎯 Objetivo do Desafio

Criar uma classe genérica que represente um herói de uma aventura com:

### 🔹 Propriedades:
- nome
- idade
- tipo (guerreiro, mago, monge, ninja)

### 🔹 Método:
- `atacar()`

O método deve exibir a mensagem no seguinte formato:

```
o {tipo} atacou usando {ataque}
```

### 🔹 Regras de Ataque:

| Tipo        | Ataque             |
|------------|-------------------|
| mago       | magia             |
| guerreiro  | espada            |
| monge      | artes marciais    |
| ninja      | shuriken          |

---

## 💻 Código do Projeto

```javascript
class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar() {
    let ataque;

    if (this.tipo === "mago") {
      ataque = "magia";
    } else if (this.tipo === "guerreiro") {
      ataque = "espada";
    } else if (this.tipo === "monge") {
      ataque = "artes marciais";
    } else if (this.tipo === "ninja") {
      ataque = "shuriken";
    } else {
      ataque = "um ataque desconhecido";
    }

    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}

// Exemplos de uso
let heroi1 = new Heroi("Arthus", 30, "guerreiro");
let heroi2 = new Heroi("Merlin", 120, "mago");

heroi1.atacar();
heroi2.atacar();
```

---

## 📚 Aprendizados

- Criação de classes em JavaScript
- Uso do método constructor
- Instanciação de objetos
- Uso de métodos dentro de classes
- Aplicação de estruturas condicionais

---