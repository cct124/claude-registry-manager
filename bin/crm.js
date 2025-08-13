#!/usr/bin/env node

const { program } = require('commander');
const Commands = require('../lib/commands');

const commands = new Commands();

program
  .name('crm')
  .description('Claude Registry Manager - Manage Claude Code settings and API providers')
  .version('1.0.0');

program
  .command('ls')
  .description('List all the registries')
  .action(() => {
    commands.ls();
  });

program
  .command('current')
  .description('Show current registry name')
  .option('-u, --show-url', 'Show the registry URL instead of the name')
  .action((options) => {
    commands.current(options);
  });

program
  .command('use <registry>')
  .description('Change registry to registry')
  .action((registry, options) => {
    commands.use(registry, options);
  });

program
  .command('add <registry> <url> <token>')
  .description('Add one custom registry')
  .action((registry, url, token) => {
    commands.add(registry, url, token);
  });

program
  .command('del <registry>')
  .description('Delete one custom registry')
  .action((registry) => {
    commands.del(registry);
  });

program
  .command('rename <registryName> <newName>')
  .description('Set custom registry name')
  .action((registryName, newName) => {
    commands.rename(registryName, newName);
  });

program.parse();