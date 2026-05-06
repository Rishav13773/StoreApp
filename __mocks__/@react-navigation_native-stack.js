module.exports = {
  createNativeStackNavigator: () => {
    return {
      Navigator: ({ children }) => children,
      Screen: ({ children }) => children,
    };
  },
};
