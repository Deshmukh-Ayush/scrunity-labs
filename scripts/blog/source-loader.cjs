module.exports = function sourceLoader(source) {
  return `export default ${JSON.stringify(source)};`;
};
