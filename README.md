# Academic Homepage | 学术主页

A modern, bilingual (English/Chinese) academic homepage built with Jekyll and deployed on GitHub Pages.

一个现代化的中英双语学术主页，基于 Jekyll 构建，部署在 GitHub Pages 上。

## Features | 功能特点

- **Bilingual Support** (EN/中文) — one-click language switching with `localStorage` persistence
- **Responsive Design** — works beautifully on desktop, tablet, and mobile
- **8 Sections**: About, News, Publications, Research, Education, Experience, Teaching, Awards
- **Publication Filters** — filter by Conference / Journal / Preprint
- **Smooth Animations** — scroll-based fade-in animations
- **Data-Driven** — all content managed via simple YAML files in `_data/`
- **SEO Optimized** — jekyll-seo-tag and jekyll-sitemap plugins
- **Print Friendly** — clean print styles for CV generation
- **Academic Icons** — Google Scholar, ORCID, ResearchGate, Semantic Scholar icons

## Quick Start | 快速开始

### 1. Fork or Clone | 复制仓库

```bash
# Option A: Fork this repo on GitHub, then clone
git clone https://github.com/YOUR_USERNAME/YOUR_USERNAME.github.io.git

# Option B: Clone directly
git clone https://github.com/YOUR_USERNAME/academic-homepage.git
```

### 2. Configure | 修改配置

Edit `_config.yml` to fill in your personal information:

```yaml
author:
  name_en: "Your Name"
  name_zh: "你的姓名"
  title_en: "Ph.D. Student"
  title_zh: "博士研究生"
  email: "your.email@university.edu"
  google_scholar: "your-scholar-id"
  github: "your-github-username"
  # ... more fields
```

### 3. Update Content | 更新内容

All content is managed through YAML files in the `_data/` folder:

| File | Content |
|------|---------|
| `_data/publications.yml` | Paper list with links |
| `_data/news.yml` | Latest updates |
| `_data/research.yml` | Research interests |
| `_data/education.yml` | Education history |
| `_data/experience.yml` | Work experience |
| `_data/awards.yml` | Awards and honors |
| `_data/teaching.yml` | Teaching experience |

### 4. Update About Section | 更新个人简介

Edit the About section directly in `index.html` — look for the `<!-- About Section -->` comment.

### 5. Add Your Photo | 添加照片

Replace `assets/images/profile.jpg` with your own photo (recommended: square, at least 300x300px).

### 6. Deploy to GitHub Pages | 部署到 GitHub Pages

#### Option A: User/Organization Site (recommended)

1. Create a repo named `YOUR_USERNAME.github.io`
2. Push your code to the `main` branch
3. Your site will be live at `https://YOUR_USERNAME.github.io`

#### Option B: Project Site

1. Create any repo and push your code
2. Go to **Settings → Pages → Source** → select `main` branch
3. Set `baseurl: "/repo-name"` in `_config.yml`
4. Your site will be live at `https://YOUR_USERNAME.github.io/repo-name`

### 7. Local Development (Optional) | 本地开发

```bash
# Install Ruby and Bundler first
# Windows: https://rubyinstaller.org/
# macOS: brew install ruby

gem install bundler
bundle install
bundle exec jekyll serve
# Visit http://localhost:4000
```

## Project Structure | 项目结构

```
academic-homepage/
├── _config.yml          # Site configuration
├── _layouts/
│   └── default.html     # Main layout template
├── _data/
│   ├── publications.yml # Papers
│   ├── news.yml         # News updates
│   ├── research.yml     # Research areas
│   ├── education.yml    # Education
│   ├── experience.yml   # Work experience
│   ├── awards.yml       # Awards
│   └── teaching.yml     # Teaching
├── assets/
│   ├── css/
│   │   └── style.css    # Styles
│   ├── js/
│   │   └── main.js      # Scripts
│   └── images/
│       └── profile.jpg  # Your photo
├── index.html           # Main page
├── Gemfile              # Ruby dependencies
└── README.md            # This file
```

## Customization | 自定义

### Colors

Edit CSS variables in `assets/css/style.css`:

```css
:root {
  --primary: #2563eb;      /* Main color */
  --primary-light: #3b82f6;
  --primary-dark: #1d4ed8;
  /* ... */
}
```

### Adding New Sections

1. Add data file in `_data/`
2. Add HTML section in `index.html`
3. Add navigation link in `_layouts/default.html`

## License

MIT License — feel free to use and modify for your own academic homepage.
