interface ImportMetaEnv {
    readonly VITE_DEBUG_AI: string
    readonly VITE_ANTHROPIC_API_KEY: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}
