# Claude Registry Manager

A Claude Code API token management tool for managing Claude Code settings and switching between different API providers.

[中文文档](./README_CN.md)

## Installation

```bash
npm install -g claude-registry-manager
```

## Usage

### List all registries
```bash
crm ls
```

### Show current registry
```bash
crm current
```

### Show current registry URL
```bash
crm current -u
# or
crm current --show-url
```

### Switch to a registry
```bash
crm use <registry-name>
```

### Switch locally (temporary)
```bash
crm use <registry-name> -l
# or
crm use <registry-name> --local
```

### Add a new registry
```bash
crm add <registry-name> <base-url> <auth-token>
```

## Examples

```bash
# Add a new registry
crm add anthropic https://api.anthropic.com your-anthropic-token
crm add custom-provider https://api.custom.com your-custom-token

# List all registries
crm ls

# Switch to anthropic
crm use anthropic

# Check current registry
crm current

# Show current registry URL
crm current -u
```

## Cross-platform Support

The tool automatically detects the correct Claude settings path based on your operating system:

- **Windows**: `%USERPROFILE%\.claude\settings.json`
- **macOS**: `~/.claude/settings.json` 
- **Linux**: `~/.claude/settings.json`

## Development

For developers who want to contribute or publish this package, see [PUBLISH.md](./PUBLISH.md) for publishing instructions.

### Quick Publish
```bash
npm run release
```

## License

MIT