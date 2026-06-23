export const createSeoEngine = () => {
  return {
    generate(dto: any) {
      return {
        title: dto.title,
        description: dto.description,
      };
    },
  };
};
