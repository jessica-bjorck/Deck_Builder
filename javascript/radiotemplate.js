// TEMPLATE: RADIO BUTTON-GROUPS //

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

// Render filtered characters
function renderRadioCharacters(filteredArray) {
  createRadioTemplate(
    filteredArray,
    document.querySelector(".radioCharacters"),
    "character",
    "radioButtonCharacter",
    "name",
  );
}

// ------------------------------------------------------------ //

// Render book-template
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

// Render item-template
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

// Render weapon-template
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

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++ //

// FUNCTION CALLS //
renderRadioBooks();
