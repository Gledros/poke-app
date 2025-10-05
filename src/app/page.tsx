'use client';
import { useEffect, useRef, useState } from 'react';
import { Grid, useGrid } from '@virtual-grid/react';
import Image from 'next/image';
import { Window } from '../components/window';
import { IPokemon } from './api/IPokemon';

const colors = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#F7D02C',
  grass: '#7AC74C',
  ice: '#96D9D6',
  fighting: '#C22E28',
  poison: '#A33EA1',
  ground: '#E2BF65',
  flying: '#A98FF3',
  psychic: '#F95587',
  bug: '#A6B91A',
  rock: '#B6A136',
  ghost: '#735797',
  dragon: '#6F35FC',
  dark: '#705746',
  steel: '#B7B7CE',
  fairy: '#D685AD',
};

function getColor(key: string) {
  return colors[key as keyof typeof colors] || '';
}

export default function Home() {
  const [pokemons, setPokemons] = useState([]);

  const cards = pokemons.map((pokemon: IPokemon, index: number) => (
    <div
      key={index}
      className='overflow-hidden h-full flex flex-col gap-4 px-2'
    >
      <h2 className='text-center text-3xl font-[Pokemon_Solid] tracking-widest'>
        {pokemon.name}
      </h2>

      <div className='flex gap-2'>
        <p>Types:</p>
        {pokemon.types.map((pokemonType: string, index: number) => {
          return (
            <p
              key={index}
              className={`px-2 rounded`}
              style={{ backgroundColor: getColor(pokemonType) }}
            >
              {pokemonType}
            </p>
          );
        })}
      </div>

      {pokemon.image.length > 0 ? (
        <Image
          className='self-center grow'
          src={pokemon.image}
          alt={pokemon.name}
          width={250}
          height={100}
        />
      ) : (
        <Image
          className='self-center grow'
          src='https://upload.wikimedia.org/wikipedia/commons/5/53/Pok%C3%A9_Ball_icon.svg'
          alt={'Pokeball'}
          width={150}
          height={50}
        />
      )}
    </div>
  ));

  useEffect(() => {
    fetch('/api/pokemons')
      .then((response) => response.json())
      .then((data) => setPokemons(data));
  }, []);

  const ref = useRef<HTMLDivElement>(null!);

  const grid = useGrid({
    scrollRef: ref,
    count: 1302, // Hard requirement
    columns: 'auto',
    size: {
      width: 300,
      height: 400,
    },
    padding: 12,
    gap: 30,
  });

  return (
    <>
      <div className='absolute w-full flex top-0 justify-center z-10 py-1'>
        <Image
          src='/pokemon-logo.svg'
          alt='Pokemon logo'
          width={300}
          height={150}
        />
      </div>
      <Window>
        {pokemons.length > 0 ? (
          <div ref={ref} className='h-full overflow-auto'>
            <Grid grid={grid}>
              {(index) => (
                <div
                  key={index}
                  className='border-border/80 bg-accent h-full w-full rounded-lg border overflow-hidden shadow-lg'
                >
                  <p className='m-2'>{index + 1}</p>
                  {cards[index]}
                </div>
              )}
            </Grid>
          </div>
        ) : (
          <div className='flex w-full justify-center h-full'>
            <Image
              className='self-center animate-shake'
              src='https://upload.wikimedia.org/wikipedia/commons/5/53/Pok%C3%A9_Ball_icon.svg'
              alt={'Pokeball'}
              width={250}
              height={100}
            />
          </div>
        )}
      </Window>
    </>
  );
}
