const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Fix for import.meta error in Expo SDK 53
config.resolver.unstable_enablePackageExports = false;

// Enable web support
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

// Configure for web
config.resolver.alias = {
  '@': __dirname,
};

module.exports = config;