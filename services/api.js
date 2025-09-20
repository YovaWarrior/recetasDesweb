export const API = {
  categories: 'https://www.themealdb.com/api/json/v1/1/categories.php',
  mealsByCategory: (category) => `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`,
};

export async function fetchJSON(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      const msg = `Error HTTP ${res.status} al consultar ${url}`;
      console.error(msg);
      throw new Error(msg);
    }
    return res.json();
  } catch (e) {
    console.error('fetchJSON failure:', e);
    throw e;
  }
}
