# Cloudflare部署指南

## 问题分析

部署失败显示 `Failed: error occurred while running build command` 通常是由于以下原因：

1. **依赖安装问题**：Cloudflare Pages 构建环境可能无法正确安装所有依赖
2. **构建命令配置错误**：构建命令可能不适合 Cloudflare Pages 环境
3. **环境变量缺失**：某些依赖可能需要环境变量
4. **构建超时**：构建过程可能超时

## 解决方案

### 步骤1：准备项目

确保项目在本地能够成功构建：

```bash
# 安装依赖
npm install

# 构建项目
npm run build
```

### 步骤2：配置 Cloudflare Pages

1. **登录 Cloudflare 控制台**
   - 访问 https://dash.cloudflare.com/
   - 使用您的账号登录

2. **创建 Pages 项目**
   - 在左侧菜单中点击 **Workers & Pages**
   - 点击 **Create application**
   - 选择 **Pages** 标签
   - 点击 **Connect to Git**

3. **选择 GitHub 仓库**
   - 选择您的仓库 `luckyz888/course`
   - 授权 Cloudflare 访问您的 GitHub 仓库
   - 点击 **Begin setup**

4. **配置构建选项**
   - **Project name**：输入项目名称（如：`data-analysis-course`）
   - **Production branch**：选择 `master`
   - **Framework preset**：选择 `Vite`
   - **Build command**：输入 `npm run build`
   - **Build output directory**：输入 `dist`
   - **Root directory**：保持为空（或 `/`）

5. **环境变量配置**
   - 在 **Environment variables** 部分，添加以下环境变量：
     - `NODE_VERSION`：设置为 `18` 或 `20`
     - `NPM_VERSION`：设置为 `9` 或更高版本

6. **高级构建设置**
   - 点击 **Advanced settings**
   - **Build timeout**：设置为 `15` 分钟（最大值）
   - **Build memory**：设置为 `512` MB（最大值）

7. **开始部署**
   - 点击 **Save and Deploy**
   - 等待部署完成

### 步骤3：解决常见错误

#### 错误1：依赖安装失败

如果依赖安装失败，可以尝试：

1. **更新 package.json**：确保所有依赖版本兼容
2. **清除缓存**：在 Cloudflare Pages 项目设置中，点击 **Purge cache**
3. **增加构建超时**：延长构建超时时间

#### 错误2：构建命令失败

如果构建命令失败，可以尝试：

1. **修改构建命令**：在 package.json 中修改构建命令为：
   ```json
   "build": "npm ci && vite build"
   ```

2. **检查 TypeScript 配置**：确保 tsconfig.json 配置正确

3. **检查依赖版本**：确保所有依赖版本兼容

#### 错误3：资源限制

如果遇到资源限制错误：

1. **减少构建时间**：优化构建过程，移除不必要的依赖
2. **增加构建内存**：在高级设置中增加构建内存
3. **代码分割**：使用动态导入减少初始包大小

## 验证部署

部署完成后，Cloudflare 会为您提供一个访问地址，通常类似于：
- `https://data-analysis-course.pages.dev`

访问这个地址，检查以下功能是否正常：

1. **页面加载**：确认所有页面都能正常访问
2. **导航**：测试各个页面之间的导航
3. **代码运行**：在 AI 实训页面尝试运行简单的 Python 代码
4. **数据可视化**：检查图表是否能正常显示

## 自动化部署

通过 Cloudflare Pages 的 GitHub 集成，每次你向 `master` 分支推送代码时，Cloudflare 会自动：
1. 拉取最新代码
2. 运行 `npm run build` 构建
3. 部署到全球 CDN 网络
4. 提供预览链接

## 监控和管理

部署完成后，你可以：
- 在 Cloudflare 控制台查看网站分析
- 监控部署状态
- 查看构建日志
- 设置环境变量和重定向规则

## 免费资源说明

Cloudflare Pages 提供的免费资源包括：
- 无限带宽
- 无限请求
- 每天最多 100 次构建
- 全球 CDN 加速
- 免费 SSL 证书

## 常见问题

### Q: 部署失败，显示 "Error: Unable to build project"

**A:** 检查构建日志，查看具体错误信息。常见原因包括：
- 依赖安装失败
- 构建命令错误
- 代码语法错误

### Q: 部署成功但页面无法访问

**A:** 检查以下几点：
- 确保构建输出目录正确设置为 `dist`
- 检查 index.html 文件是否存在于 dist 目录中
- 检查 Cloudflare Pages 项目设置中的路由规则

### Q: 部署成功但功能不正常

**A:** 检查以下几点：
- 确保所有依赖都正确安装
- 检查环境变量是否正确设置
- 检查浏览器控制台是否有错误信息

## 联系支持

如果遇到无法解决的问题，可以：
1. 查看 Cloudflare Pages 文档：https://developers.cloudflare.com/pages/
2. 联系 Cloudflare 支持：https://support.cloudflare.com/
3. 检查 GitHub 仓库的构建日志，查看具体错误信息

---

希望这份指南能帮助你成功部署项目到 Cloudflare！