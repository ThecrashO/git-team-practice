# Team Shop 🛒

**Team နဲ့ Git သုံးနည်း** သင်ခန်းစာအတွက် လေ့ကျင့်ခန်း project ပါ။ Branch ခွဲတာ၊ commit လုပ်တာ၊ Pull Request ဖွင့်တာနဲ့ team လိုက် အလုပ်လုပ်ပုံကို ဒီ repo မှာ ကိုယ်တိုင် စမ်းကြည့်ပါ။

မှားလည်း ပြဿနာ မရှိပါဘူး — စမ်းဖို့ သီးသန့် ဆောက်ထားတဲ့ repo ပါ။

📚 သင်ခန်းစာ (slide၊ cheat sheet၊ practice guide) — <https://github.com/ThecrashO/using-git-and-github-with-team>

---

## ဒီ project က ဘာလဲ

ပစ္စည်းတွေကို ခြင်းတောင်းထဲ ထည့်ပြီး စုစုပေါင်း ဈေးနှုန်း ပြတဲ့ website သေးသေးလေး ပါ။

- **HTML + CSS + JavaScript** — framework မသုံးပါဘူး
- **[Vite](https://vite.dev)** — development server နဲ့ build
- **[Vitest](https://vitest.dev)** — test

## လိုအပ်တာ

| Tool | စစ်နည်း | Download |
|---|---|---|
| Git | `git --version` | <https://git-scm.com/downloads> |
| Node.js 22 (LTS) နဲ့ အထက် | `node --version` | <https://nodejs.org> |
| VS Code (optional) | — | <https://code.visualstudio.com> |

Node.js install လုပ်ရင် `npm` ပါ တစ်ခါတည်း ပါလာပါတယ်။

## Run နည်း

```bash
git clone https://github.com/ThecrashO/git-team-practice.git
cd git-team-practice
npm install
npm run dev
```

Terminal မှာ ပေါ်လာတဲ့ **<http://localhost:5173>** ကို browser နဲ့ ဖွင့်ပါ။ Server ကို ရပ်ချင်ရင် terminal မှာ **Ctrl + C** နှိပ်ပါ။

## npm command များ

| Command | ဘာလုပ်လဲ | ဘယ်တော့ run မလဲ |
|---|---|---|
| `npm install` | `package.json` ထဲက package တွေကို `node_modules/` ထဲ install | Clone ပြီးတာနဲ့ တစ်ခါ |
| `npm run dev` | Development server — code ပြင်တာနဲ့ browser အလိုလို update | Code ရေးနေတုန်း |
| `npm test` | `tests/` ထဲက test တွေ run | Push မလုပ်ခင် |
| `npm run build` | Website ကို `dist/` ထဲ ထုတ် (server ပေါ် တင်ဖို့) | Deploy လုပ်ခါနီး |
| `npm run preview` | `dist/` ကို browser မှာ စမ်းကြည့် | Build ပြီးရင် |

> ⚠️ **`npm test` မှာ ❌ ၂ ခု ကျနေတာ တမင် ထားတာ ပါ** — Task 2 မှာ ပြင်ရမယ့် bug ပါ။

> 💡 `node_modules/` နဲ့ `dist/` က `.gitignore` ထဲ ပါလို့ GitHub ပေါ် မရောက်ပါဘူး။ `npm install` နဲ့ `npm run build` နဲ့ ကိုယ့်စက်မှာ ပြန်ထုတ်လို့ ရလို့ပါ (သင်ခန်းစာ Slide 19)။

---

## လေ့ကျင့်ခန်း

| # | လေ့ကျင့်ခန်း | ဘယ်သူ | Branch | ပြင်ရမယ့် ဖိုင် |
|---|---|---|---|---|
| 1 | ကိုယ့်နာမည် ထည့် | **လူတိုင်း** | `docs/add-your-name` | `members/your-name.md` (အသစ်) |
| 2 | Cart total bug ပြင် | တစ်ယောက် | `fix/cart-total` | `src/utils/calculate-total.js` |
| 3 | Dark mode ထည့် | တစ်ယောက် | `feature/dark-mode` | `src/assets/styles.css` |
| 4 | Code ပြန်စီ | တစ်ယောက် | `refactor/use-format-price` | `src/pages/home.js` |
| 5 | Conflict ဖြေရှင်း | ၂ ယောက်တစ်တွဲ | `feature/add-product-your-name` | `src/services/product-service.js` |

`your-name` နေရာမှာ ကိုယ့်နာမည် ထည့်ပါ — ဥပမာ `docs/add-aung-aung`

👉 အဆင့်တိုင်း အသေးစိတ် — **[docs/practice-tasks.md](docs/practice-tasks.md)**

---

## Team စည်းမျဉ်း

- **main ပေါ်မှာ တိုက်ရိုက် မရေးရ** — အလုပ်တစ်ခု = branch တစ်ခု
- **Code မရေးခင် `git pull origin main`**
- **Branch နာမည်** — `type/short-description` (`feature/`၊ `fix/`၊ `docs/`၊ `refactor/`)
- **Commit message** — `type: ဘာလုပ်လိုက်လဲ` (`feat:`၊ `fix:`၊ `docs:`၊ `refactor:`၊ `test:`၊ `chore:`)
- **Push မလုပ်ခင် `git status` နဲ့ `npm test`**
- **Pull Request ဖွင့်ပြီး review ရမှ merge**
- **ဘယ်ဖိုင် ပြင်မလဲ team ကို ကြိုပြော**
- **`.env` ကို ဘယ်တော့မှ GitHub ပေါ် မတင်ရ**

---

## Folder ဖွဲ့စည်းပုံ

သင်ခန်းစာ Slide 17 ရဲ့ folder ပုံစံအတိုင်း စီထားပါတယ်။

```
git-team-practice/
├── README.md                     ← အခု ဖတ်နေတဲ့ ဖိုင်
├── package.json                  ← project နာမည်၊ npm script၊ သုံးတဲ့ package စာရင်း
├── package-lock.json             ← package version အတိအကျ (လက်နဲ့ မပြင်ရ)
├── index.html                    ← website ရဲ့ အစ စာမျက်နှာ
├── .gitignore                    ← Git ထဲ မထည့်ရမယ့် ဖိုင်စာရင်း
├── .env.example                  ← .env နမူနာ (ဒီ project မှာ မသုံးပါ)
├── docs/
│   └── practice-tasks.md         ← လေ့ကျင့်ခန်း အသေးစိတ်
├── members/
│   └── example-member.md         ← Task 1 အတွက် နမူနာ
├── src/
│   ├── assets/
│   │   └── styles.css            ← အရောင်၊ ပုံစံ
│   ├── components/
│   │   ├── navbar.js             ← အပေါ်က menu bar
│   │   └── product-card.js       ← ပစ္စည်း ကတ်
│   ├── pages/
│   │   └── home.js               ← Home စာမျက်နှာ
│   ├── services/
│   │   └── product-service.js    ← ပစ္စည်း စာရင်း ယူတဲ့ code
│   └── utils/
│       ├── calculate-total.js    ← စုစုပေါင်း တွက်တဲ့ function
│       └── format-price.js       ← ဈေးနှုန်းကို "1,500 ကျပ်" ပုံစံ ပြောင်းတဲ့ function
└── tests/
    ├── calculate-total.test.js   ← calculateTotal ကို စစ်တဲ့ test
    └── format-price.test.js      ← formatPrice ကို စစ်တဲ့ test
```

`npm install` နဲ့ `npm run build` ပြီးရင် `node_modules/` နဲ့ `dist/` ပေါ်လာပါမယ် — Git ထဲ မထည့်ပါနဲ့။
