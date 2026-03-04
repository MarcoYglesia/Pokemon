const SearchInput = document.getElementById('Search');
const SearchButton = document.getElementById('SearchButton');
const PokemonImage = document.getElementById('PokemonImageSprite');
const PokemonCry = document.getElementById('PokemonAudio');

const move1 = document.getElementById('Move1');
const move2 = document.getElementById('Move2');
const move3 = document.getElementById('Move3');
const move4 = document.getElementById('Move4');

let CurrentPokemon = null;

function PokemonMoves(element, moves) {
    element.innerHTML = "";

    moves.forEach(function (move) {
        const moveOption = document.createElement("option");
        moveOption.value = move;
        moveOption.textContent = move;
        element.appendChild(moveOption);
    });
    element.disabled = false;
}

function FindPokemon() {
    const PokemonName = SearchInput.value.trim().toLowerCase();
    fetch("https://pokeapi.co/api/v2/pokemon/" + PokemonName)
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            CurrentPokemon = {
                name: data.name,
                id: data.id,
                sprite: data.sprites.other["home"].front_default,
                cry: data.cries.latest,
                moves: data.moves.map(function(m){
                    return m.move.name;
                })
            }

            PokemonImage.src = CurrentPokemon.sprite;

            PokemonCry.src = CurrentPokemon.cry;

            PokemonMoves(move1, CurrentPokemon.moves);
            PokemonMoves(move2, CurrentPokemon.moves);
            PokemonMoves(move3, CurrentPokemon.moves);
            PokemonMoves(move4, CurrentPokemon.moves);

        })
}

SearchButton.addEventListener('click', FindPokemon);