# 部署说明

## GitHub Pages 部署

### 1. 推送代码到GitHub

由于网络连接问题，请按以下步骤手动推送代码：

```bash
# 使用个人访问令牌推送
git push https://YOUR_TOKEN@github.com/herlsHu/veiw.git main
```

### 2. 配置GitHub Pages

1. 进入GitHub仓库设置
2. 找到 "Pages" 选项
3. 在 "Source" 中选择 "GitHub Actions"
4. 确保仓库是公开的

### 3. 手动部署（如果自动部署失败）

```bash
# 构建项目
npm run build

# 将dist文件夹内容推送到gh-pages分支
```

## 部署后的访问地址

- GitHub Pages: https://herlsHu.github.io/veiw/
- 仓库地址: https://github.com/herlsHu/veiw

## 故障排除

### 网络连接问题
如果遇到网络连接问题，可以：
1. 使用VPN
2. 配置代理
3. 使用SSH密钥认证

### 认证问题
如果遇到认证问题，需要：
1. 在GitHub设置中生成个人访问令牌
2. 使用令牌进行推送

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
``` 