// coppermind //
const apiUrl = "https://www.cosmeretracker.com/api";
let search = "";
let pageId = "";
// const coppermindSearchComponent = `https://coppermind.net/w/api.php?action=query&list=search&srsearch=//${encodeURIComponent(search)}&format=json&origin=*`;
// const coppermindPageId = `https://coppermind.net/w/api.php?action=query&prop=extracts&explaintext=1&exintro=1&pageids=${encodeURIComponent(pageid)}&formatversion=2&format=json&origin=*`;

// ------------------------------------------------------------ //

// cosmeretracker //
// include=relations -> include nested references to each other --->worlds<--->books<--->characters<---
const cosmereTrackerCharacters =
  "https://www.cosmeretracker.com/api/characters?pageSize=30&sort=name&include=relations";
const cosmereTrackerWorlds =
  "https://www.cosmeretracker.com/api/worlds?pageSize=20&sort=name&include=relations";
const cosmereTrackerBooks =
  "https://www.cosmeretracker.com/api/books?pageSize=20&sort=title&include=relations";

// ------------------------------------------------------------ //

// NASA api //
// Base-api
const nasaApi = "https://images-api.nasa.gov";

// Search for image
// const nasaImageApi = `https://images-api.nasa.gov/search?q=//${encodeURIComponent(search)}&media_type=image&page_size=10`;

// ------------------------------------------------------------ //

// FUNCTIONS FETCH API //

// NASA //
// function to fetch image based on search word
async function getNasaImage(searchWord) {
  const nasaImageApi = `https://images-api.nasa.gov/search?q=${encodeURIComponent(searchWord)}&center=GSFC&media_type=image&page_size=10`;

  const response = await fetch(nasaImageApi);
  const nasaImg = await response.json();

  //   get length of array minus 1 to be able to start att index 1
  //  use array.length to cover cases where length < 10 (the query-limit)
  const num = nasaImg.collection.items.length - 1;
  //   get random image between index 1 and the length of the array
  const cardImg =
    nasaImg.collection.items[Math.floor(Math.random() * num + 1)].links[0].href;

  return cardImg;
}

// render cardImg in card-template
async function insertCardImg() {
  const cardImg = await getNasaImage("Pillars of creation");

  const figureImage = document.querySelector(".cardFigure img");

  figureImage.setAttribute("src", cardImg);
  console.groupCollapsed(`Check Type - Array: "insertCardImg"`);

  console.log({
    value: cardImg,
    type: typeof insertCardImg,
    isArray: Array.isArray(insertCardImg),
  });

  console.groupEnd();

  return;
}

insertCardImg();

// getNasaImageApi("star cluster");
// getNasaImageApi("sun flare");
// getNasaImageApi("saturn");
// getNasaImageApi("nebula");

// getNasaImageApi("starburst galaxy");
//!!
// getNasaImageApi("sun sdo");
// getNasaImageApi("planetary nebula");
// getNasaImageApi("supernova remnant");
// getNasaImage("pillars of creation");

// abilities/powers
// getNasaImageApi("dark matter");

// few interesting
// getNasaImageApi("sun surface");

// a few interesting img for worlds
// getNasaImageApi("exoplanet surface");
