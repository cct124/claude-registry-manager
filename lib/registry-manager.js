const fs = require('fs');
const path = require('path');
const { getClaudeDir, getClaudeSettingsPath } = require('./paths');

class RegistryManager {
  constructor() {
    this.claudeDir = getClaudeDir();
    this.settingsPath = getClaudeSettingsPath();
    this.registryFile = path.join(this.claudeDir, 'registries.json');
    this.currentFile = path.join(this.claudeDir, 'current-registry');
  }

  ensureClaudeDir() {
    if (!fs.existsSync(this.claudeDir)) {
      fs.mkdirSync(this.claudeDir, { recursive: true });
    }
  }

  getRegistries() {
    if (!fs.existsSync(this.registryFile)) {
      return {};
    }
    try {
      const content = fs.readFileSync(this.registryFile, 'utf8');
      return JSON.parse(content);
    } catch (error) {
      return {};
    }
  }

  saveRegistries(registries) {
    this.ensureClaudeDir();
    fs.writeFileSync(this.registryFile, JSON.stringify(registries, null, 2));
  }

  getCurrentRegistry() {
    if (!fs.existsSync(this.currentFile)) {
      return null;
    }
    try {
      return fs.readFileSync(this.currentFile, 'utf8').trim();
    } catch (error) {
      return null;
    }
  }

  setCurrentRegistry(registryName) {
    this.ensureClaudeDir();
    fs.writeFileSync(this.currentFile, registryName);
  }

  addRegistry(name, baseUrl, authToken) {
    const registries = this.getRegistries();
    registries[name] = {
      ANTHROPIC_BASE_URL: baseUrl,
      ANTHROPIC_AUTH_TOKEN: authToken
    };
    this.saveRegistries(registries);
  }

  removeRegistry(name) {
    const registries = this.getRegistries();
    delete registries[name];
    this.saveRegistries(registries);
  }

  applyRegistry(registryName, isLocal = false) {
    const registries = this.getRegistries();
    const registry = registries[registryName];
    
    if (!registry) {
      throw new Error(`Registry "${registryName}" not found`);
    }

    let settings = {};
    if (fs.existsSync(this.settingsPath)) {
      try {
        const content = fs.readFileSync(this.settingsPath, 'utf8');
        settings = JSON.parse(content);
      } catch (error) {
        settings = {};
      }
    }

    settings.ANTHROPIC_BASE_URL = registry.ANTHROPIC_BASE_URL;
    settings.ANTHROPIC_AUTH_TOKEN = registry.ANTHROPIC_AUTH_TOKEN;

    this.ensureClaudeDir();
    fs.writeFileSync(this.settingsPath, JSON.stringify(settings, null, 2));
    
    if (!isLocal) {
      this.setCurrentRegistry(registryName);
    }
  }

  listRegistries() {
    return this.getRegistries();
  }
}

module.exports = RegistryManager;