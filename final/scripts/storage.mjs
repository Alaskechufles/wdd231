// localStorage helpers: saved (favorite) businesses and the preferred sort order

const FAVORITES_KEY = "emprendeaqp-favorites";
const SORT_KEY = "emprendeaqp-sort";

/* List of saved business ids, e.g. [3, 7, 12] */
export function getFavorites() {
  try {
    const ids = JSON.parse(localStorage.getItem(FAVORITES_KEY));
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

/* Adds or removes a business and returns true when it is now saved */
export function toggleFavorite(id) {
  const favorites = getFavorites();
  const isSaved = favorites.includes(id);
  const updated = isSaved ? favorites.filter((favoriteId) => favoriteId !== id) : [...favorites, id];
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  return !isSaved;
}

export function getSortPreference() {
  return localStorage.getItem(SORT_KEY);
}

export function saveSortPreference(value) {
  localStorage.setItem(SORT_KEY, value);
}
