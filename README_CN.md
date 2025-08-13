# Claude Registry Manager 中文文档

一个 Claude Code API 令牌管理工具，用于管理 Claude Code 设置并在不同的 API 提供商之间切换。

## 安装

```bash
npm install -g claude-registry-manager
```

## 使用方法

### 列出所有注册表

```bash
crm ls
```

显示所有已配置的注册表，当前使用的注册表前会有 `*` 标记。

### 显示当前注册表

```bash
crm current
```

显示当前正在使用的注册表名称。

### 显示当前注册表的 URL

```bash
crm current -u
# 或者
crm current --show-url
```

显示当前注册表的 API 基础 URL 地址。

### 切换注册表

```bash
crm use <注册表名称>
```

切换到指定的注册表，这会更新 Claude Code 的设置文件并设置为全局默认。

### 添加新注册表

```bash
crm add <注册表名称> <基础URL> <认证令牌>
```

添加一个新的 API 提供商注册表配置。

### 删除注册表

```bash
crm del <注册表名称>
```

删除指定的注册表配置。如果删除的是当前使用的注册表，会自动清除当前注册表设置。

### 重命名注册表

```bash
crm rename <旧名称> <新名称>
```

重命名指定的注册表。如果重命名的是当前使用的注册表，会自动更新当前注册表设置。

## 使用示例

```bash
# 添加官方 Anthropic 注册表
crm add anthropic https://api.anthropic.com your-anthropic-token

# 添加自定义 API 提供商
crm add custom-provider https://api.custom.com your-custom-token

# 添加 OpenRouter 注册表
crm add openrouter https://openrouter.ai/api/v1 your-openrouter-token

# 列出所有注册表
crm ls

# 切换到 anthropic
crm use anthropic

# 查看当前注册表
crm current

# 显示当前注册表的 URL
crm current -u

# 删除注册表
crm del custom-provider

# 重命名注册表
crm rename anthropic official-anthropic
```

## 跨平台支持

该工具会根据您的操作系统自动检测正确的 Claude 设置文件路径：

- **Windows**: `%USERPROFILE%\.claude\settings.json`
- **macOS**: `~/.claude/settings.json`
- **Linux**: `~/.claude/settings.json`

## 工作原理

1. **注册表存储**：所有注册表配置保存在 `~/.claude/registries.json` 文件中
2. **当前注册表**：全局当前注册表信息保存在 `~/.claude/current-registry` 文件中
3. **设置应用**：切换注册表时会更新 `~/.claude/settings.json` 中的 `ANTHROPIC_BASE_URL` 和 `ANTHROPIC_AUTH_TOKEN` 字段

## 常见使用场景

### 多 API 提供商管理

如果您使用多个 Claude API 提供商（如官方 Anthropic、OpenRouter、其他代理服务等），可以为每个提供商添加注册表配置，然后根据需要快速切换。

### 开发环境切换

在开发过程中，您可能需要在测试环境和生产环境的 API 之间切换，使用本工具可以轻松管理不同环境的配置。

### 团队协作

团队成员可以共享注册表配置（不包含敏感的 token），确保大家使用相同的 API 端点设置。

## 注意事项

- 请确保妥善保管您的 API 令牌，不要在公共场所或代码库中暴露
- 使用 `-l` 参数进行本地切换时，不会影响全局默认注册表设置
- 如果 Claude Code 设置文件不存在，工具会自动创建必要的目录和文件

## 许可证

MIT
