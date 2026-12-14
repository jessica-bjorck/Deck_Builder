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
  "https://www.cosmeretracker.com/api/characters?pageSize=30&sort=name&include=relations";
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
  const items = response.json();

  return items;
}

// ------------------------------------------------------------ //

async function renderRadioBooks() {
  const books = await getBooks();

  // send books-array into function - create radio-template
  createRadioTemplate(
    books,
    document.querySelector(".radioBooks"),
    "book",
    "radioButtonBook",
    "title",
  );
}

// ------------------------------------------------------------ //

function renderRadioCharacters(filteredArray) {
  console.log("Rendering characters:", filteredArray);
  createRadioTemplate(
    filteredArray,
    document.querySelector(".radioCharacters"),
    "character",
    "radioButtonCharacter",
    "name",
  );
}

renderRadioBooks();

// ------------------------------------------------------------ //

function createRadioTemplate(
  categoryArray,
  fieldsetContainer,
  nameAttribute,
  categoryClass,
  categorySpecProp,
) {
  const radioTemplate = document.querySelector(".radioTemplate");

  //   remove characters from previous chocie of book => render the newly chosen book
  fieldsetContainer.replaceChildren();

  categoryArray.forEach((category) => {
    // clone radio-button template
    const cloneRadioTemplate = radioTemplate.content.cloneNode(true);

    // Insert title/name-property of the categoryArray (=> use [] instead of dot-notation)
    cloneRadioTemplate.querySelector("label").textContent =
      category[categorySpecProp];

    // insert attribute-values
    cloneRadioTemplate.querySelector("label").htmlFor =
      category[categorySpecProp];
    cloneRadioTemplate.querySelector("input").id = category[categorySpecProp];

    cloneRadioTemplate.querySelector("input").name = nameAttribute;
    cloneRadioTemplate.querySelector("input").className = categoryClass;
    cloneRadioTemplate.querySelector("input").value = category.id;

    // append button to the fieldsetContainer (that will be passed in as an argument)
    fieldsetContainer.appendChild(cloneRadioTemplate);
  });
}

// ------------------------------------------------------------ //

async function renderRadioItemTemplate() {
  const response = await fetch("/data/items.json");
  const items = await response.json();

  const radioItemTemplate = document.querySelector(".radioItemTemplate");

  items.forEach((item) => {
    // clone radioItem-button template
    const cloneRadioItemTemplate = radioItemTemplate.content.cloneNode(true);

    // insert item-name
    cloneRadioItemTemplate.querySelector("label").textContent = item.itemName;

    // insert attribute-values
    cloneRadioItemTemplate.querySelector("label").htmlFor = item.id;
    cloneRadioItemTemplate.querySelector("input").id = item.id;

    // insert radio-group in fieldset container
    const fieldContainerItems = document.querySelector(".fieldContainerItems");

    fieldContainerItems.appendChild(cloneRadioItemTemplate);
  });
}

// ------------------------------------------------------------ //

// filter characters by choice of book
async function filterCharactersByBooks(bookChoiceId) {
  const response = await fetch(cosmereTrackerBooks);
  let booksArray = await response.json();

  const respons = await fetch(cosmereTrackerCharacters);
  let charactersArray = await respons.json();

  //   make into results-arrays
  booksArray = booksArray.results;
  charactersArray = charactersArray.results;

  // find book matching the selected book (by id)
  const selectedBook = booksArray.find((book) => book.id === bookChoiceId);

  // get the selected books Characters-array
  let charactersFullString = selectedBook.characters;
  console.log(charactersFullString);

  //   create a mapped array where slice => removes "/api/characters/" from value of character-id in books-array
  const characterIds = charactersFullString.map((characterId) => {
    return characterId.slice(16);
  });

  const filteredCharacters = charactersArray.filter((character) =>
    characterIds.includes(character.id),
  );

  console.log(filteredCharacters);
  return filteredCharacters;
}

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

// Create and render cards - different categories //

// create card template
function createCardTemplate(categoryArray, categorySpecificProp, imageClass) {
  const cardTemplate = document.querySelector(".cardTemplate");

  categoryArray.forEach((category) => {
    const cloneCardTemplate = cardTemplate.content.cloneNode(true);

    // get h3-element
    cloneCardTemplate.querySelector(".cardHeading").textContent =
      category[categorySpecificProp];
    cloneCardTemplate.querySelector("img").className = imageClass;

    const cardTemplateContainer = document.querySelector(
      ".cardTemplateContainer",
    );
    // append to the placed div-container
    cardTemplateContainer.appendChild(cardTemplate);
  });
}

async function renderCardTemplate() {
  const characters = await getCharacters();
  const items = await getItems();

  createCardTemplate(characters, "name", ".itemCardClass");
  insertCardImg("Pillars of creation", ".itemCardClass");
}

renderCardTemplate();
// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

// EventListeners Buttons

// Choose book and render characters-radio buttons
const bookButton = document.querySelector(".bookButton");

const radioBooks = document.querySelector(".radioBooks");
const radioCharacters = document.querySelector(".radioCharacters");
const fieldContainerCharacters = document.querySelector(
  ".fieldContainerCharacters",
);

bookButton.addEventListener("click", async () => {
  // the chosen radio-button
  const selectedBook = document.querySelector("input[name='book']:checked");
  const selectedBookId = selectedBook.value;

  //   get filtered array
  const filteredCharactersArray = await filterCharactersByBooks(selectedBookId);

  //   pass selected book into filter-function
  renderRadioCharacters(filteredCharactersArray);

  //   change visibility => show next field
  radioCharacters.style.display = "block";

  fieldContainerCharacters.style.display = "block";
});

// ------------------------------------------------------------ //

// Add "click"-event to choose character-button --> render next part of form + render character- and world-cards

const characterButton = document.querySelector(".characterButton");

characterButton.addEventListener("click", async () => {
  let response = await fetch(cosmereTrackerCharacters);
  let charactersCharactersArray = await response.json();
  charactersCharactersArray = charactersCharactersArray.results;

  const selectedCharacter = document.querySelector(
    "input[name='character']:checked",
  );
  const selectedCharacterId = selectedCharacter.value;

  //  get elements that contain items
  const radioItems = document.querySelector(".radioItems");
  const fieldContainerItems = document.querySelector(".fieldContainerItems");

  //   make next part of form available
  radioItems.style.display = "block";
  fieldContainerItems.style.display = "block";

  // find matching character-id
  const chosenCharacter = charactersCharactersArray.find((character) => {
    return character.id === selectedCharacterId;
  });
});

// ------------------------------------------------------------ //

const itemButton = document.querySelector(".itemButton");

(itemButton.addEventListener("click", async () => {
  const response = await fetch("/data/items.json");
  const items = await response.json();

  const selectedItem = document.querySelector("input[name='item']:checked");
  const selectedItemId = selectedItem.id;

  //   find matching item in items-array
  const chosenItemCard = items.find((item) => {
    item.id === selectedItemId;
  });
  return chosenItemCard;
  //   console.table(chosenCharacter);
  //   console.log(chosenCharacter.name);
}),
  // ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

  // nasa //

  // get random index for items(images)-array
  function getRandomImgIndex(num) {
    const randomIndex = Math.floor(Math.random() * num + 1);
    return randomIndex;
  });

// ------------------------------------------------------------ //

// function to fetch image based on search word
async function getNasaImagesBySearchWord(searchWord) {
  const nasaImageApi = `https://images-api.nasa.gov/search?q=${encodeURIComponent(searchWord)}&center=GSFC&media_type=image&page_size=10`;

  const response = await fetch(nasaImageApi);
  const nasaImages = await response.json();

  return nasaImages;
}

// ------------------------------------------------------------ //

// pass nasaImages as argument to extract different instances/constellations/ways to get image/es
function getImageSetup(nasaImages, index) {
  const cardImages = nasaImages.collection.items[index].links[0].href;
  //   console.log(nasaImages.collection.items);
  //   console.log(nasaImages.collection.items.length);
  //   console.log(index);
  //   console.log(typeof index);
  //   console.log(nasaImages.collection.items[index]);
  return cardImages;
}

// ------------------------------------------------------------ //

// render cardImg in card-template
async function insertCardImg(searchWord, imageclass, index = null) {
  const nasaImages = await getNasaImagesBySearchWord(searchWord);

  if (index === null) {
    const numberOfImages = nasaImages.collection.items.length - 1;
    const randomIndex = getRandomImgIndex(numberOfImages);
    index = randomIndex;
  }

  const cardImg = getImageSetup(nasaImages, index);

  const figureImage = document.querySelector(imageclass);

  figureImage.setAttribute("src", cardImg);
}

// ------------------------------------------------------------ //

// call function for different card-categories
// insertCardImg("star cluster", ".bookImgClass", 2);
// insertCardImg("planet horizon", ".characterImgClass");
// insertCardImg("supernova Remnant", ".itemImgClass");

// ------------------------------------------------------------ //

// Insert Background image
async function setBackgroundImg() {
  const starClusterApi =
    "https://images-api.nasa.gov/search?q=star+cluster&media_type=image&page_size=14";

  const response = await fetch(starClusterApi);
  const starClusterImages = await response.json();

  const backgroundImg = starClusterImages.collection.items[12].links[3].href;

  const body = document.querySelector("body");
  body.style.backgroundImage = `url(${backgroundImg})`;
}

setBackgroundImg();

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

// FUNCTION CALLS //
