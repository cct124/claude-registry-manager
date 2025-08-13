const chalk = require('chalk');
const RegistryManager = require('./registry-manager');

class Commands {
  constructor() {
    this.registryManager = new RegistryManager();
  }

  ls() {
    const registries = this.registryManager.listRegistries();
    const current = this.registryManager.getCurrentRegistry();
    
    if (Object.keys(registries).length === 0) {
      console.log(chalk.yellow('No registries found.'));
      return;
    }

    console.log('');
    Object.keys(registries).forEach(name => {
      const isCurrent = name === current;
      const prefix = isCurrent ? chalk.green('* ') : '  ';
      console.log(`${prefix}${name}`);
    });
    console.log('');
  }

  current(options = {}) {
    const current = this.registryManager.getCurrentRegistry();
    
    if (!current) {
      console.log(chalk.yellow('No current registry set.'));
      return;
    }

    if (options.showUrl) {
      const registries = this.registryManager.listRegistries();
      const registry = registries[current];
      if (registry) {
        console.log(registry.ANTHROPIC_BASE_URL);
      } else {
        console.log(chalk.red(`Registry "${current}" not found.`));
      }
    } else {
      console.log(current);
    }
  }

  use(registryName, options = {}) {
    try {
      this.registryManager.applyRegistry(registryName);
      console.log(chalk.green(`Registry switched to ${registryName}`));
    } catch (error) {
      console.log(chalk.red(error.message));
    }
  }

  add(registryName, baseUrl, authToken) {
    try {
      this.registryManager.addRegistry(registryName, baseUrl, authToken);
      console.log(chalk.green(`Registry "${registryName}" added successfully.`));
    } catch (error) {
      console.log(chalk.red(`Failed to add registry: ${error.message}`));
    }
  }

  del(registryName) {
    try {
      this.registryManager.removeRegistry(registryName);
      console.log(chalk.green(`Registry "${registryName}" deleted successfully.`));
    } catch (error) {
      console.log(chalk.red(error.message));
    }
  }

  rename(oldName, newName) {
    try {
      this.registryManager.renameRegistry(oldName, newName);
      console.log(chalk.green(`Registry "${oldName}" renamed to "${newName}" successfully.`));
    } catch (error) {
      console.log(chalk.red(error.message));
    }
  }
}

module.exports = Commands;