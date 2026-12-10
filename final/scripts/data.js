// Loads the directory data (businesses, categories and districts) from the local JSON file

const DATA_URL = "data/businesses.json";

/* Returns the data object, or null when it cannot be loaded */
export async function getDirectory() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Could not load the directory data:", error);
    return null;
  }
}
