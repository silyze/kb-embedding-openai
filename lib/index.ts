import { Embedding, EmbeddingProvider } from "@silyze/kb";
import { OpenAI } from "openai";

export type OpenAiEmbeddingConfig = {
  apiKey?: string;
  model?: OpenAI.EmbeddingModel;
};

export default class OpenAiEmbeddingProvider extends EmbeddingProvider {
  #openai: OpenAI;
  #model: OpenAI.EmbeddingModel;
  constructor(config: OpenAiEmbeddingConfig = {}) {
    super();
    this.#openai = new OpenAI({
      apiKey: config.apiKey ?? process.env.OPENAI_API_KEY,
    });
    this.#model = config.model ?? "text-embedding-3-small";
  }
  async create(text: string): Promise<Embedding> {
    const embedding = await this.#openai.embeddings.create({
      input: text,
      model: this.#model,
      encoding_format: "float",
    });
    return {
      text,
      vector: embedding.data[0].embedding,
    };
  }
}
