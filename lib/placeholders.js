module.exports = function fillPlaceholders(zpl, data) {
  if (!data) return zpl;

  return zpl.replace(/\$\{([^{}]+)\}/g, function(placeholder, key) {
    return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : placeholder;
  });
};
