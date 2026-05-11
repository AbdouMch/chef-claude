import styles from "./IngredientsList.module.css"

type IngredientsListProps = {
    ingredients: string[]
    onGetRecipe: () => void
}

export default function IngredientsList({ ingredients, onGetRecipe }: IngredientsListProps) {
    const ingredientsListItems = ingredients.map((ingredient) => (
        <li key={ingredient}>{ingredient}</li>
    ))
    return (
        <section>
            <h2>Ingredients on hand:</h2>
            <ul className={styles.ingredientsList} aria-live="polite">
                {ingredientsListItems}
            </ul>
            {ingredients.length > 3 && (
                <div className={styles.getRecipeContainer}>
                    <div>
                        <h3>Ready for a recipe?</h3>
                        <p>Generate a recipe from your list of ingredients.</p>
                    </div>
                    <button onClick={onGetRecipe}>Get a recipe</button>
                </div>
            )}
        </section>
    )
}
