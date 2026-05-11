import styles from "./ClaudeRecipe.module.css"
import ReactMarkdown from "react-markdown"

interface ClaudeRecipeProps {
    recipe: string
}

export default function ClaudeRecipe({ recipe }: ClaudeRecipeProps) {
    return (
        <section className={styles.suggestedRecipeContainer}>
            <ReactMarkdown>{recipe}</ReactMarkdown>
        </section>
    )
}
