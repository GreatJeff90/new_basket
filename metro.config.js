const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Explicitly add .mjs to the source extensions resolver array
config.resolver.sourceExts.push('mjs');

module.exports = config;