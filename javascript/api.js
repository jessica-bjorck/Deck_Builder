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

// render character-card
function renderCharacterCard(characters, cardImg) {
  // call create card-template function
  createCardTemplate(
    characters,
    "name",
    "characterImgClass",
    cardImg,
    "Character",
  );
}

// ------------------------------------------------------------ //

// render item-card
function renderItemCard(items, cardImg) {
  // create card
  createCardTemplate(items, "name", "itemImgClass", cardImg, "Fabrial");
}

// ------------------------------------------------------------ //

// render weapon-card
function renderWeaponCard(weapons, cardImg) {
  // create card
  createCardTemplate(weapons, "name", "weaponImgClass", cardImg, "Weapon");
}

// ------------------------------------------------------------ //

function renderRadioCharacters(filteredArray) {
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
  const legend = fieldsetContainer.querySelector("legend");
  fieldsetContainer.replaceChildren(legend);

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

function renderRadioItemTemplate(items) {
  const radioItemTemplate = document.querySelector(".radioItemTemplate");

  items.forEach((item) => {
    // clone radioItem-button template
    const cloneRadioItemTemplate = radioItemTemplate.content.cloneNode(true);

    // insert item-name
    cloneRadioItemTemplate.querySelector("label").textContent = item.name;

    // insert attribute-values
    cloneRadioItemTemplate.querySelector("label").htmlFor = item.id;
    cloneRadioItemTemplate.querySelector("input").id = item.id;

    // insert radio-group in fieldset container
    const radioItems = document.querySelector(".radioItems");

    radioItems.appendChild(cloneRadioItemTemplate);
  });
}

// ------------------------------------------------------------ //

function renderRadioWeaponTemplate(weapons) {
  const radioWeaponTemplate = document.querySelector(".radioWeaponTemplate");

  weapons.forEach((weapon) => {
    // clone radioItembutton template (reuse item-template)
    const cloneRadioWeaponTemplate =
      radioWeaponTemplate.content.cloneNode(true);

    // insert weapon-name
    cloneRadioWeaponTemplate.querySelector("label").textContent = weapon.name;

    // insert attribute-values
    cloneRadioWeaponTemplate.querySelector("label").htmlFor = weapon.id;
    cloneRadioWeaponTemplate.querySelector("input").id = weapon.id;

    // insert radio-group in fieldset container
    const radioWeapons = document.querySelector(".radioWeapons");

    radioWeapons.appendChild(cloneRadioWeaponTemplate);
  });
}

// ------------------------------------------------------------ //

// filter characters by choice of book
function filterCharactersByBooks(bookChoiceId, characters, books) {
  // find book matching the selected book (by id)
  const selectedBook = books.find((book) => book.id === bookChoiceId);

  // get the selected books Characters-array
  let charactersFullString = selectedBook.characters;
  console.log(charactersFullString);

  //   create a mapped array where slice => removes "/api/characters/" from value of character-id in books-array
  const characterIds = charactersFullString.map((characterId) => {
    return characterId.slice(16);
  });

  const filteredCharacters = characters.filter((character) =>
    characterIds.includes(character.id),
  );

  console.log(filteredCharacters);
  return filteredCharacters;
}

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

// Create and render cards - different categories //

// create card template
function createCardTemplate(
  categoryArray,
  categorySpecificProp,
  imageClass,
  cardImg,
  type,
) {
  const cardTemplate = document.querySelector(".cardTemplate");

  categoryArray.forEach((category) => {
    const cloneCardTemplate = cardTemplate.content.cloneNode(true);

    // get h3-element
    cloneCardTemplate.querySelector(".cardHeading").textContent =
      category[categorySpecificProp];
    cloneCardTemplate.querySelector(".cardLabel").textContent = type;
    cloneCardTemplate.querySelector("img").className = imageClass;
    cloneCardTemplate.querySelector("img").src = cardImg;

    const cardTemplateContainer = document.querySelector(
      ".cardTemplateContainer",
    );
    // append to the placed div-container
    cardTemplateContainer.appendChild(cloneCardTemplate);
  });
}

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
  const characters = await getCharacters();
  const books = await getBooks();

  // the chosen radio-button
  const selectedBook = document.querySelector("input[name='book']:checked");
  const selectedBookId = selectedBook.value;

  //   get filtered array
  const filteredCharactersArray = filterCharactersByBooks(
    selectedBookId,
    characters,
    books,
  );

  //   pass selected book into filter-function
  renderRadioCharacters(filteredCharactersArray);

  //   renderRadioItemTemplate(items);
  //   change visibility => show next field
  radioCharacters.classList.remove("hidden");
  fieldContainerCharacters.classList.remove("hidden");

  //   scroll the new part of form into view
  radioCharacters.scrollIntoView({ behavior: "smooth", block: "center" });
  //   highlight new fieldset-border
  radioBooks.style.borderColor = "gray";
});

// ------------------------------------------------------------ //

// Add "click"-event to choose character-button --> render next part of form + render character- and world-cards

const characterButton = document.querySelector(".characterButton");

characterButton.addEventListener("click", async () => {
  const characters = await getCharacters();
  const items = await getItems();
  const nasaImages = await getNasaImagesBySearchWord("Pillars of creation");

  const selectedCharacter = document.querySelector(
    "input[name='character']:checked",
  );
  const selectedCharacterId = selectedCharacter.value;

  //  get elements that contain items
  const radioItems = document.querySelector(".radioItems");
  const fieldContainerItems = document.querySelector(".fieldContainerItems");

  renderRadioItemTemplate(items);
  //   make next part of form available
  radioItems.classList.remove("hidden");
  fieldContainerItems.classList.remove("hidden");

  // find matching character-id and render card
  const chosenCharacter = characters.find((character) => {
    return character.id === selectedCharacterId;
  });
  const cardImg = insertCardImg(nasaImages);
  renderCharacterCard([chosenCharacter], cardImg);

  //   scroll to chosen/created card
  radioItems.scrollIntoView({ behavior: "smooth", block: "center" });

  //   make previous fieldset-border gray
  radioCharacters.style.borderColor = "gray";
});

// ------------------------------------------------------------ //

// Event to item-button
const itemButton = document.querySelector(".itemButton");

itemButton.addEventListener("click", async () => {
  const items = await getItems();
  const weapons = await getWeapons();
  const nasaImages = await getNasaImagesBySearchWord("Supernova remnant");

  //   get the pressed/chosen radio-button
  const selectedItem = document.querySelector("input[name='item']:checked");
  const selectedItemId = selectedItem.id;
  //   find matching item in items-array

  //  get elements that contain weapons
  const radioWeapons = document.querySelector(".radioWeapons");
  const fieldContainerWeapons = document.querySelector(
    ".fieldContainerWeapons",
  );
  renderRadioWeaponTemplate(weapons);

  //   make next part of form available
  radioWeapons.classList.remove("hidden");
  fieldContainerWeapons.classList.remove("hidden");

  const chosenItemCard = items.find((item) => {
    return parseInt(item.id) === parseInt(selectedItemId);
  });

  const cardImg = insertCardImg(nasaImages);
  renderItemCard([chosenItemCard], cardImg);

  //   scroll weapon-field into view
  radioWeapons.scrollIntoView({ behavior: "smooth", block: "center" });

  const radioItems = document.querySelector(".radioItems");
  radioItems.style.borderColor = "gray";
});

// ------------------------------------------------------------ //

// Event weapon-button
const weaponButton = document.querySelector(".weaponButton");

weaponButton.addEventListener("click", async () => {
  const weapons = await getWeapons();
  const nasaImages = await getNasaImagesBySearchWord("Supernova");

  //   get the pressed/chosen radio-button
  const selectedWeapon = document.querySelector("input[name='weapon']:checked");
  const selectedWeaponId = selectedWeapon.id;

  //   find matching item in items-array
  const chosenWeaponCard = weapons.find((weapon) => {
    return parseInt(weapon.id) === parseInt(selectedWeaponId);
  });

  const radioWeapons = document.querySelector(".radioWeapons");

  const cardImg = insertCardImg(nasaImages);
  renderWeaponCard([chosenWeaponCard], cardImg);

  //   scroll cards into view
  const cardTemplateContainer = document.querySelector(
    ".cardTemplateContainer",
  );
  cardTemplateContainer.scrollIntoView({ behavior: "smooth", block: "center" });

  radioWeapons.style.borderColor = "gray";
});

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

// nasa //

// get random index for items(images)-array
function getRandomImgIndex(num) {
  const randomIndex = Math.floor(Math.random() * num + 1);
  return randomIndex;
}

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
  console.log(cardImages);
  return cardImages;
}

// ------------------------------------------------------------ //

// render cardImg in card-template
function insertCardImg(nasaImages, index = null) {
  if (index === null) {
    const numberOfImages = nasaImages.collection.items.length;
    const randomIndex = getRandomImgIndex(numberOfImages - 1);

    if (numberOfImages < 2) {
      randomIndex = 0;
    }

    index = randomIndex;
  }

  const cardImg = getImageSetup(nasaImages, index);
  return cardImg;
}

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

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

// FUNCTION CALLS //
setBackgroundImg();
