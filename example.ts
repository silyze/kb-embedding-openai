import OpenAiEmbeddingProvider from "./lib";

const provider = new OpenAiEmbeddingProvider();
provider
  .create("Hello, world!")
  .then((embedding) => {
    console.log("Embedding created:", embedding);
  })
  .catch((error) => {
    console.error("Error creating embedding:", error);
  });
