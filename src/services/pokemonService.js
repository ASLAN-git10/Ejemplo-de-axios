import api from '../config/api';

export const getPokemonList = async ({ limit = 20, offset = 0 } = {}) => {
  const response = await api.get('/pokemon', {
    params: { limit, offset },
  });
  return response.data;
};

export const getPokemonByName = async (pokemonName) => {
  const normalizedPokemonName = pokemonName?.toString().trim().toLowerCase();

  if (!normalizedPokemonName) {
    throw new Error('Nombre de Pokémon no válido');
  }

  const response = await api.get(`/pokemon/${encodeURIComponent(normalizedPokemonName)}`);
  return response.data;
};

export const getPokemonDetails = async (url) => {
  if (!url) {
    throw new Error('URL de Pokémon no válida');
  }

  const response = await api.get(url);
  return response.data;
};
