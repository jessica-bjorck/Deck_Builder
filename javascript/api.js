// API //

// ------------------------------------------------------------ //

// coppermind //

// let search = "";
// let pageId = "";
// const coppermindSearchComponent = `https://coppermind.net/w/api.php?action=query&list=search&srsearch=//${encodeURIComponent(search)}&format=json&origin=*`;
// const coppermindPageId = `https://coppermind.net/w/api.php?action=query&prop=extracts&explaintext=1&exintro=1&pageids=${encodeURIComponent(pageid)}&formatversion=2&format=json&origin=*`;

// ------------------------------------------------------------ //

// cosmere tracker //
// include=relations -> include nested references to each other --->worlds<--->books<--->characters<---
const cosmereTrackerCharacters =
  "https://www.cosmeretracker.com/api/characters?pageSize=50&sort=name&include=relations";
const cosmereTrackerWorlds =
  "https://www.cosmeretracker.com/api/worlds?pageSize=20&sort=name&include=relations";
const cosmereTrackerBooks =
  "https://www.cosmeretracker.com/api/books?pageSize=20&sort=title&include=relations";

// ------------------------------------------------------------ //

// nasa  //
// base-api
const nasaApi = "https://images-api.nasa.gov";

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

// FUNCTIONS FETCH API //

// ------------------------------------------------------------ //

// cosmere tracker //

//fetch caracters-array
async function getCharacters() {
  const response = await fetch(cosmereTrackerCharacters);
  let characters = await response.json();

  // specify with .results -> send it as an array
  characters = characters.results;
  return characters;
}
// ------------------------------------------------------------ //

// fetch books-array
async function getBooks() {
  const response = await fetch(cosmereTrackerBooks);
  let books = await response.json();

  books = books.results;

  return books;
}

// ------------------------------------------------------------ //

// fetch worlds-array
async function getWorlds() {
  const response = await fetch(cosmereTrackerWorlds);
  let worlds = await response.json();

  worlds = worlds.results;

  return worlds;
}

// ------------------------------------------------------------ //

async function getItems() {
  const response = await fetch("./data/items.json");
  let items = await response.json();

  return items;
}
// ------------------------------------------------------------ //

async function getWeapons() {
  const response = await fetch("./data/weapons.json");
  let weapons = await response.json();

  return weapons;
}
