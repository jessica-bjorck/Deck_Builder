// EVENTLISTENERS: BUTTONS //

// ------------------------------------------------------------ //

// Event books-button
// Choose book and render characters-radio buttons
const bookButton = document.querySelector(".bookButton");

const radioBooks = document.querySelector(".radioBooks");
const radioCharacters = document.querySelector(".radioCharacters");
const fieldContainerCharacters = document.querySelector(
  ".fieldContainerCharacters",
);

bookButton.addEventListener("click", async () => {
  const characters = await getCharacters();
  const books = await getBooks();

  // the chosen radio-button
  const selectedBook = document.querySelector("input[name='book']:checked");
  const selectedBookId = selectedBook.value;

  //   get filtered array
  const filteredCharactersArray = filterCharactersByBooks(
    selectedBookId,
    characters,
    books,
  );

  //   pass selected book into filter-function
  renderRadioCharacters(filteredCharactersArray);

  //   renderRadioItemTemplate(items);
  //   change visibility => show next field
  radioCharacters.classList.remove("hidden");
  fieldContainerCharacters.classList.remove("hidden");

  //   scroll the new part of form into view
  radioCharacters.scrollIntoView({ behavior: "smooth", block: "center" });
  //   highlight new fieldset-border
  radioBooks.style.borderColor = "gray";
});

// ------------------------------------------------------------ //

// Event character-button
// Add "click"-event to choose character-button --> render next part of form + render character- and world-cards
const characterButton = document.querySelector(".characterButton");

characterButton.addEventListener("click", async () => {
  const characters = await getCharacters();
  const items = await getItems();
  const nasaImages = await getNasaImagesBySearchWord("Pillars of creation");

  const selectedCharacter = document.querySelector(
    "input[name='character']:checked",
  );
  const selectedCharacterId = selectedCharacter.value;

  //  get elements that contain items
  const radioItems = document.querySelector(".radioItems");
  const fieldContainerItems = document.querySelector(".fieldContainerItems");

  renderRadioItemTemplate(items);
  //   make next part of form available
  radioItems.classList.remove("hidden");
  fieldContainerItems.classList.remove("hidden");

  // find matching character-id and render card
  const chosenCharacter = characters.find((character) => {
    return character.id === selectedCharacterId;
  });
  const cardImg = insertCardImg(nasaImages);
  renderCharacterCard([chosenCharacter], cardImg);

  //   scroll to chosen/created card
  radioItems.scrollIntoView({ behavior: "smooth", block: "center" });

  //   make previous fieldset-border gray
  radioCharacters.style.borderColor = "gray";
});

// ------------------------------------------------------------ //

// Event to item-button
const itemButton = document.querySelector(".itemButton");

itemButton.addEventListener("click", async () => {
  const items = await getItems();
  const weapons = await getWeapons();
  const nasaImages = await getNasaImagesBySearchWord("Supernova remnant");

  //   get the pressed/chosen radio-button
  const selectedItem = document.querySelector("input[name='item']:checked");
  const selectedItemId = selectedItem.id;
  //   find matching item in items-array

  //  get elements that contain weapons
  const radioWeapons = document.querySelector(".radioWeapons");
  const fieldContainerWeapons = document.querySelector(
    ".fieldContainerWeapons",
  );
  renderRadioWeaponTemplate(weapons);

  //   make next part of form available
  radioWeapons.classList.remove("hidden");
  fieldContainerWeapons.classList.remove("hidden");

  const chosenItemCard = items.find((item) => {
    return parseInt(item.id) === parseInt(selectedItemId);
  });

  const cardImg = insertCardImg(nasaImages);
  renderItemCard([chosenItemCard], cardImg);

  //   scroll weapon-field into view
  radioWeapons.scrollIntoView({ behavior: "smooth", block: "center" });

  const radioItems = document.querySelector(".radioItems");
  radioItems.style.borderColor = "gray";
});

// ------------------------------------------------------------ //

// Event weapon-button
const weaponButton = document.querySelector(".weaponButton");

weaponButton.addEventListener("click", async () => {
  const weapons = await getWeapons();
  const nasaImages = await getNasaImagesBySearchWord("Supernova");

  //   get the pressed/chosen radio-button
  const selectedWeapon = document.querySelector("input[name='weapon']:checked");
  const selectedWeaponId = selectedWeapon.id;

  //   find matching item in items-array
  const chosenWeaponCard = weapons.find((weapon) => {
    return parseInt(weapon.id) === parseInt(selectedWeaponId);
  });

  const radioWeapons = document.querySelector(".radioWeapons");

  const cardImg = insertCardImg(nasaImages);
  renderWeaponCard([chosenWeaponCard], cardImg);

  //   scroll cards into view
  const cardTemplateContainer = document.querySelector(
    ".cardTemplateContainer",
  );
  cardTemplateContainer.scrollIntoView({ behavior: "smooth", block: "center" });

  radioWeapons.style.borderColor = "gray";
});
