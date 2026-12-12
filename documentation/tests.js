//
//  TEXT  // = headings
//  text  // = subheading
// ++++++ // = section-divider
// ------ // = subsection-divider
// !!!!!! // = test-importance-separator
//

// TODO NEXT: make a function to fill urls with variable
// & investigate coppermind further (max 1h maybe?)
// then focus on cosmeretracker and sort characters by book

// API-URLer //

// coppermind //
const apiUrl = "https://www.cosmeretracker.com/api";
let search = "Kaladin";
let pageid = 162;
const coppermindSearchComponent = `https://coppermind.net/w/api.php?action=query&list=search&srsearch=//${encodeURIComponent(search)}&format=json&origin=*`;
const coppermindPageId = `https://coppermind.net/w/api.php?action=query&prop=extracts&explaintext=1&exintro=1&pageids=${encodeURIComponent(pageid)}&formatversion=2&format=json&origin=*`;

// ------------------------------------------------------------ //

// cosmeretracker //
const apiUrlWorlds = "https://www.cosmeretracker.com/api/worlds";
// include=relations -> include nested references to each other --->worlds<--->books<--->characters<---
const cosmereTrackerCharacters =
  "https://www.cosmeretracker.com/api/characters?pageSize=30&sort=name&include=relations";
const cosmereTrackerWorlds =
  "https://www.cosmeretracker.com/api/worlds?pageSize=20&sort=name&include=relations";
const cosmereTrackerBooks =
  "https://www.cosmeretracker.com/api/books?pageSize=20&sort=title&include=relations";

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

// COPPERMIND //
const mediaWiki = async function getAPI() {
  const response = await fetch(apiUrl);

  const api = await response.json();
  return api;
};

// ------------------------------------------------------------ //

async function getMediaWiki() {
  const response = await fetch(mediaWiki);

  const wiki = await response.json();
  return wiki;
}
// ------------------------------------------------------------ //

async function getCoppermindName() {
  const response = await fetch(coppermindSearchComponent);
  const component = response.json();

  return component;
}

// ------------------------------------------------------------ //

async function getCoppermindPage() {
  const response = await fetch(coppermindPageId);
  const pageId = response.json();
  return pageId;
}

getCoppermindPage();
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

// COSMERETRACKER //

// !!!!!!!!!!!!!!!--TESTS--!!!!!!!!!!!!!!! //

// fetch books-array
async function getCosmereBooks() {
  const response = await fetch(cosmereTrackerBooks);
  let books = await response.json();

  books = books.results;

  return books;
}

// ------------------------------------------------------------ //

// fetch characters-array
async function getCosmereCharacters() {
  const response = await fetch(cosmereTrackerCharacters);
  let characters = await response.json();

  characters = characters.results;

  //   console.groupCollapsed(`Check Type - Array: characters`);

  //   console.log({
  //     value: characters,
  //     type: typeof characters,
  //     isArray: Array.isArray(characters),
  //   });

  //   console.groupEnd();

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
  return characterById;
}

// ------------------------------------------------------------ //

async function mapTitles() {
  let books = await getCosmereBooks();
  books = books.results;

  const mapTitles = books.map((book) => book.title);

  return mapTitles;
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

  return bookCharactersIds;
}
// ------------------------------------------------------------ //

// map()  => return array with characters-array with id and name

async function getCharacterIdNameBooks() {
  let characters = await getCosmereCharacters();

  //   console.log(characters);
  let characterMap = characters.map((character) => {
    // console.log(character);
    return {
      id: character.id,
      name: character.name,
      books: character.books,
    };
  });
  //   console.groupCollapsed(`Check Type - Array: characterMap`);

  //   console.log({
  //     value: characterMap,
  //     type: typeof characterMap,
  //     isArray: Array.isArray(characterMap),
  //   });

  //   console.groupEnd();

  return characterMap;
}

// ------------------------------------------------------------ //

// map() => return the nested array of books in character-array
async function getcharacterBooks() {
  const characters = await getCosmereCharacters();

  console.log(characters);

  let characterBooks = characters.map((character) =>
    character.books.map((bookIds) => {
      console.log(bookIds);
      return bookIds;
    }),
  );
  console.log(characterBooks);
  return characterBooks;
}

// ------------------------------------------------------------ //

// -||- characters in books-array
async function getBookCharacters() {
  const books = await getCosmereBooks();

  console.log(books);

  let bookCharacters = books.map((book) =>
    book.characters.map((characterIds) => {
      //   console.table(characterIds);
      return characterIds;
    }),
  );
  //   console.log(bookCharacters);
  return bookCharacters;
}

// ------------------------------------------------------------ //

// map() => return books-array limited to id, name and books-array
async function getBooksByIdNameCharacterIds() {
  let books = await getCosmereBooks();

  const booksMap = books.map((book) => {
    return { id: book.id, title: book.title, characters: book.characters };
  });
  //   console.table(booksMap);
  return booksMap;
}

// ------------------------------------------------------------ //

// TODO: DEBUG WHY SOME OF VALUES RETURNS UNDEFINED, FIND AN OUTER STRUCTURE TO PLACE THE CONNECTED ARRAYS

// combine map() and filter()
async function insertCharacterObjectsInBooksMap(n) {
  const booksMap = await getBooksByIdNameCharacterIds();
  const characterMap = await getCharacterIdNameBooks();

  const insertBookCharacters = booksMap.map((book) => {
    return book.characters.map((characterObject) => {
      characterObject = characterObject.slice(16);

      return (characterObject = characterMap.find((character) => {
        return character.id === characterObject;
      }));
    });
  });
  console.log("Result:", insertBookCharacters);
  return insertBookCharacters;
}

async function placeContext(n) {
  const insertArray = await insertCharacterObjectsInBooksMap();
  const booksMap = await getBooksByIdNameCharacterIds();

  console.groupCollapsed(`Check Type - Array: insertArray`);

  console.log({
    value: insertArray,
    type: typeof insertArray,
    isArray: Array.isArray(insertArray),
  });

  console.log(insertArray[7]);

  console.groupEnd();

  console.groupCollapsed(`Check Type - Array: booksMap`);


//    TODO: Continue here!
  console.log({
    value: booksMap[7],
    type: typeof booksMap,
    isArray: Array.isArray(booksMap),
  });
  let newBooks = "";
  console.groupEnd();
  if (n === n) {
    console.log(newBooks);
    return (newBooks.map((n) => {
        return 
    }) booksMap[n].characters = insertArray[n]);
  }
  console.groupCollapsed(`Check Type - Array: newBooks`);

  console.log({
    value: newBooks,
    type: typeof newBooks,
    isArray: Array.isArray(newBooks),
  });

  console.groupEnd();

  return newBooks;
  //   console.groupCollapsed(`Check Type - Array: newBooks`);

  //   console.log({
  //     value: newBooks,
  //     type: typeof newBooks,
  //     isArray: Array.isArray(newBooks),
  //   });

  console.groupEnd();

  return newBooks;

  // return (book.characters = insertArray);
  //   console.log(newBooks);
  //   return newBooks;
}
placeContext(2);
//   console.groupCollapsed(`Check Type - Array: booksMap`);

//   console.log({
//     value: booksMap,
//     type: typeof booksMap,
//     isArray: Array.isArray(booksMap),
//   });

//   console.groupEnd();
//   console.groupCollapsed(`Check Type - Array: characterObject`);

//   console.log({
//     value: characterObject,
//     type: typeof characterObject,
//     length: characterObject.length,
//     isArray: Array.isArray(characterObject),
//   });

//   console.groupEnd();
// console.groupCollapsed(`Check Type - Array: character.id`);

// console.log({
//   value: character.id,
//   type: typeof character.id,
//   length: character.id.length,
//   isArray: Array.isArray(character.id),
// });

// console.groupEnd();
//   const insertCharacters = booksMap.map((book) =>
//     book.characters.map((characterId) => {
//       // Slice: removes '/api/characters/' in beginning -> extract id-number
//       characterId = characterId.slice(16);

//       //   console.groupCollapsed(`Check Type - Array: characterId`);

//       //   console.log({
//       //     value: characterId,
//       //     type: typeof characterId,
//       //     isArray: Array.isArray(characterId),
//       //   });

//       //   console.groupEnd();

//       characterMap.filter((bookCharacter) => {
//         // console.groupCollapsed(`Check Type - Array: bookCharacter`);

//         // console.log({
//         //   value: bookCharacter.id,
//         //   type: typeof bookCharacter.id,
//         //   isArray: Array.isArray(bookCharacter.id),
//         // });

//         // console.groupEnd();

//         if (characterId === bookCharacter.id) {
//           return (characterId = {
//             id: bookCharacter.id,
//             name: bookCharacter.name,
//             books: bookCharacter.name,
//           });
//         } else {
//           console.log("Error!");
//         }
//         // console.log(characterId);
//       });
//     }),
//   );
//   console.log(insertCharacters);
//   return insertCharacters;
// }

// ------------------------------------------------------------ //

// Create a world-object containing the returned array
// ------------------------------------------------------------ //

// Wrap world-objects in an outer map()-function

// ------------------------------------------------------------ //

// FUNCTION CALLS
// getCosmereBooks();
// getCosmereCharacters();
// findCharacterById();
// getCharacterIdNameBooks();
// getcharacterBooks();
// getBookCharacters();
// getBooksByIdNameCharacterIds();
// mapIds();
// logWorldCharactersId();
// mapTitles();
insertCharacterObjectsInBooksMap();
placeContext();

// getCoppermindName();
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
//         const response = await fetch(cosmereTrackerCharacters);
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
