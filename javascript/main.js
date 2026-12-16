// ------------------------------------------------------------ //

// filter characters by choice of book
function filterCharactersByBooks(bookChoiceId, characters, books) {
  // find book matching the selected book (by id)
  const selectedBook = books.find((book) => book.id === bookChoiceId);

  // get the selected books Characters-array
  let charactersFullString = selectedBook.characters;
  console.log(charactersFullString);

  //   create a mapped array where slice => removes "/api/characters/" from value of character-id in books-array
  const characterIds = charactersFullString.map((characterId) => {
    return characterId.slice(16);
  });

  const filteredCharacters = characters.filter((character) =>
    characterIds.includes(character.id),
  );

  console.log(filteredCharacters);
  return filteredCharacters;
}
