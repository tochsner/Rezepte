// Menüs für feierliche Anlässe. Die Einträge verweisen auf die ids in recipes.js.
export const menus = [
  {
    id: 'silvester',
    occasion: 'Silvester',
    courses: [
      { course: 'Vorspeise', recipeId: 'raeucherlachs' },
      { course: 'Hauptgang', recipeId: 'kaesefondue' },
      { course: 'Dessert', recipeId: 'schoggimousse' },
    ],
  },
  {
    id: 'weihnachten',
    occasion: 'Weihnachten',
    courses: [
      { course: 'Vorspeise', recipeId: 'kuerbiscremesuppe' },
      { course: 'Hauptgang', recipeId: 'filet-im-teig' },
      { course: 'Dessert', recipeId: 'apfelstrudel' },
    ],
  },
  {
    id: 'ostern',
    occasion: 'Ostern',
    courses: [
      { course: 'Vorspeise', recipeId: 'baerlauchsuppe' },
      { course: 'Hauptgang', recipeId: 'lammbraten' },
      { course: 'Dessert', recipeId: 'quark-rhabarber' },
    ],
  },
  {
    id: 'geburtstag',
    occasion: 'Geburtstag',
    courses: [
      { course: 'Vorspeise', recipeId: 'bruschetta' },
      { course: 'Hauptgang', recipeId: 'wiener-schnitzel' },
      { course: 'Dessert', recipeId: 'sachertorte' },
    ],
  },
  {
    id: 'erster-august',
    occasion: '1. August',
    courses: [
      { course: 'Vorspeise', recipeId: 'tomaten-mozzarella' },
      { course: 'Hauptgang', recipeId: 'geschnetzeltes' },
      { course: 'Dessert', recipeId: 'meringues' },
    ],
  },
  {
    id: 'muttertag',
    occasion: 'Muttertag',
    courses: [
      { course: 'Vorspeise', recipeId: 'spargelsalat' },
      { course: 'Hauptgang', recipeId: 'zitronenpoulet' },
      { course: 'Dessert', recipeId: 'erdbeerquarktoertli' },
    ],
  },
  {
    id: 'vegetarisch',
    occasion: 'Vegetarisches Festessen',
    courses: [
      { course: 'Vorspeise', recipeId: 'randencarpaccio' },
      { course: 'Hauptgang', recipeId: 'steinpilzrisotto' },
      { course: 'Dessert', recipeId: 'gebrannte-creme' },
    ],
  },
]
