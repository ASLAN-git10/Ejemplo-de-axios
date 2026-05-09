import React from 'react';

const PokemonCard = ({ pokemon }) => {
  if (!pokemon) {
    return null;
  }

  const image = pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default;
  const types = pokemon.types?.map((typeInfo) => typeInfo.type.name).join(', ');

  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '16px',
      padding: '18px',
      width: '260px',
      boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
      background: '#fff',
      marginBottom: '20px',
    }}>
      <h2 style={{ textTransform: 'capitalize', marginBottom: '10px' }}>{pokemon.name}</h2>
      {image && (
        <img
          src={image}
          alt={pokemon.name}
          style={{ width: '180px', height: '180px', objectFit: 'contain', marginBottom: '12px' }}
        />
      )}
      <p><strong>Tipos:</strong> {types || 'Desconocido'}</p>
      <p><strong>Altura:</strong> {(pokemon.height / 10).toFixed(1)} m</p>
      <p><strong>Peso:</strong> {(pokemon.weight / 10).toFixed(1)} kg</p>
      <p><strong>HP:</strong> {pokemon.stats?.find((item) => item.stat.name === 'hp')?.base_stat || 'N/A'}</p>
    </div>
  );
};

export default PokemonCard;
