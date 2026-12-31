export const courses = ['Vorspeise', 'Hauptgang', 'Dessert']

// Suppen und Salate zählen als Vorspeise, Süssspeisen als Dessert.
const byCategory = { Suppe: 'Vorspeise', Salat: 'Vorspeise', Süssspeise: 'Dessert' }

export function courseOf(recipe) {
  return byCategory[recipe.category] ?? recipe.category
}
