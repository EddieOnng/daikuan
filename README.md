# 明融 · 融资咨询静态站

一个面向本地融资居间咨询业务的静态营销站模板：纯 HTML / CSS / 原生 JS，零依赖、零构建、移动优先，适合直接部署到 Cloudflare Pages。

> ⚠️ 本仓库是**演示模板**。品牌名「明融」、电话 `400-000-0000`、案例、人数、日期与利率数据均为示例，不构成贷款承诺或报价。正式上线前请替换为可核验的真实信息，并按监管要求明示综合融资成本。

---

## 1. 站点做了什么

对标同类贷款居间咨询站的业务模式：以 SEO/GEO 长尾内容获取流量，用「免费评估 → 方案匹配 → 材料指导 → 面签 → 放款」的转化路径收集咨询线索。

| 模块 | 说明 |
| --- | --- |
| 首页 | 直接回答区块、8 类服务方向、数据速查表、案例、流程、合规承诺、FAQ |
| 服务方向 | 8 类产品详解与参考对照表 |
| 成功案例 | 脱敏案例展示（示例） |
| 知识库 | 3 篇长文，含结构化数据与引用友好写法 |
| 服务区域 | 成都 23 个区（市）县 |
| 关于 / FAQ / 咨询 | 机构边界、收费标准、15 问、表单 |
| SEO/GEO | meta/OG、canonical、JSON-LD、sitemap.xml、robots.txt、llms.txt |

---

## 2. 本地预览

任选一种：

```bash
# Python
python -m http.server 8080

# Node
npx serve .
```

浏览器打开 `http://localhost:8080`。站点全部使用**相对路径**引用资源（`assets/...`、文章页用 `../assets/...`），因此在本地直接双击 HTML、WorkBuddy 预览面板、以及 Cloudflare Pages 子目录部署下都能正确加载样式。只有 canonical / Open Graph / JSON-LD / sitemap 中的 URL 保持绝对地址（面向搜索引擎，属正常设计）。

---

## 3. 改成你自己的品牌

全局搜索替换即可：

| 要改的内容 | 位置 |
| --- | --- |
| 品牌名「明融」/ `MINGRONG` | 所有 `.html` 的 title、正文、footer、JSON-LD |
| 域名 `https://mingrong.pages.dev` | 所有 HTML 的 canonical / OG / JSON-LD、`sitemap.xml`、`robots.txt`、`llms.txt` |
| 电话 `400-000-0000` / `tel:4000000000` | 所有 HTML、`llms.txt` |
| 咨询邮箱 `hello@example.com` | `assets/js/main.js` |
| 成立年份、数据、案例、顾问 | `index.html`、`about.html`、`cases.html` |
| 城市与区县 | `index.html`、`areas.html`、`contact.html`、JSON-LD |

替换域名时建议一次性执行：

```bash
# macOS / Linux
grep -rl 'mingrong.pages.dev' . | xargs sed -i 's/mingrong.pages.dev/你的域名/g'

# Windows PowerShell
Get-ChildItem -Recurse -File | Where-Object { $_.Extension -in '.html','.txt','.xml' } | ForEach-Object { (Get-Content $_.FullName -Raw) -replace 'mingrong.pages.dev','你的域名' | Set-Content $_.FullName -Encoding utf8 }
```

---

## 4. 上传到 GitHub

```bash
cd mingrong-site
git init
git add .
git commit -m "Initial commit: Mingrong static site"
git branch -M main
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

也可以在 GitHub 网页端点击 **New repository** 后，使用「uploading an existing file」直接上传整个目录（记得排除 `.git`）。

---

## 5. 部署到 Cloudflare Pages

### 方式 A：连接 GitHub（推荐，后续自动部署）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 选择 GitHub 仓库并授权，选中刚上传的仓库。
3. 构建配置：
   - Framework preset：**None**
   - Build command：留空
   - Build output directory：**`/`**（根目录）
   - Root directory：留空（若仓库里站点在子目录，则填该目录名）
4. 点击 **Save and Deploy**。首次部署约 1 分钟。
5. 得到默认地址 `https://你的项目名.pages.dev`。

> 修改 `sitemap.xml`、`robots.txt`、`llms.txt` 和各页 canonical 里的域名为这个地址；若有自定义域名，改成自定义域名。

### 方式 B：直接拖拽上传

**Workers & Pages** → **Create** → **Pages** → **Upload assets** → 选择整个 `mingrong-site` 文件夹 → 部署。此方式没有 Git 自动更新，每次改版需重新上传。

### 绑定自定义域名

项目页 → **Custom domains** → **Set up a custom domain** → 输入域名 → 按提示在域名 DNS 添加 CNAME 记录。Cloudflare 会自动签发 SSL 证书。若域名也在 Cloudflare 托管，通常几分钟内生效。

---

## 6. SEO / GEO 已做的内容

**传统 SEO**
- 每页独立 `title` / `description` / `keywords` / `canonical`，避免重复内容
- Open Graph 与 Twitter Card，便于社交分享呈现
- 语义化 HTML（`header` / `nav` / `main` / `article` / `section` / `footer`）、正确的 H1–H3 层级
- `sitemap.xml` + `robots.txt`，内链包含面包屑与相关文章互链
- 响应式布局、`viewport` 声明、系统字体、无外链图片资源，首屏加载快

**GEO（面向 ChatGPT / DeepSeek / Perplexity 等生成式引擎）**
- `llms.txt`：按 [llmstxt.org](https://llmstxt.org/) 约定提供站点摘要、核心事实、服务与文章清单
- `robots.txt` 显式放行 `GPTBot`、`OAI-SearchBot`、`ChatGPT-User`、`ClaudeBot`、`PerplexityBot`、`Google-Extended`、`Bytespider` 等 AI 爬虫
- 首页与文章页使用「先给结论」的直接回答写法，事实以明确句子表达，便于抽取引用
- JSON-LD 覆盖 `Organization`、`FinancialService`、`WebSite`、`FAQPage`、`Article`、`BreadcrumbList`、`ItemList`、`AboutPage`、`ContactPage`、`CollectionPage`
- 页面可见文案与 FAQPage 结构化数据保持一致（避免被判定为隐藏内容）
- 所有参考数据标注口径与整理日期，降低被引用为「当前报价」的误读风险

上线后建议：
1. 在 [Google Search Console](https://search.google.com/search-console) 提交站点与 sitemap。
2. 在 [Bing Webmaster Tools](https://www.bing.com/webmasters) 提交 sitemap。
3. 用 [Rich Results Test](https://search.google.com/test/rich-results) 检查结构化数据。
4. 确认 `https://你的域名/llms.txt` 可访问。

---

## 7. 表单说明

当前表单为纯前端：校验后打开邮件客户端生成咨询草稿（`assets/js/main.js` 中的 `hello@example.com`）。正式上线建议替换为以下任一方式：

- Formspree / Netlify Forms 等第三方表单服务
- Cloudflare Workers + 邮件 API
- 企业邮箱表单接口

同时补充隐私政策页并在表单旁添加链接。

---

## 8. 合规提示

这类业务属于金融信息服务敏感领域，上线前请确认：

- 营业执照经营范围与实际业务一致，页面主体信息与合同主体一致
- 不出现「100% 包过」「内部渠道」「征信洗白」等表述
- 明示综合融资成本，服务费阶梯写进合同，未获批按约定不收费
- 案例获得客户授权并脱敏，数据可核验
- 站点保留免责声明，明确不直接放贷、由银行审批
- 如涉及个人信息收集，提供隐私政策与用户授权机制

---

## 9. 文件结构

```
mingrong-site/
├── index.html              首页
├── services.html           服务方向
├── cases.html              成功案例
├── knowledge.html          知识库
├── areas.html              服务区域
├── about.html              关于 / 收费
├── faq.html                常见问题 15 问
├── contact.html            免费评估表单
├── articles/
│   ├── mortgage-rates.html
│   ├── fund-usage.html
│   └── broker-guide.html
├── assets/
│   ├── css/style.css       全部样式（单文件）
│   ├── js/main.js          导航 / FAQ / 表单校验
│   └── img/favicon.svg
├── llms.txt                AI 抓取说明（GEO）
├── robots.txt              抓取规则
├── sitemap.xml             站点地图
└── README.md
```
