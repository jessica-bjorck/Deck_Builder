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

  characters = characters.results;

  return characters;
}

// fetch books-array
async function getBooks() {
  const response = await fetch(cosmereTrackerBooks);
  let books = await response.json();

  books = books.results;

  console.groupCollapsed(`Check Type - Array: "books"`);

  console.log({
    value: books,
    type: typeof books,
    isArray: Array.isArray(books),
  });

  console.groupEnd();

  return books;
}

async function renderRadioGroups() {
  const books = await getBooks();

  createRadioTemplate(
    books,
    document.querySelector(".radioBooks"),
    "book",
    "radioButtonBook",
    "title",
  );
}

renderRadioGroups();

function createRadioTemplate(
  categoryArray,
  fieldsetContainer,
  nameAttribute,
  categoryClass,
  categorySpecProp,
) {
  const radioTemplate = document.querySelector(".radioTemplate");
  categoryArray.forEach((category) => {
    // clone radio-button template
    const cloneRadioTemplate = radioTemplate.content.cloneNode(true);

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
  console.log(nasaImages.collection.items);
  console.log(nasaImages.collection.items.length);
  console.log(index);
  console.log(typeof index);
  console.log(nasaImages.collection.items[index]);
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
insertCardImg("star cluster", ".one", 2);
insertCardImg("planet horizon", ".two");
insertCardImg("supernova Remnant", ".three");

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
