const os = require('os');
const path = require('path');

function getClaudeSettingsPath() {
  const platform = os.platform();
  const homeDir = os.homedir();
  
  switch (platform) {
    case 'win32':
      return path.join(homeDir, '.claude', 'settings.json');
    case 'darwin': // macOS
    case 'linux':
    default:
      return path.join(homeDir, '.claude', 'settings.json');
  }
}

function getClaudeDir() {
  const platform = os.platform();
  const homeDir = os.homedir();
  
  switch (platform) {
    case 'win32':
      return path.join(homeDir, '.claude');
    case 'darwin': // macOS
    case 'linux':
    default:
      return path.join(homeDir, '.claude');
  }
}

module.exports = {
  getClaudeSettingsPath,
  getClaudeDir
};