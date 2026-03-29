export const getEnhancedPrompt = async (input) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        `A cinematic, high-resolution photograph of ${input}, with soft natural lighting, shallow depth of field, ultra-realistic, 4K quality.`
      );
    }, 1000);
  });
};