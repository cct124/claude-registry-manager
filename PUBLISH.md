# 开发者指南

## 发布到 NPM

### 一键发布命令

```bash
# 自动增加版本号并发布到 NPM
npm run release
```

这个命令会：
1. 自动将版本号增加一个补丁版本（patch）
2. 发布包到 NPM 公共仓库

### 手动发布步骤

如果你想要更精细的控制，可以分步执行：

```bash
# 增加版本号（可选 patch, minor, major）
npm version patch   # 1.0.0 -> 1.0.1
npm version minor   # 1.0.0 -> 1.1.0  
npm version major   # 1.0.0 -> 2.0.0

# 发布到 NPM
npm run publish:npm
```

### 发布前准备

1. 确保你已登录 NPM：
```bash
npm login
```

2. 确保包名称在 NPM 上可用：
```bash
npm view claude-registry-manager
```

3. 检查包配置：
```bash
npm run test  # 运行测试（如果有）
npm pack      # 查看将要发布的文件
```

### 注意事项

- 发布前请确保代码已提交到 git 仓库
- 版本号遵循语义化版本控制（SemVer）
- 首次发布需要使用 `--access public` 参数（已在脚本中包含）