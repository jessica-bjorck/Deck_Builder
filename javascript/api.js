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
// get random index for items(images)-array
function getRandomImgIndex(num) {
  const randomIndex = Math.floor(Math.random() * num + 1);
  return randomIndex;
}

// function to fetch image based on search word
async function getNasaImagesBySearchWord(searchWord) {
  const nasaImageApi = `https://images-api.nasa.gov/search?q=${encodeURIComponent(searchWord)}&center=GSFC&media_type=image&page_size=10`;

  const response = await fetch(nasaImageApi);
  const nasaImages = await response.json();

  return nasaImages;
}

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

// background
//https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e002049/GSFC_20171208_Archive_e002049~large.jpg
// https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001549/GSFC_20171208_Archive_e001549~orig.jpg

insertCardImg("star cluster", ".one", 2);
// insertCardImg("planet horizon", ".two");
// insertCardImg("supernova Remnant", ".three");

// getNasaImageBySearchWord("star cluster");
// getNasaImageBySearchWord("sun flare");
// getNasaImageBySearchWord("saturn");
// getNasaImageBySearchWord("nebula");

// getNasaImageBySearchWord("starburst galaxy");
//!!
// getNasaImageBySearchWord("sun sdo");
// getNasaImageBySearchWord("planetary nebula");
// getNasaImageBySearchWord("supernova remnant");
// getNasaImage("pillars of creation");

// abilities/powers
// getNasaImageBySearchWord("dark matter");

// few interesting
// getNasaImageBySearchWord("sun surface");

// a few interesting img for worlds
// getNasaImageBySearchWord("exoplanet surface");
