const React = require('react');

module.exports = {
  NavigationContainer: ({ children }) => children,
  // minimal hooks used by some components — return no-op
  useNavigation: () => ({}),
  useRoute: () => ({}),
};
