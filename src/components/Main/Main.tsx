import styles from "./Main.module.css"

import { useState } from "react"
import IngredientsList from "@/components/IngredientsList"
import ClaudeRecipe from "@/components/ClaudeRecipe"

export default function Main() {
    // TODO relace with emptyList
    const [ingredients, setIngredients] = useState<string[]>(["Tomatoes", "Potatoes", "Garlic"])
    const [recipeShown, setRecipeShown] = useState<boolean>(false)

    function handleGetRecipe() {
        setRecipeShown(true)
    }

    function addIngredient(formData: FormData) {
        const newIngredient = (formData.get("ingredient") as string).toLowerCase()
        setIngredients((prevIngredients) => {
            if (prevIngredients.includes(newIngredient)) {
                return prevIngredients
            } else {
                return [...prevIngredients, newIngredient]
            }
        })
    }

    return (
        <main>
            <form action={addIngredient} className={styles.addIngredientForm}>
                <input
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient"
                />
                <button>Add ingredient</button>
            </form>

            {ingredients.length > 0 && (
                <IngredientsList ingredients={ingredients} onGetRecipe={handleGetRecipe} />
            )}

            {recipeShown && <ClaudeRecipe />}
        </main>
    )
}
