const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Exclude problematic modules
config.resolver.blacklistRE = /NativeUnimoduleProxy/;

module.exports = config;