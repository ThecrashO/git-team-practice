# လေ့ကျင့်ခန်း အသေးစိတ်

Task တိုင်းမှာ **branch ခွဲ → ပြင် → commit → push → Pull Request → review → merge** ဆိုတဲ့ အဆင့်တွေ အတူတူပါပဲ။ ပြင်ရမယ့် **ဖိုင်** ပဲ ကွာပါတယ်။

| # | လေ့ကျင့်ခန်း | ပြင်ရမယ့် ဖိုင် | ဘာသင်ရမလဲ |
|---|---|---|---|
| 1 | ကိုယ့်နာမည် ထည့် | `members/your-name.md` (အသစ်) | ပထမဆုံး Pull Request |
| 2 | Cart total bug ပြင် | `src/utils/calculate-total.js` | `fix:` နဲ့ test |
| 3 | Dark mode ထည့် | `src/assets/styles.css` | `feat:` |
| 4 | Code ပြန်စီ | `src/pages/home.js` | `refactor:` |
| 5 | Conflict ဖြေရှင်း | `src/services/product-service.js` | Conflict |

> 💡 Task 2၊ 3၊ 4 က **ဖိုင် မတူပါဘူး** — သုံးယောက် တစ်ပြိုင်နက် လုပ်လည်း conflict မတက်ပါဘူး။ Task 5 ကတော့ **ဖိုင်တူ၊ နေရာတူ** ကို တမင် ပြင်ခိုင်းတာပါ။

---

## မစခင် (တစ်ခါပဲ လုပ်ရ)

### 1. Invitation ကို accept လုပ်

ဆရာက repo ထဲ collaborator အဖြစ် ထည့်ပေးရင် email ရောက်လာပါမယ်။ **Accept invitation** ကို နှိပ်ပါ။ Email မတွေ့ရင် <https://github.com/notifications> မှာ ကြည့်ပါ။

Accept မလုပ်ရင် push လုပ်တဲ့အခါ `Permission denied` (403) error တက်ပါမယ်။

### 2. Git မှာ ကိုယ့်နာမည် ထည့်

```bash
git config --global user.name "Aung Aung"
git config --global user.email "you@example.com"
```

`you@example.com` နေရာမှာ GitHub account ရဲ့ email ကို ထည့်ပါ။

### 3. Clone ပြီး run ကြည့်

```bash
git clone https://github.com/ThecrashO/git-team-practice.git
cd git-team-practice
npm install
npm run dev
```

<http://localhost:5173> မှာ ပစ္စည်း ၄ ခု ပေါ်ရင် အဆင်သင့် ✅

---

## အလုပ်တိုင်းရဲ့ အဆင့် (Task တိုင်းမှာ ဒါကို ပြန်သုံး)

နမူနာအဖြစ် Task 2 ရဲ့ branch နဲ့ ဖိုင်ကို သုံးထားပါတယ်။

```bash
# ① main ကို နောက်ဆုံး ဖြစ်အောင် လုပ်
git switch main
git pull origin main

# ② branch အသစ် ခွဲ
git switch -c fix/cart-total

# ③ code ပြင်ပြီးရင် ဘာပြောင်းလဲ စစ်
git status
npm test

# ④ commit
git add src/utils/calculate-total.js
git commit -m "fix: include first item in cart total"

# ⑤ push
git push -u origin fix/cart-total
```

⑥ GitHub repo page မှာ **Compare & pull request** ကို နှိပ်ပါ

- **base: main ← compare: ကိုယ့် branch** ဖြစ်ရမယ်
- ဘာလုပ်ခဲ့လဲ၊ ဘယ်လို စစ်ရမလဲ ရေးပါ
- ညာဘက် **Reviewers** မှာ team ထဲက တစ်ယောက် ရွေးပါ
- **Create pull request**

⑦ Reviewer က **Files changed** ကို ကြည့်ပြီး **Review changes → Approve**

⑧ **Merge pull request → Confirm merge → Delete branch**

⑨ ကိုယ့်စက်ကို ပြန် update လုပ်ပါ

```bash
git switch main
git pull origin main
git branch -d fix/cart-total
```

---

## Task 1 — ကိုယ့်နာမည် ထည့် (လူတိုင်း)

**Branch:** `docs/add-your-name` → ဥပမာ `docs/add-aung-aung`

1. `members/example-member.md` ကို copy ကူးပြီး ကိုယ့်နာမည်နဲ့ ဖိုင်အသစ် လုပ်ပါ
   - ✅ `members/aung-aung.md` (kebab-case၊ English)
   - ❌ `members/Aung Aung.md`၊ `members/အောင်အောင်.md`
2. ဖိုင်ထဲမှာ ကိုယ့်အကြောင်း ရေးပါ

   ```markdown
   # Aung Aung

   - GitHub: aung-aung-dev
   - ဒီနေ့ သင်ခဲ့တာထဲက အကြိုက်ဆုံး: ...
   ```

3. Commit: `docs: add aung-aung`
4. Push → Pull Request → တခြားတစ်ယောက်က review → merge

> 💡 လူတိုင်း **ဖိုင်အသစ် တစ်ခုစီ** ဆောက်တာမို့ အယောက် ၂၀ တစ်ပြိုင်နက် လုပ်လည်း conflict မတက်ပါဘူး။

---

## Task 2 — Cart total bug ပြင်

**Branch:** `fix/cart-total` · **ဖိုင်:** `src/utils/calculate-total.js`

**ပြဿနာ:** ပစ္စည်း ၁ ခု ထည့်ရင် total က `0 ကျပ်` ပဲ ပြတယ်။ ၂ ခု ထည့်ရင်လည်း ဒုတိယ ပစ္စည်းရဲ့ ဈေးပဲ ပြတယ်။

1. `npm test` run ကြည့်ပါ — ❌ ၂ ခု ပေါ်ပါမယ်။ Error message (`expected 0 to be 1500`) ကို ဖတ်ပါ
2. `calculate-total.js` ထဲက `for` loop ကို ကြည့်ပါ

<details>
<summary>💡 Hint</summary>

Array ရဲ့ ပထမဆုံး ပစ္စည်းက `items[0]` ပါ — `items[1]` မဟုတ်ပါဘူး။ Loop က ဘယ်ကနေ စနေလဲ?

</details>

<details>
<summary>✅ အဖြေ</summary>

```diff
- for (let i = 1; i < items.length; i++) {
+ for (let i = 0; i < items.length; i++) {
```

</details>

3. `npm test` ပြန် run ပါ — ✅ ၅ ခုလုံး အောင်ရမယ်
4. Browser မှာ လက်ဖက်ရည် ၁ ခု ထည့်ကြည့်ပါ — `1,500 ကျပ်` ပြရမယ်
5. Commit: `fix: include first item in cart total`
6. Pull Request description နမူနာ:

   ```markdown
   ## ဘာပြင်လဲ
   Cart total မှာ ပထမ ပစ္စည်းကို မပေါင်းမိတဲ့ bug ကို ပြင်တယ်။

   ## ဘယ်လို စစ်မလဲ
   - `npm test` — ၅ ခုလုံး အောင်ရမယ်
   - ပစ္စည်း ၁ ခု ထည့်ရင် total မှန်ရမယ်
   ```

---

## Task 3 — Dark mode ထည့်

**Branch:** `feature/dark-mode` · **ဖိုင်:** `src/assets/styles.css`

**လိုချင်တာ:** Computer ကို dark mode ထားရင် website လည်း အမှောင်ရောင် ဖြစ်ရမယ်။

1. `styles.css` ထိပ်ဆုံးက `:root { ... }` ကို ကြည့်ပါ — အရောင်တွေ အကုန် variable နဲ့ ရေးထားတယ်
2. Dark mode မှာ အဲဒီ variable တွေကို အရောင်ပြောင်းတဲ့ code ကို `:root` အောက်မှာ ထည့်ပါ

<details>
<summary>✅ အဖြေ</summary>

```css
@media (prefers-color-scheme: dark) {
  :root {
    --color-background: #111827;
    --color-text: #f3f4f6;
    --color-card: #1f2937;
    --color-border: #374151;
    --color-primary: #93c5fd;
    --color-on-primary: #111827;
  }
}
```

</details>

3. စစ်နည်း — Chrome ဒါမှမဟုတ် Edge မှာ **F12 → ⋮ → More tools → Rendering → Emulate CSS media feature prefers-color-scheme → dark**
   (ဒါမှမဟုတ် Windows **Settings → Personalization → Colors → Dark**)
4. Commit: `feat: add dark mode`

---

## Task 4 — Code ပြန်စီ (refactor)

**Branch:** `refactor/use-format-price` · **ဖိုင်:** `src/pages/home.js`

**ပြဿနာ:** ဈေးနှုန်းကို "1,500 ကျပ်" ပုံစံ ပြောင်းတဲ့ code က **နှစ်နေရာ** မှာ ရှိနေတယ်:

- `src/utils/format-price.js` ထဲက `formatPrice()`
- `src/pages/home.js` ထဲက `updateCart()` — `total.toLocaleString("en-US") + " ကျပ်"`

နောက်တစ်ယောက်က "ကျပ်" ကို "MMK" ပြောင်းချင်ရင် နှစ်နေရာ ပြင်ရမယ် — တစ်နေရာ မေ့ကျန်ခဲ့ရင် bug ဖြစ်မယ်။

1. `home.js` ထိပ်မှာ `formatPrice` ကို import လုပ်ပါ
2. `updateCart()` ထဲမှာ `formatPrice(total)` ကို သုံးပါ

<details>
<summary>✅ အဖြေ</summary>

```diff
  import { getProducts } from "../services/product-service.js";
  import { calculateTotal } from "../utils/calculate-total.js";
+ import { formatPrice } from "../utils/format-price.js";
  ...
- document.getElementById("cart-total").textContent = total.toLocaleString("en-US") + " ကျပ်";
+ document.getElementById("cart-total").textContent = formatPrice(total);
```

</details>

3. Website က **အရင်အတိုင်း** ပဲ ဖြစ်ရမယ် — refactor ဆိုတာ ပုံစံ မပြောင်းဘဲ code ကို ပိုသန့်အောင် ပြန်စီတာပါ
4. Commit: `refactor: use formatPrice in cart total`

---

## Task 5 — Conflict ဖြေရှင်း (၂ ယောက်တစ်တွဲ)

**Branch:** `feature/add-product-your-name` (A နဲ့ B တစ်ယောက်စီ) · **ဖိုင်:** `src/services/product-service.js`

ဒီ task က **conflict တမင် ဖြစ်အောင်** လုပ်တာပါ။

### အဆင့် 1 — နှစ်ယောက်လုံး တစ်ပြိုင်နက်

```bash
git switch main
git pull origin main
git switch -c feature/add-product-aung-aung
```

`product-service.js` ထဲမှာ `ထမင်းကြော်` အောက်မှာ ပစ္စည်း အသစ် ထည့်ပါ

- A: `{ id: 5, name: "ကြာဇံဟင်း", price: 2000 },`
- B: `{ id: 5, name: "အုန်းနို့ခေါက်ဆွဲ", price: 2500 },`

ပြီးရင် commit၊ push၊ Pull Request ဖွင့်ပါ။

### အဆင့် 2 — A က အရင် merge

B က A ရဲ့ Pull Request ကို approve → A က merge

### အဆင့် 3 — B ရဲ့ Pull Request မှာ conflict ပေါ်မယ်

GitHub မှာ **"This branch has conflicts that must be resolved"** ပေါ်လာပါမယ်။ B က ကိုယ့်စက်မှာ ဖြေရှင်းရပါမယ်:

```bash
git switch main
git pull origin main
git switch feature/add-product-su-su
git merge main
```

```
CONFLICT (content): Merge conflict in src/services/product-service.js
```

### အဆင့် 4 — VS Code မှာ ဖြေရှင်း

```
<<<<<<< HEAD
    { id: 5, name: "အုန်းနို့ခေါက်ဆွဲ", price: 2500 },
=======
    { id: 5, name: "ကြာဇံဟင်း", price: 2000 },
>>>>>>> main
```

- `HEAD` = B ကိုယ်တိုင် ရေးထားတာ · `main` = A ရေးပြီး merge လုပ်ပြီးသား
- ဘယ်ဟာ ထားမလဲ? → **နှစ်ခုလုံး** (**Accept Both Changes**)
- ⚠️ id တူနေတယ် — A ရဲ့ ပစ္စည်းကို အပေါ်ထားပြီး B ရဲ့ ပစ္စည်းကို `id: 6` ပြောင်းပါ
- `<<<<<<<`၊ `=======`၊ `>>>>>>>` တွေ ကျန်မနေရပါဘူး

ပြီးသွားရင် ဒီလို ဖြစ်ရမယ်:

```js
    { id: 4, name: "ထမင်းကြော်", price: 3500 },
    { id: 5, name: "ကြာဇံဟင်း", price: 2000 },
    { id: 6, name: "အုန်းနို့ခေါက်ဆွဲ", price: 2500 },
```

### အဆင့် 5 — ပြီးအောင် လုပ်

```bash
npm run dev
git add src/services/product-service.js
git commit --no-edit
git push
```

- `npm run dev` — website မှာ ပစ္စည်း ၆ ခု ပေါ်ရဲ့လား စစ်ပါ (Ctrl + C နဲ့ ပြန်ရပ်)
- `--no-edit` — Git ပေးတဲ့ merge message ကို သုံးတယ် (editor မပွင့်အောင်)

GitHub က Pull Request page ကို refresh လုပ်ရင် conflict ပျောက်ပြီး **Merge pull request** နှိပ်လို့ ရပါပြီ ✅

> 😱 ကြောက်သွားရင် `git merge --abort` — merge မလုပ်ခင် အခြေအနေကို ပြန်ရောက်ပါမယ်။

> 💡 **ဘာသင်ရလဲ:** A နဲ့ B က **"ဒီဖိုင် ပြင်မယ်"** လို့ ကြိုပြောခဲ့ရင် conflict မတက်ပါဘူး — တစ်ယောက် ပြီးမှ တစ်ယောက် လုပ်ရုံပါပဲ။

> 💡 တွဲတွေ များရင် နောက်မှ merge လုပ်တဲ့ တွဲတိုင်း conflict ထပ်ကြုံပါမယ် — ပုံမှန်ပါပဲ။ id ကို နောက်ဆုံး id + 1 ပေးပါ။

---

## ပြဿနာ ဖြေရှင်းနည်း

| Error / ပြဿနာ | အကြောင်းရင်း | ဖြေရှင်းနည်း |
|---|---|---|
| `'npm' is not recognized` | Node.js မရှိသေး | Node.js install → terminal ပိတ်ပြီး ပြန်ဖွင့် |
| `'vite' is not recognized` / `Cannot find module` | `npm install` မလုပ်ရသေး | `npm install` |
| `Port 5173 is in use, trying another one...` | Dev server တစ်ခု run နေပြီးသား | Terminal ပြတဲ့ URL အသစ် (ဥပမာ 5174) ကို ဖွင့် |
| `Permission denied` (403) — push လုပ်တုန်း | Invitation accept မလုပ်ရသေး | Email ထဲက invitation ကို accept |
| `! [rejected] ... (fetch first)` | GitHub မှာ ကိုယ့်ဆီ မရှိတဲ့ commit ရှိနေ | `git pull origin <branch>` ပြီးမှ push |
| `CONFLICT (content)` | ဖိုင်တူ နေရာတူကို ပြင်မိ | Task 5 အဆင့် 4 |
| Terminal မှာ စာမျက်နှာ ထူးထူး ပေါ်ပြီး ထွက်မရ | Git က Vim editor ဖွင့်လိုက်တာ | `Esc` နှိပ် → `:wq` ရိုက် → Enter |

### main ပေါ်မှာ မှားပြီး commit လုပ်မိရင် (push မလုပ်ရသေး)

```bash
git switch -c fix/my-work       # commit ကို branch အသစ်ဆီ ယူသွား
git switch main
git reset --hard origin/main    # main ကို GitHub အတိုင်း ပြန်ထား
git switch fix/my-work          # ဆက်အလုပ်လုပ်
```

> ⚠️ `git reset --hard` က commit မလုပ်ရသေးတဲ့ ပြင်ဆင်မှုတွေကို ဖျက်ပစ်ပါတယ်။ `git status` မှာ `nothing to commit, working tree clean` ပြမှ run ပါ။ မသေချာရင် ဆရာ့ကို အရင် မေးပါ။
