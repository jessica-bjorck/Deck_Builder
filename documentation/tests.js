//
//  TEXT  // = headings
//  text  // = subheading
// ++++++ // = section-divider
// ------ // = subsection-divider
// !!!!!! // = test-importance-separator
//

// TODO NEXT: syntax for usin find inside map

// API-URLer //

// coppermind //
const apiUrl = "https://www.cosmeretracker.com/api";

// ------------------------------------------------------------ //

// cosmeretracker //
const apiUrlWorlds = "https://www.cosmeretracker.com/api/worlds";
// include=relations -> include nested references to each other --->worlds<--->books<--->characters<---
const cosmeretrackerCharacters =
  "https://www.cosmeretracker.com/api/characters?pageSize=30&sort=name&include=relations";
const cosmereTrackerWorlds =
  "https://www.cosmeretracker.com/api/worlds?pageSize=20&sort=name&include=relations";
const cosmereTrackerBooks =
  "https://www.cosmeretracker.com/api/books?pageSize=20&sort=title&include=relations";

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

// COPPERMIND //
const mediaWiki = async function getAPI() {
  const response = await fetch(apiUrl);
  console.log(response);

  const api = await response.json();
  console.log(api);
};

// ------------------------------------------------------------ //

async function getMediaWiki() {
  const response = await fetch(mediaWiki);
  console.log(response);

  const wiki = await response.json();
  console.log(wiki);
}

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

// COSMERETRACKER //

// !!!!!!!!!!!!!!!--TESTS--!!!!!!!!!!!!!!! //

// fetch books-array
async function getCosmereBooks() {
  const response = await fetch(cosmereTrackerBooks);
  const books = await response.json();

  console.groupCollapsed("Original Books Array");
  console.table(books.results);
  console.groupEnd();

  return books;
}

// ------------------------------------------------------------ //

// fetch characters-array
async function getCosmereCharacters() {
  const response = await fetch(cosmeretrackerCharacters);
  const characters = await response.json();

  console.groupCollapsed("Original Characters Array");
  console.table(characters.results);
  console.groupEnd();

  return characters;
}

// ------------------------------------------------------------ //

// Test-function: find character by id with find()
async function findCharacterById() {
  let characters = await getCosmereCharacters();

  characters = characters.results;

  const characterById = characters.find((character) => {
    return character.id == "ea4a7651-1693-5e64-857f-301d87a758c2";
  });

  console.groupCollapsed("Find by ID");
  console.log(characterById);
  console.groupEnd();
}

// ------------------------------------------------------------ //

async function mapIds() {
  let books = await getCosmereBooks();

  const titles = books.map((book) => book.title);
  console.log(titles);

  //   const characterObjects = books.map((book) =>
  //     book.find((book) => book.name == "Kaladin"),
  //   );
}

// ------------------------------------------------------------ //

// Test: map() on worlds.characters, print id
async function logWorldCharactersId() {
  let books = await getCosmereBooks();

  books = books.results;

  const bookCharactersIds = books.map((book) =>
    book.characters.map((character) => {
      return `${book.title}: ${character}`;
    }),
  );

  //   const worldCharactersIds = worlds[n].characters.map((character) => {
  //     return character;
  //   });
  console.groupCollapsed("Books: Character-Id:s");
  console.log(bookCharactersIds);
  console.groupEnd();

  return bookCharactersIds;
}
// ------------------------------------------------------------ //

// Combine map() and find() => return array with character-objects
async function getCharacterObjects() {
  let [characters, bookCharactersIds] = await Promise.all([
    getCosmereCharacters(),
    logWorldCharactersId(),
  ]);

  characters = characters.results;
  bookCharactersIds;

  //   console.log(bookCharactersIds);

  const characterObjects = characters.map((character) => {
    console.groupCollapsed("Data Type: Characters");
    console.log({
      value: character,
      type: typeof character,
      isArray: Array.isArray(character),
    });
    console.groupEnd();

    console.groupCollapsed(`Check Type - Array: characters`);

    console.log({
      value: characters,
      type: typeof characters,
      isArray: Array.isArray(characters),
    });

    console.groupEnd();

    character.find((id) => {
      return (id = bookCharactersIds);
    });
  });
  console.log("Objects: " + characterObjects);
  return characterObjects;
}

// ------------------------------------------------------------ //

// Create a world-object containing the returned array
// ------------------------------------------------------------ //

// Wrap world-objects in an outer map()-function

// ------------------------------------------------------------ //

// FUNCTION CALLS
getCosmereBooks();
getCosmereCharacters();
findCharacterById();
getCharacterObjects();
mapIds();
logWorldCharactersId();
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!! //

// books //

// async function createBooksMap() {
//   let [books, characters] = await Promise.all([
//     getCosmereBooks(),
//     getCosmereCharacters(),
//   ]);
//   books = books.results;
//   characters = characters.results;

//   const booksMap = books.map((book) =>
//     book[3].map((char) => char == characters),
//   );
//   console.log(booksMap);
//   //   async function createBooksMap() {
//   let [characters] = await Promise.all([
//     getCosmereCharacters(),
//   ]);

//     characters = characters.results;

//   const charactersMap = characters.map((character) => {
//     return {
//       name: character.name,
//       books: [
//         characters.map((character) => {
//           return {
//             name: characters.name,
//             id: characters.id,
//       ],
//     };
//   });

//   {
//     return {
//       id: book.id,
//       title: book.title,
//       bookCharacters: book.characters,
//     };
//   });

//   const bookCharacters = mapBooks.bookCharacters.map((name) => {
//     return {
//       name: characters.name,
//     };
//   });

//   const mapBookCharacters = books.characters.map();

// ------------------------------------------------------------ //

// async function filterCharactersByBook() {
//     const [characters, books] = await Promise.all([
//       getCharactersByWorld(),
//       getCosmereBooks(),
//     ]);
//   console.log("books", books);
//   books.results.forEach((book) => {
//     characters.results.forEach((character) => {
//       if (
//         book.url == character.books[1] &&
//         character.url == "/api/characters/ea4a7651-1693-5e64-857f-301d87a758c2"
//       ) {
//         console.log();
//       } else {
//         console.log("error!");
//       }
//     });
//   });
// }

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //
// worlds //

// async function getCosmereWorlds() {
//   const response = await fetch(cosmereTrackerWorlds);
//   const worlds = await response.json();

//   console.groupCollapsed("Worlds");
//   console.table(worlds.results);
//   console.groupEnd();

//   const table = document.querySelector("table");

//   worlds.results.forEach((world) => {
//     // Insert new tr in table
//     const row = table.insertRow(0);

//     // inser new td-element by column-index
//     const systemName = row.insertCell(0);
//     const name = row.insertCell(1);

//     // make the leftmost column bold --> seperate the two columns
//     systemName.style.fontWeight = "bold";
//     systemName.style.border = "solid blue 1px";
//     name.style.border = "solid blue 1px";

//     systemName.innerHTML = world.system_name + ": ";
//     name.innerHTML = world.name;
//   });
// }

// ------------------------------------------------------------ //

// async function getWorlds() {
//   const response = await fetch(apiUrlWorlds);
//   console.log(response);

//   const worlds = await response.json();

//   const nalthis = worlds.results[2].system_name;
//   console.log(worlds);
//   console.log(nalthis);
//   console.log(worlds.results[2].system_name);
//   console.log(worlds.results[5].name);
//   console.log(worlds.results[5].system_name);
//   const p = document.querySelector("p");

//   p.textContent = nalthis;
//   return nalthis;
// }

// ------------------------------------------------------------ //

// TEST – nested functions, not successful

// async function getCosmereBooks() {
//     const response = await fetch(cosmereTrackerBooks);
//     const books = await response.json();

//     async function getCharactersByWorld() {
//         const response = await fetch(cosmeretrackerCharacters);
//         const characters = await response.json();

//         characters.results.forEach((character) => {
//             console.log(character.id);
//             return character.id;
//         });
//     }
//     getCharactersByWorld();
//     books.results.forEach((book) => {
//         if (
//             book.characters[
//                 "/api/characters/8c12e50c-700c-5dd3-8c14-67022184abd1"
//             ] === character.id
//         ) {
//             console.log("success!");
//         } else {
//             console.log("error!");
//         }
//     });
// }

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //
// characters //

//   characters.results.forEach((character) => {
//     const ul = document.querySelector(".characters");

//     const li = document.createElement("li");
//     li.textContent = character.name;

//     ul.appendChild(li);
//   });

// ------------------------------------------------------------ //

// TEST: get name and system-name -> append to table

// const tableRow = document.querySelector(".rowContainer");
// const systemName = document.createElement("th");
// const name = document.createElement("td");
// systemName.textContent = world.system_name + ": ";
// name.textContent = world.name;
// tableRow.appendChild(systemName);
// // tableRow.appendChild(name);

// systemName.style.border = "solid 2px blue";

// ------------------------------------------------------------ //

// TODO: filter characters by book/world?
// function getWorldCharacters() {
//   //   getCosmereWorlds();
//   //   getCosmereBooks();
//   //   getCosmereCharacters();

//   books.results.title = "Elantris";
//   if (
//     worlds.results.books.title === "Elantris" &&
//     books.results.title === "Elantris"
//   ) {
//     console.log("Elantris: " + characters.results.name);
//   }
// }
// console.groupCollapsed("WorldCharacter");
// console.log("Elantris: character");
// console.groupEnd();

// function getWorldCharacters() {
//   //   getCosmereWorlds();
//   //   getCosmereBooks();
//   //   getCosmereCharacters();

//   if (worlds.results.books.title === characters.results.books.title) {
//     console.log(books.results.title + ": " + characters.results.name);
//   } else {
//     console.log("error");
//   }
// }

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

// // FUNCTION CALLS
// getCosmereBooks();
// getCosmereCharacters();
// findCharacterById();
// getCharacterObjects();
// logWorldCharactersId();
// consoleCharacters();
// // if i use a parameter in function -> search for specific id – relevant or not??
// // logWorldCharactersId(1);
// logBooks();
// mapIds();
