import styles from "./Main.module.css"

import { useState } from "react"
import { getRecipeFromChefClaude } from "@/api/ai"

import IngredientsList from "@/components/IngredientsList"
import ClaudeRecipe from "@/components/ClaudeRecipe"

export default function Main() {
    // TODO relace with emptyList
    const [ingredients, setIngredients] = useState<string[]>(["Tomatoes", "Potatoes", "Garlic"])
    const [recipe, setRecipe] = useState<null | string>(null)
    const [loadingRecipe, setLoadingRecipe] = useState<boolean>(false)

    function handleGetRecipe() {
        setLoadingRecipe(true)
        getRecipeFromChefClaude(ingredients)
            .then((recipe: string) => setRecipe(recipe))
            .catch(() => alert("Something went wrong ! Please try again."))
            .finally(() => setLoadingRecipe(false))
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
                <IngredientsList
                    ingredients={ingredients}
                    onGetRecipe={handleGetRecipe}
                    loadingRecipe={loadingRecipe}
                />
            )}

            {null !== recipe && <ClaudeRecipe recipe={recipe} />}
        </main>
    )
}
