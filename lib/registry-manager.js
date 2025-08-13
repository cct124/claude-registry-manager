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
    if (!registries[name]) {
      throw new Error(`Registry "${name}" not found`);
    }
    delete registries[name];
    this.saveRegistries(registries);
    
    // 如果删除的是当前注册表，清除当前注册表设置
    const current = this.getCurrentRegistry();
    if (current === name) {
      if (fs.existsSync(this.currentFile)) {
        fs.unlinkSync(this.currentFile);
      }
    }
  }

  renameRegistry(oldName, newName) {
    const registries = this.getRegistries();
    if (!registries[oldName]) {
      throw new Error(`Registry "${oldName}" not found`);
    }
    if (registries[newName]) {
      throw new Error(`Registry "${newName}" already exists`);
    }
    
    registries[newName] = registries[oldName];
    delete registries[oldName];
    this.saveRegistries(registries);
    
    // 如果重命名的是当前注册表，更新当前注册表名称
    const current = this.getCurrentRegistry();
    if (current === oldName) {
      this.setCurrentRegistry(newName);
    }
  }

  applyRegistry(registryName) {
    const registries = this.getRegistries();
    const registry = registries[registryName];
    
    if (!registry) {
      throw new Error(`Registry "${registryName}" not found`);
    }

    let settings = {
      env: {},
      permissions: {
        allow: [],
        deny: []
      }
    };

    if (fs.existsSync(this.settingsPath)) {
      try {
        const content = fs.readFileSync(this.settingsPath, 'utf8');
        settings = JSON.parse(content);
        
        // 确保 env 和 permissions 对象存在
        if (!settings.env) {
          settings.env = {};
        }
        if (!settings.permissions) {
          settings.permissions = {
            allow: [],
            deny: []
          };
        }
      } catch (error) {
        settings = {
          env: {},
          permissions: {
            allow: [],
            deny: []
          }
        };
      }
    }

    // 更新 env 对象中的配置
    settings.env.ANTHROPIC_BASE_URL = registry.ANTHROPIC_BASE_URL;
    settings.env.ANTHROPIC_AUTH_TOKEN = registry.ANTHROPIC_AUTH_TOKEN;

    this.ensureClaudeDir();
    fs.writeFileSync(this.settingsPath, JSON.stringify(settings, null, 2));
    
    this.setCurrentRegistry(registryName);
  }

  listRegistries() {
    return this.getRegistries();
  }
}

module.exports = RegistryManager;