import type { SeoDTO } from "../../types.js";

export const buildHowToSchema = (dto: SeoDTO) => {
  const step = Array.isArray(dto.steps)
    ? dto.steps.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        text: step.text,
        ...(step.name && { name: step.name }),
        ...(step.url && { url: step.url }),
      }))
    : undefined;

  const totalTime = dto.totalTime ? { totalTime: dto.totalTime } : undefined;

  const estimatedCost = dto.estimatedCost
    ? {
        estimatedCost: {
          "@type": "MonetaryAmount",
          ...(dto.estimatedCost.currency && {
            currency: dto.estimatedCost.currency,
          }),
          ...(dto.estimatedCost.value && { value: dto.estimatedCost.value }),
        },
      }
    : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "HowTo",

    name: dto.title,

    ...(dto.description && {
      description: dto.description,
    }),

    ...(dto.image && {
      image: dto.image,
    }),

    ...(totalTime && { ...totalTime }),

    ...(estimatedCost && { ...estimatedCost }),

    ...(Array.isArray(dto.supply) && dto.supply.length
      ? {
          supply: dto.supply.map((item) => ({
            "@type": "HowToSupply",
            name: item,
          })),
        }
      : {}),

    ...(Array.isArray(dto.tool) && dto.tool.length
      ? {
          tool: dto.tool.map((item) => ({
            "@type": "HowToTool",
            name: item,
          })),
        }
      : {}),

    ...(step && step.length ? { step } : {}),
  };
};
