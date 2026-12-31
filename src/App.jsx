import { useState } from 'react'
import { pantryItems, seasons } from './categories.js'
import { courseOf, courses } from './courses.js'
import { diets } from './diets.js'
import { menus } from './menus.js'
import { recipes } from './recipes.js'
import './App.css'

function RecipeList({ items, filters, selectedCourses }) {
  const visible = items.filter(
    (recipe) =>
      filters.every((key) => recipe[key]) &&
      (selectedCourses.length === 0 ||
        selectedCourses.includes(courseOf(recipe))),
  )

  if (visible.length === 0) {
    return <p>Kein Rezept passt zu diesen Filtern.</p>
  }

  return (
    <ul className="recipe-list">
      {visible.map((recipe) => (
        <li key={recipe.id}>
          <h2>{recipe.name}</h2>
          <p>
            {recipe.course ?? recipe.category} · {recipe.minutes} Min.
            {diets
              .filter((diet) => recipe[diet.key])
              .map((diet) => ` · ${diet.label}`)}
          </p>
          <details>
            <summary>Zubereitung ({recipe.servings ?? '4 Portionen'})</summary>
            <h3>Zutaten</h3>
            <ul>
              {recipe.ingredients.map((ingredient) => (
                <li key={ingredient}>{ingredient}</li>
              ))}
            </ul>
            <h3>So geht’s</h3>
            <ol>
              {recipe.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </details>
        </li>
      ))}
    </ul>
  )
}

function App() {
  const [view, setView] = useState('recipes')
  const [filters, setFilters] = useState([])
  const [selectedCourses, setSelectedCourses] = useState([])

  function toggleCourse(course) {
    setSelectedCourses((current) =>
      current.includes(course)
        ? current.filter((item) => item !== course)
        : [...current, course],
    )
  }

  function toggleFilter(key) {
    setFilters((current) =>
      current.includes(key)
        ? current.filter((item) => item !== key)
        : [...current, key],
    )
  }

  return (
    <main>
      <nav className="views">
        <button
          type="button"
          aria-pressed={view === 'recipes'}
          onClick={() => setView('recipes')}
        >
          Rezepte
        </button>
        <button
          type="button"
          aria-pressed={view === 'menus'}
          onClick={() => setView('menus')}
        >
          Festmenüs
        </button>
        <button
          type="button"
          aria-pressed={view === 'pantry'}
          onClick={() => setView('pantry')}
        >
          Aus dem Vorrat
        </button>
        <button
          type="button"
          aria-pressed={view === 'seasons'}
          onClick={() => setView('seasons')}
        >
          Saisonal
        </button>
      </nav>

      <fieldset className="filters">
        <legend>Gang</legend>
        {courses.map((course) => (
          <label key={course}>
            <input
              type="checkbox"
              checked={selectedCourses.includes(course)}
              onChange={() => toggleCourse(course)}
            />
            {course}
          </label>
        ))}
      </fieldset>

      <fieldset className="filters">
        <legend>Filter</legend>
        {diets.map((diet) => (
          <label key={diet.key}>
            <input
              type="checkbox"
              checked={filters.includes(diet.key)}
              onChange={() => toggleFilter(diet.key)}
            />
            {diet.label}
          </label>
        ))}
        <p>Bitte Zutaten auf der Packung prüfen, bei Käse auch das Lab.</p>
      </fieldset>

      {view === 'recipes' && (
        <>
          <h1>Rezepte</h1>
          <RecipeList filters={filters} selectedCourses={selectedCourses} items={recipes} />
        </>
      )}

      {view === 'menus' && (
        <>
          <h1>Festmenüs</h1>
          {menus.map((menu) => (
            <section key={menu.id}>
              <h2>{menu.occasion}</h2>
              <RecipeList filters={filters} selectedCourses={selectedCourses}
                items={menu.courses.map(({ course, recipeId }) => ({
                  ...recipes.find((recipe) => recipe.id === recipeId),
                  course,
                }))}
              />
            </section>
          ))}
        </>
      )}

      {view === 'pantry' && (
        <>
          <h1>Aus dem Vorrat</h1>
          <p>Dafür brauchst du nur: {pantryItems.join(', ')}.</p>
          <RecipeList filters={filters} selectedCourses={selectedCourses} items={recipes.filter((recipe) => recipe.pantry)} />
        </>
      )}

      {view === 'seasons' && (
        <>
          <h1>Saisongemüse</h1>
          {seasons.map((season) => (
            <section key={season.id}>
              <h2>{season.name}</h2>
              <p>{season.vegetables.join(', ')}</p>
              <RecipeList filters={filters} selectedCourses={selectedCourses} items={recipes.filter((recipe) => recipe.season === season.id)} />
            </section>
          ))}
        </>
      )}
    </main>
  )
}

export default App
