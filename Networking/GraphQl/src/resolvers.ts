export const resolvers = {
  Query: {
    authors: () => {
      return [
        {
          id: 1,
          name: "Test Author",
        },
      ];
    },

    books: () => {
      return [
        {
          id: 1,
          title: "Javascript GraphQl",
          publishedYear: 2024,
        },
      ];
    },
  },
};
