// TEMPLATE: CARD //

// ------------------------------------------------------------ //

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
