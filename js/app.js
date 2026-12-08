// the gist is to make this kinda like a battle against a legendary pokemon

const obnoxiousTypeChart = {
    fairy: { strongAgainst: ["dragon"], weakAgainst: ["poison"] },
    bug: { strongAgainst: ["grass"] + ["flying"], weakAgainst: ["fire"] + ["rock"] },
    grass: { weakAgainst: ["bug"] },
    poison: { strongAgainst: ["fairy"] },
    flying: { weakAgainst: ["bug"] },
    dragon: { strongAgainst: ["bug"]},
    rock: { strongAgainst: ["bug"]},
    fire: { strongAgainst: ["bug"]},
};

const legendaryMon = [
  {
    id: "Oblission",
    type: "fairy" + "bug",
    hp: 155,
    sprite: "assets/barceus.png",
    moves: [
      { name: "Eldritch Wave", type: "???", power: 35, accuracy: 100 },
      { name: "Spirit Break", type: "fairy", power: 35, accuracy: 100 },
      { name: "Signal Beam", type: "Bug", power: 30, accuracy: 100 },
      { name: "Hyper Beam", type: "Normal", power: 55, accuracy: 80 },
    ],
  },
];
// not a real legendary mon
const mons = [
  {
    id: "Vileplume",
    type: "Grass" + "Poison",
    hp: 75,
    sprite: "assets/Vileplume.png",
    moves: [
      { name: "Petal Dance", type: "Grass", power: 45, accuracy: 100 },
      { name: "Sludge Wave", type: "Poison", power: 40, accuracy: 100 },
      { name: "Solar Beam", type: "Grass", power: 50, accuracy: 100 },
      { name: "Hyper Beam", type: "Normal", power: 55, accuracy: 80 },
    ],
  },
  {
    id: "Noivern",
    type: "Flying" + "Dragon",
    hp: 85,
    sprite: "assets/Noivern.png",
    moves: [
      { name: "Dragon Pulse", type: "Dragon", power: 35, accuracy: 100 },
      { name: "Hurricane", type: "Flying", power: 45, accuracy: 100 },
      { name: "Solar Beam", type: "Grass", power: 50, accuracy: 100 },
      { name: "Hyper Beam", type: "Normal", power: 55, accuracy: 80 },
    ],
  },
  {
    id: "Coalossal",
    type: "Rock" + "Fire",
    hp: 110,
    sprite: "assets/Coalossal.png",
    moves: [
      { name: "Heat Wave", type: "Fire", power: 45, accuracy: 100 },
      { name: "Iron Head", type: "Steel", power: 35, accuracy: 100 },
      { name: "Solar Beam", type: "Grass", power: 50, accuracy: 100 },
      { name: "Hyper Beam", type: "Normal", power: 55, accuracy: 80 },
    ],
  },
];


function showSelectScreen() {
  const eleContainer = document.createElement("div");
  eleContainer.id = "eleContainer";
  document.getElementById("wrapper").appendChild(eleContainer);
  for (let mon of mons) {
    const ele = document.createElement("div");
    ele.className = "mons";
    const eleText = document.createElement("button");
    eleText.id = "pressStart";
    const eleImg = document.createElement("img");
    const eleType = document.createElement("h3");
    eleText.textContent = mon.id;
    eleImg.src = mon.sprite;
    eleType.textContent = mon.type;
    ele.appendChild(eleText);
    ele.appendChild(eleImg);
    ele.appendChild(eleType);
    eleContainer.appendChild(ele);
  }
}

// function startBattle(id) {
//     eleContainer.remove;
//     const pokemonOne = document.createElement('div');
//     const oneSprite = document.createElement('img');
//     const oneInfo = document.createElement('div');
//     const oneName = document.createElement('h3');
//     const oneHP = document.createElement('h3');
//     oneSprite.src = legendaryMon.sprite;
//     oneName.textContent = legendaryMon.id;
//     oneHP.textContent = legendaryMon.hp;
//     const pokemonTwo = document.createElement('div');
//     const twoSprite = document.createElement('img');
//     const twoInfo = document.createElement('div');
//     const twoName = document.createElement('h3');
//     const twoHP = document.createElement('h3');
//     // if the value of pokemon is equal to the id of any of the pokemon in mons then set the sprite, name, and hp to the values inside the object
//     // the value will be set during the eventlistener to call the function
//     if ( pokemon.value === "Vileplume") {
//         twoSprite.src = mons.sprite;
//         twoName.textContent = mons.id;
//         twoHP.textContent = mons.hp;
//         // these are basically just placeholders to make sure things still show up in the page if I can't get this finished in time
//     } else if (pokemon.value === "Noivern") {
//         twoSprite.src = mons.sprite;
//         twoName.textContent = mons.id;
//         twoHP.textContent = mons.hp;
//         // these are basically just placeholders to make sure things still show up in the page if I can't get this finished in time
//     } else if (pokemon.value === "Coalossal") {
//         twoSprite.src = mons.sprite;
//         twoName.textContent = mons.id;
//         twoHP.textContent = mons.hp;
//         // these are basically just placeholders to make sure things still show up in the page if I can't get this finished in time
//     }
// }

// document.getElementById('pressStart').addEventListener('click', () => {
//     const pokemon = eleText.textContent;
//     startBattle(mons.id);
// })

showSelectScreen();