# cytsai-robin.github.io

Chia-Yang Tsai 的個人網站，使用 [Astro](https://astro.build) 與 [Tailwind CSS](https://tailwindcss.com)。

## 開發

```bash
npm install
npm run dev      # 本機預覽，http://localhost:4321
npm run build    # 型別檢查並輸出到 dist/
```

推送到 `main` 後，GitHub Actions 會自動建置並部署。GitHub Pages 的 Source 必須設為「GitHub Actions」。

## 更新內容

| 要改的內容 | 檔案 |
| --- | --- |
| 自我介紹、關鍵字、聯絡方式 | `src/data/site.ts` |
| 經歷、學歷 | `src/data/background.ts` |
| 技能 | `src/data/skills.ts` |
| 專案 | `src/data/projects.ts` |
| 大頭照 | `src/assets/images/portrait.webp` |
| CV | `public/CV_resume-cytsai.pdf` |

圖片放在 `src/assets/images/`，建置時會自動壓縮並產生各種尺寸。

## legacy

`legacy/` 是 2024 年手寫的第一版網站，除了移除舊的 CV PDF，其餘原封不動保留作為紀念，不會被部署。想看當年的樣子：

```bash
python3 -m http.server 8000 -d legacy
```
