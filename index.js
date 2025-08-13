const RegistryManager = require('./lib/registry-manager');
const Commands = require('./lib/commands');
const { getClaudeSettingsPath, getClaudeDir } = require('./lib/paths');

module.exports = {
  RegistryManager,
  Commands,
  getClaudeSettingsPath,
  getClaudeDir
};