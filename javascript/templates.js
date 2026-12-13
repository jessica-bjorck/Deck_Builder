// render template-card

async function renderCard() {
  const books = await getBooks();
  const characters = await getCharacters();

  // send books-array into function - create radio-template
  createRadioTemplate(
    books,
    document.querySelector(".radioBooks"),
    "book",
    "radioButtonBook",
    "title",
  );
  //  -||- characters-array
  createRadioTemplate(
    characters,
    document.querySelector(".radioCharacters"),
    "character",
    "radioButtonCharacter",
    "name",
  );
}

renderRadioGroups();

function createRadioTemplate(
  cardCategoryArray,
  cardFigure,
  srcAttribute,
  altAttribute,
  cardClass,
  categorySpecProp,
) {
  const cardTemplate = document.querySelector(".cardTemplate");
  cardCategoryArray.forEach((category) => {
    // clone card-template
    const cloneCardTemplate = cardTemplate.content.cloneNode(true);

    // Insert title/name-property of the categoryArray (=> use [] instead of dot-notation)
    cloneCardTemplate.querySelector("label").textContent =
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
