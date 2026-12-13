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
  categoryArray,
  fieldsetContainer,
  srcAttribute,
  cardClass,
  categorySpecProp,
) {
  const radioTemplate = document.querySelector(".radioTemplate");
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
