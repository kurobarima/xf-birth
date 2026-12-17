# 上传到 GitHub Pages

目标：账号 `kurobarima`、公开仓库 `xf-birth`。  
上线地址通常为：<https://kurobarima.github.io/xf-birth/>

## 方法 A：网页上传
1. 在 GitHub 新建公开仓库 `xf-birth`，不要勾选初始化 README。
2. 打开仓库 → **Add file → Upload files**。
3. 把本文件夹（`xf-birth-pages`）**里面的全部内容**拖进去，不要上传外层文件夹本身。
4. 提交到 `main` 分支。
5. 进入 **Settings → Pages**：
   - Source 选 **Deploy from a branch**
   - Branch 选 **main**，目录选 **/(root)**
   - 保存，等待 1–2 分钟。

## 方法 B：本机 git 推送
在本目录执行（需要本机已有可用的 GitHub 凭据）：

```sh
git init
git add .
git commit -m "birthday cafe"
git branch -M main
git remote add origin https://github.com/kurobarima/xf-birth.git
git push -u origin main
```

然后到 GitHub 仓库的 **Settings → Pages**，选择 **main / (root)** 保存。

## 发布后检查
- 手机和电脑都打开一次线上地址。
- 摄像头、麦克风需要 HTTPS；GitHub Pages 默认提供 HTTPS。
- 访客的便签和拍立得只保存在各自浏览器，不会共享。
