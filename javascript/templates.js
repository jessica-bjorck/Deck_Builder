// render template-card

// First: make the first steps in form, then come back here

// async function renderCard() {
//   const charactersCardArray = await getCharacters();
//   const worldsCardArray = await getWorlds();

//   // create card-template
//   createCardTemplate(
//     charactersCardArray,

//     "radioButtonBook",
//     "title",
//   );

//   createCardTemplate(
//     worldsCardArray,
//     "character",
//     "radioButtonCharacter",
//     "name",
//   );
// }

// renderCard();

// function createRadioTemplate(
//   cardCategoryArray,
//   srcAttribute,
//   altAttribute,
//   cardImgClass,
//   categorySpecClassName,
// ) {
//   const cardTemplate = document.querySelector(".cardTemplate");
//   cardCategoryArray.forEach((category) => {
//     // clone card-template
//     const cloneCardTemplate = cardTemplate.content.cloneNode(true);
//     cloneCardTemplate.querySelector("label").textContent =
//       category[cardSpecProp];
//     // create figureClass (category-based)
//     const figureClassCard = (cloneCardTemplate.querySelector(
//       "figure",
//     ).className = `${category[categorySpecClassName]}`);

//     console.groupCollapsed(`Check Type - Array: "figureClassCard"`);

//     console.log({
//       value: figureClassCard,
//       type: typeof figureClassCard,
//       isArray: Array.isArray(figureClassCard),
//     });

//     console.groupEnd();

//     // insert img attribute-values
//     cloneCardTemplate.querySelector("img").className = cardImgClass;
//     cloneCardTemplate.querySelector("img").src = srcAttribute;
//     cloneCardTemplate.querySelector("img").alt = altAttribute;

//     // append button to the fieldsetContainer (that will be passed in as an argument)
//     figureContainer.appendChild(cloneRadioTemplate);
//   });
// }

// // FUNCTION CALLS //

// getCharacters();
// getWorlds();
