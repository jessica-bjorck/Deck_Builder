// create semi-dynamic function to create a fieldset group of radio-buttons
async function getBooks() {
  const response = await fetch("./data/characters.json");
  const books = await response.json();
  console.log(books);
  return books;
}

// make array available to createRadioTemplate
async function getCategoryArray() {
  const books = await getBooks();

  createRadioTemplate(books, document.querySelector(".radioFieldset"));
}

getCategoryArray();

function createRadioTemplate(categoryArray, fieldsetContainer) {
  const className = "booksClass";
  const attribute = "attributeName";

  const radioTemplate = document.querySelector(".radioTemplate");

  categoryArray.forEach((category) => {
    // clone radio-button template
    const cloneRadioTemplate = radioTemplate.content.cloneNode(true);
    cloneRadioTemplate.querySelector("label").textContent = category.title;
    // insert attribute-values
    cloneRadioTemplate.querySelector("input").name = attribute;
    cloneRadioTemplate.querySelector("label").for = attribute;
    cloneRadioTemplate.querySelector("input").class = className;
    // append button to the fieldsetContainer (that will be passed in as an argument)
    fieldsetContainer.appendChild(cloneRadioTemplate);
  });
}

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
