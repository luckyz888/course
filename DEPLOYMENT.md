# Cloudflare Pages 部署说明

## 项目概述

这是一个基于 Cloudflare 免费资源的 Python 数据分析 AI 训练平台，包含以下核心功能：

- 10个梯度项目实操
- 浏览器端 Python 运行环境（Pyodide）
- AI 陪练功能
- 学习进度存储
- 代码编辑器

## 部署步骤

### 1. 前端部署（Cloudflare Pages）

1. **准备代码仓库**
   - 将代码推送到 GitHub 仓库
   - 确保仓库包含完整的项目文件

2. **部署到 Cloudflare Pages**
   - 登录 Cloudflare 控制台
   - 进入 Pages 部分
   - 点击 "创建项目"
   - 选择 GitHub 仓库
   - 配置构建参数：
     - 框架：Vite
     - 构建命令：`npm run build`
     - 输出目录：`dist`
   - 点击 "部署"

3. **环境变量配置**
   - 在 Pages 项目设置中，添加以下环境变量：
     - `AI_API_URL`：Cloudflare Workers AI 代理的 URL

### 2. Cloudflare Workers 部署

1. **创建 Worker**
   - 登录 Cloudflare 控制台
   - 进入 Workers 部分
   - 点击 "创建 Worker"
   - 名称：`data-analysis-ai-proxy`
   - 粘贴 `worker.js` 中的代码

2. **配置环境变量**
   - 在 Worker 设置中，添加以下环境变量：
     - `CLOUDFLARE_ACCOUNT_ID`：您的 Cloudflare 账户 ID
     - `AI_GATEWAY_NAME`：AI Gateway 的名称
     - `AI_API_KEY`：AI API 的密钥

3. **部署 Worker**
   - 点击 "部署"
   - 记录 Worker 的 URL，用于前端配置

### 3. AI Gateway 配置

1. **创建 AI Gateway**
   - 登录 Cloudflare 控制台
   - 进入 AI Gateway 部分
   - 点击 "创建 Gateway"
   - 名称：`data-analysis-ai`

2. **绑定 AI API**
   - 选择 AI 提供商（如 OpenAI 或 豆包）
   - 输入 API 密钥
   - 保存配置

### 4. 前端配置

1. **更新 AI 服务 URL**
   - 编辑 `src/lib/aiService.ts` 文件
   - 将 `fetch` URL 替换为您的 Worker URL

2. **重新构建**
   - 运行 `npm run build`
   - 部署更新后的代码到 Cloudflare Pages

## 验证部署

1. **访问网站**
   - 打开 Cloudflare Pages 生成的 URL
   - 导航到 "项目实操" 页面

2. **测试功能**
   - 选择一个项目
   - 点击 "加载数据集"
   - 编写并运行 Python 代码
   - 测试 AI 陪练功能

## 注意事项

1. **免费额度限制**
   - Cloudflare Workers：每天 10 万次请求
   - AI Gateway：每天 10 万次请求
   - 确保合理使用，避免超出免费额度

2. **性能优化**
   - Pyodide 首次加载可能较慢，建议添加加载动画
   - 代码分割已配置，确保页面加载速度

3. **浏览器兼容性**
   - 优先支持 Chrome、Edge 等现代浏览器
   - 避免使用 IE 等老旧浏览器

## 故障排除

1. **AI 服务不可用**
   - 检查 Worker 日志
   - 验证环境变量配置
   - 测试 AI Gateway 连接

2. **Python 代码运行失败**
   - 检查代码语法
   - 确保使用支持的库
   - 查看浏览器控制台错误

3. **页面加载缓慢**
   - 检查网络连接
   - 清除浏览器缓存
   - 验证 Cloudflare Pages 部署状态

## 后续维护

1. **更新项目**
   - 推送代码到 GitHub
   - Cloudflare Pages 会自动重新构建和部署

2. **监控使用情况**
   - 定期查看 Cloudflare 控制台的使用统计
   - 确保不超出免费额度

3. **扩展功能**
   - 可添加更多项目
   - 可集成更多 AI 模型
   - 可添加用户认证功能
