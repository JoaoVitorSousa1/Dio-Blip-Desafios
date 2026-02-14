  let nome = prompt("Qual é o nome do herói?");
  let xp = parseInt(prompt("Qual é a quantidade de XP do herói?"));
  let nivel;

  if (xp < 1000) {
    nivel = "Ferro";
  } else if (xp >= 1001 && 2000) {
    nivel = "Bronze";
  } else if (xp >= 2001 && 5000 ) {
    nivel = "Prata";
  } else if (xp >= 5001 && 7000) {
    nivel = "Ouro";
  } else if (xp >= 7001 && 8000) {
    nivel = "Platina";
  } else if (xp >= 8001 && 9000) {
    nivel = "Ascendente";
  } else if (xp >= 9001 && 10000) {
    nivel = "Imortal";
  } else if(xp >= 10001) {
    nivel = "Radiante";
  }

  console.log(`O Herói de nome ${nome} está no nível de ${nivel}`);