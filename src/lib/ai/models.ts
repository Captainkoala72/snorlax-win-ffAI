// Safe to import in browser components. Provider credentials stay in env.ts.
export const CHAT_MODELS = [
  { id: "gpt-6.2-sol", label: "GPT-6.2 Sol" },
  { id: "gpt-6.1-terra", label: "GPT-6.1 Terra" },
  { id: "mimo-v2.6-pro", label: "MiMo V2.6 Pro" },
  { id: "glm-5.3-flash", label: "GLM Flash" },
  { id: "claude-haiku-5-5", label: "Claude Haiku 5.5" },
] as const;

export type ChatModel = (typeof CHAT_MODELS)[number]["id"];
export const DEFAULT_MODEL: ChatModel = "gpt-6.2-sol";
export const LEGACY_MODEL: ChatModel = "glm-5.3-flash";
export function resolveChatModel(value: unknown): ChatModel | undefined {
  if (value === "gpt-6.1-sol") return "gpt-6.2-sol";
  return CHAT_MODELS.find((model) => model.id === value)?.id;
}

export type OpenAIModel = "gpt-6.2-sol" | "gpt-6.1-terra";
export function isOpenAIModel(value: unknown): value is OpenAIModel {
  return value === "gpt-6.2-sol" || value === "gpt-6.1-terra";
}
export function supportsImageInput(model: ChatModel): boolean {
  return model === "mimo-v2.6-pro" || isOpenAIModel(model);
}
