import Anthropic from "@anthropic-ai/sdk"
import fakeResponse from "./fake-response.json"

const debugMode = import.meta.env.DEV && "true" === import.meta.env.VITE_DEBUG_AI
const SYSTEM_PROMPT = `You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page`

// 🚨👉 ALERT: Read message below! You've been warned! 👈🚨
// Make sure you don't commit your API keys
// to any repositories and don't deploy your project anywhere
// live online. Otherwise, anyone could inspect your source
// and find your API keys/tokens. If you want to deploy
// this project, you'll need to create a backend of some kind,
// either your own or using some serverless architecture where
// your API calls can be made. Doing so will keep your
// API keys private.
const anthropic = new Anthropic({
    apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
    dangerouslyAllowBrowser: true,
})

async function getFromClaude(ingredientsArr: string[]): Promise<string> {
    const ingredientsString = ingredientsArr.join(", ")
    const response = await anthropic.messages.create({
        model: "claude-haiku-4-5",
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: [
            {
                role: "user",
                content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`,
            },
        ],
    })

    const content = response.content[0]

    if (content.type !== "text") {
        return "No recipe found ! Please try again."
    }

    return content.text
}

async function debugGetRecipeFromClaude(): Promise<string> {
    await new Promise((resolve) => setTimeout(resolve, 2000))

    return fakeResponse.content[0].text
}

export async function getRecipeFromChefClaude(ingredientsArr: string[]): Promise<string> {
    if (debugMode) {
        return await debugGetRecipeFromClaude()
    }

    return await getFromClaude(ingredientsArr)
}
