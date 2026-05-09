import React, { useState, useEffect } from 'react';
import { getPokemonByName, getPokemonList, getPokemonDetails } from '../services/pokemonService';
import PokemonCard from '../components/PokemonCard';
import PokemonList from '../components/PokemonList';

const DirectorioPokemon = () => {
  const [pokemons, setPokemons] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loadingList, setLoadingList] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [error, setError] = useState(null);
  const [offset, setOffset] = useState(0);
  const limit = 20;

  const loadPokemons = async (nextOffset = 0) => {
    setLoadingList(true);
    setError(null);

    try {
      const data = await getPokemonList({ limit, offset: nextOffset });
      const details = await Promise.all(
        data.results.map(async (pokemonItem) => {
          return getPokemonDetails(pokemonItem.url);
        })
      );
      setPokemons((current) => (nextOffset === 0 ? details : [...current, ...details]));
      setOffset(nextOffset);
    } catch (err) {
      setError(err.message || 'No se pudo cargar la lista de Pokémon.');
    } finally {
      setLoadingList(false);
    }
  };

  const loadPokemonDetail = async (name) => {
    if (!name) return;

    setLoadingDetail(true);
    setError(null);

    try {
      const data = await getPokemonByName(name);
      setSelectedPokemon(data);
    } catch (err) {
      setError(err.message || 'No se pudo cargar el Pokémon.');
    } finally {
      setLoadingDetail(false);
    }
  };

  useEffect(() => {
    loadPokemons(0);
  }, []);

  const handleSearch = async (event) => {
    event.preventDefault();

    if (!searchTerm.trim()) {
      setError('Escribe el nombre de un Pokémon para buscar');
      return;
    }

    await loadPokemonDetail(searchTerm.trim());
  };

  const handleLoadMore = () => {
    loadPokemons(offset + limit);
  };

  const handleSelect = (name) => {
    setSearchTerm(name);
    loadPokemonDetail(name);
  };

  return (
    <div style={{ padding: '24px', fontFamily: 'Arial, sans-serif', color: '#222' }}>
      <h1 style={{ marginBottom: '10px' }}>Directorio de Pokémon</h1>
      <p style={{ marginTop: 0, marginBottom: '24px' }}>
        Busca por nombre o selecciona uno de la lista para ver la ficha completa.
      </p>

      <form onSubmit={handleSearch} style={{ marginBottom: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <input
          type="text"
          value={searchTerm}
          placeholder="Ej. pikachu"
          onChange={(event) => setSearchTerm(event.target.value)}
          style={{ padding: '12px', borderRadius: '12px', border: '1px solid #ccc', minWidth: '220px', flex: '1' }}
        />
        <button type="submit" style={{ padding: '12px 18px', borderRadius: '12px', border: 'none', background: '#0070f3', color: '#fff', cursor: 'pointer' }}>
          Buscar
        </button>
      </form>

      {error && <p style={{ color: 'red', marginBottom: '18px' }}>Error: {error}</p>}

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '24px' }}>
        <div>
          <section>
            <h2 style={{ marginBottom: '14px' }}>Selecciona un Pokémon</h2>
            {loadingDetail && <p>Cargando ficha...</p>}
            {!loadingDetail && selectedPokemon && <PokemonCard pokemon={selectedPokemon} />}
            {!loadingDetail && !selectedPokemon && <p>Selecciona un Pokémon de la lista o usa la búsqueda.</p>}
          </section>
        </div>

        <div>
          <section>
            <h2 style={{ marginBottom: '14px' }}>Lista de Pokémon</h2>
            {loadingList ? (
              <p>Cargando lista de Pokémon...</p>
            ) : (
              <PokemonList pokemons={pokemons} onSelect={handleSelect} />
            )}
          </section>
          <button
            type="button"
            onClick={handleLoadMore}
            disabled={loadingList}
            style={{
              marginTop: '18px',
              padding: '12px 18px',
              borderRadius: '12px',
              border: '1px solid #0070f3',
              background: '#fff',
              color: '#0070f3',
              cursor: 'pointer',
            }}
          >
            Cargar más
          </button>
        </div>
      </div>
    </div>
  );
};

export default DirectorioPokemon;
