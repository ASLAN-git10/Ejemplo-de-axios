import React from 'react';

const PokemonList = ({ pokemons, onSelect }) => {
  if (!pokemons || pokemons.length === 0) {
    return <p>No hay Pokémon disponibles en este momento.</p>;
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
      gap: '16px',
      marginTop: '16px',
    }}>
      {pokemons.map((pokemon) => (
        <button
          key={pokemon.name}
          type="button"
          onClick={() => onSelect(pokemon.name)}
          style={{
            border: '1px solid #ccc',
            borderRadius: '16px',
            background: '#ffffff',
            padding: '16px',
            cursor: 'pointer',
            textTransform: 'capitalize',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
            transition: 'transform 0.2s ease, border-color 0.2s ease',
          }}
          onMouseOver={(event) => event.currentTarget.style.transform = 'scale(1.03)'}
          onMouseOut={(event) => event.currentTarget.style.transform = 'scale(1)'}
        >
          {pokemon.sprites?.front_default && (
            <img
              src={pokemon.sprites.front_default}
              alt={pokemon.name}
              style={{ width: '96px', height: '96px', objectFit: 'contain' }}
            />
          )}
          <span style={{ fontWeight: '700' }}>{pokemon.name}</span>
          <span style={{ fontSize: '14px', color: '#555' }}>
            {pokemon.types?.map((typeInfo) => typeInfo.type.name).join(', ')}
          </span>
        </button>
      ))}
    </div>
  );
};

export default PokemonList;
