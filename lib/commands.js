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
      this.registryManager.applyRegistry(registryName, options.local);
      const action = options.local ? 'switched locally to' : 'switched to';
      console.log(chalk.green(`Registry ${action} ${registryName}`));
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
}

module.exports = Commands;