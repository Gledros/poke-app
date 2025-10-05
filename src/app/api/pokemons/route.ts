export const dynamic = 'force-static';

import { NextResponse } from 'next/server';
import { IPokemon } from '../IPokemon';

const pokemonPromise: (url: string) => Promise<[string[], string]> = (
  url: string,
) =>
  fetch(url)
    .then((r) => r.json())
    .then((pokemon) => {
      const pokeTypes: string[] = pokemon.types.map(
        (pokemonType: {
          slot: number;
          type: { name: string; url: string };
        }) => {
          return pokemonType.type.name;
        },
      );

      return [pokeTypes, pokemon.sprites.front_default || ''];
    });

const pokemonUrls: string[] = [];

export async function GET() {
  const imageUrl = (id: number): string => {
    // Max 649 svgs on dream-world
    if (id < 650)
      return `https://www.centropkmn.com/pokes/dream-world/${id}.svg`;

    return '';
  };

  const pokemons: IPokemon[] | [] = await fetch(
    'https://pokeapi.co/api/v2/pokemon/?limit=1302',
  )
    .then((response) => response.json())
    .then(async (data) =>
      data.results.map(
        (pokemon: { name: string; url: string }, index: number): IPokemon => {
          pokemonUrls.push(pokemon.url);

          return {
            name: pokemon.name,
            types: [''],
            image: imageUrl(index + 1),
          };
        },
      ),
    )
    .catch(() => []);

  if (pokemons.length > 0) {
    const firstBatch = pokemonUrls.slice(0, 500).map((url) => {
      return pokemonPromise(url);
    });

    const secondBatch = pokemonUrls.slice(500, 1000).map((url) => {
      return pokemonPromise(url);
    });

    const thirdBatch = pokemonUrls.slice(1000).map((url) => {
      return pokemonPromise(url);
    });

    const firstBatchTypes = await Promise.all(firstBatch);

    firstBatchTypes.forEach((pokemonData, index) => {
      pokemons[index].types = pokemonData[0];
    });

    const secondBatchTypes = await Promise.all(secondBatch);

    secondBatchTypes.forEach((pokemonData, index) => {
      pokemons[index + 500].types = pokemonData[0];

      // After the Pokemon 649 there are no more SVGs on the dream-world pack
      if (index + 500 > 649) pokemons[index + 500].image = pokemonData[1];
    });

    const thirdBatchTypes = await Promise.all(thirdBatch);

    thirdBatchTypes.forEach((pokemonData, index) => {
      pokemons[index + 1000].types = pokemonData[0];

      // After the Pokemon 649 there are no more SVGs on the dream-world pack
      if (index + 500 > 649) pokemons[index + 500].image = pokemonData[1];
    });
  }

  return NextResponse.json(pokemons, { status: 200 });
}
