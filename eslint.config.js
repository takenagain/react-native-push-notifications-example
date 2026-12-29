module.exports = [{
  ignores: ['android/**', 'ios/**', 'amplify/**', '.yarn/**'],
}, {
  files: ['App.js', 'index.js', 'pushNotifications.js'],
  languageOptions: {
    parserOptions: {ecmaFeatures: {jsx: true}},
  },
}];
