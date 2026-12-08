const apiUrl = "https://www.cosmeretracker.com/api";
const apiUrlWorlds = "https://www.cosmeretracker.com/api/worlds";
const cosmeretrackerCharacters =
  "https://www.cosmeretracker.com/api/characters?pageSize=20&sort=name&include=relations";
const cosmereTrackerWorlds =
  "https://www.cosmeretracker.com/api/worlds?pageSize=20&sort=name&include=relations";
const cosmereTrackerBooks =
  "https://www.cosmeretracker.com/api/books?pageSize=20&sort=title&include=relations";
// const mediaWiki = async function getAPI() {
//   const response = await fetch(apiUrl);
//   console.log(response);

//   const api = await response.json();
//   console.log(api);
// };

// get worlds: name and system-name
async function getCosmereWorlds() {
  const response = await fetch(cosmereTrackerWorlds);
  const worlds = await response.json();

  console.log(worlds.results);
  worlds.results.forEach((world) => {
    const nameList = document.querySelector(".nameList");
    const name = document.createElement("li");
    name.textContent = world.name + ": " + world.system_name;

    nameList.appendChild(name);
  });
}

getCosmereWorlds();

async function getCosmereBooks() {
  const response = await fetch(cosmereTrackerBooks);
  const books = await response.json();

  books.results.forEach((book) => {
    console.log(book.title);
  });
}

getCosmereBooks();

async function getCosmereCharacters() {
  const response = await fetch(cosmeretrackerCharacters);
  const characters = await response.json();

  characters.results.forEach((character) => {
    const ul = document.querySelector(".characters");

    const li = document.createElement("li");
    li.textContent = character.name;

    ul.appendChild(li);
  });
}

// TODO: filter characters by book/world?
function getWorldCharacters() {
  //   getCosmereWorlds();
  //   getCosmereBooks();
  //   getCosmereCharacters();

  books.results.title = "Elantris";
  if (
    worlds.results.books.title === "Elantris" &&
    books.results.title === "Elantris"
  ) {
    console.log("Elantris: " + characters.results.name);
  }
}
console.log("Elantris: character");
getWorldCharacters();
// function getWorldCharacters() {
//   getCosmereWorlds();
//   getCosmereBooks();
//   getCosmereCharacters();

//   if (worlds.results.books.title === characters.results.books.title) {
//     console.log(books.results.title + ": " + characters.results.name);
//   } else {
//     console.log("error");
//   }
// }

// getWorldCharacters();

// async function getMediaWiki() {
//   const response = await fetch(mediaWiki);
//   console.log(response);

//   const wiki = await response.json();
//   console.log(wiki);
// }

async function getWorlds() {
  const response = await fetch(apiUrlWorlds);
  console.log(response);

  const worlds = await response.json();

  const nalthis = worlds.results[2].system_name;
  console.log(worlds);
  console.log(nalthis);
  console.log(worlds.results[2].system_name);
  console.log(worlds.results[5].name);
  console.log(worlds.results[5].system_name);
  const p = document.querySelector("p");

  p.textContent = nalthis;
  return nalthis;
}
getWorlds();
// getMediaWiki();

// const testworld = api.results;

// const worlds = document.querySelector("p");

// console.log(testworld);

// worlds.textContent += "world";
