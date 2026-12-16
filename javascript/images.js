// nasa //

// ------------------------------------------------------------ //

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
