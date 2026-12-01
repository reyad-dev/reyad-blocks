<div dir="rtl">

<div align="center">

🌐 [**English**](README.md) &nbsp;·&nbsp; **العربية**

<br />

<img src="public/og.png" alt="ReyadBlocks (Blocks Code): مكتبة بلوكس متحركة ومعاها برومت للذكاء الاصطناعي والكود الجاهز" width="100%" />

# ReyadBlocks (Blocks Code) | مكتبة مكونات وأقسام React متحركة بالـ Tailwind CSS وبرومتات للذكاء الاصطناعي

**ReyadBlocks (Blocks Code)** من تطوير **محمد رياض (@reyad-dev)** هي مكتبة مفتوحة المصدر فيها **38 بلوك ومكوّن متحرك** (26 قسم صفحات كامل و12 مكوّن قابل لإعادة الاستخدام) مبنيين بـ **React 19 وTailwind CSS v4**، والحركة بـ Framer Motion أو GSAP.

خصّص أي بلوك لايف من المتصفح، وبعدين انسخ **برومت هندسي دقيق** لمساعد البرمجة بالذكاء الاصطناعي (Claude Code، Cursor، v0، Bolt، Lovable…) أو انسخ **الكود الحقيقي الجاهز** وشغّله فورًا.

[**الموقع لايف**](https://blocks.reyad.site/) · [**صانع الصفحات (Page Builder)**](https://blocks.reyad.site/builder/) · [**Read in English**](README.md) · [**إضافة بلوك جديد**](#إضافة-بلوك-جديد)

![Astro](https://img.shields.io/badge/Astro-7-FF5D01?logo=astro&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-14-0055FF?logo=framer&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

</div>

---

## المحتويات

- [فكرة المشروع وليه موجود؟](#فكرة-المشروع-وليه-موجود)
- [المميزات الكاملة](#المميزات-الكاملة)
- [لقطات من الموقع](#لقطات-من-الموقع)
- [كل الـ 38 بلوك في المكتبة](#كل-الـ-38-بلوك-في-المكتبة)
- [تشغيل المشروع محليًا](#تشغيل-المشروع-محليًا)
- [إزاي تستخدم أي بلوك في مشروعك](#إزاي-تستخدم-أي-بلوك-في-مشروعك)
- [إزاي المشروع شغال من جوه (المعمارية)](#إزاي-المشروع-شغال-من-جوه-المعمارية)
- [إضافة بلوك جديد والمساهمة](#إضافة-بلوك-جديد-والمساهمة)
- [الرفع والاستضافة (Deploy)](#الرفع-والاستضافة-deploy)
- [التقنيات المستخدمة وخارطة الطريق](#التقنيات-المستخدمة-وخارطة-الطريق)
- [المطوّر والترخيص](#المطوّر-والترخيص)

---

## فكرة المشروع وليه موجود؟

في عالم الـ **Vibe Coding**، جودة الكود اللي بيطلعه الذكاء الاصطناعي بتعتمد بشكل مباشر على دقة الوصف اللي بتديهوله — جملة زي *"اعمل لي Hero section شكله حلو"* عمرها ما بتطلع نتيجة احترافية. أغلب المكتبات بتديك كود وبس، لكن **Blocks Code** بيطلعلك **المُخرجين من نفس المصدر**:

| المُخرج | بتاخد إيه؟ | تستخدمه إمتى؟ |
|---|---|---|
| **البرومت (AI Prompt)** | مواصفات هندسية كاملة: تقسيم التصميم (Layout)، النصوص بالحرف، الألوان والزوايا (Tokens)، تفاصيل كل حركة بالأرقام (المدة، الـ Spring، الـ Easing)، وقواعد الـ Accessibility. بيتكيّف أوتوماتيك حسب **8 تقنيات مختلفة**: React، Next.js، Vue 3، Svelte 5، Astro، HTML/CSS/JS عادي، Flutter، أو SwiftUI. | لما تكون عايز مساعد الـ AI يبني البلوك جوه مشروعك بنفس أسلوبك وتقنيتك. |
| **الكود الحقيقي (Real Code)** | مكوّن **React + Tailwind CSS v4** مستقل، بنفس الكود اللي شغّال في المعاينة اللايف. وبعض البلوكس معاها نسخة **HTML/CSS/JS**. | لما تكون عايز تاخد الكود Copy-Paste وتطلّع الشغل لايف في 30 ثانية. |

أي تعديل تعمله — سواء في عنوان، أو لون، أو قوة حركة — **بيسمّع في نفس اللحظة في المعاينة اللايف، وفي البرومت، وفي الكود**.

---

## المميزات الكاملة

- **Playground تفاعلي لايف:** عدّل النصوص، الألوان، السلايدرز (الأرقام)، القوائم المنسدلة، والـ Toggles لكل بلوك. جرّب العرض على مقاس **الديسكتوب (`100%`)**، **التابلت (`768px`)**، و**الموبايل (`390px`)** عن طريق CSS Container Queries، مع أزرار:
  - **Replay:** إعادة تشغيل الأنيميشن من الأول.
  - **Remix:** توليد ألوان وحركة متناسقة عشوائيًا بضغطة زر.
  - **Reset:** رجوع للإعدادات الافتراضية.
  - **Share:** نسخ رابط بيحفظ تعديلاتك في الـ URL (`#o=...`) عشان أي حد يفتحه يشوف نفس نسختك.
  - **Add to page:** إضافة البلوك بتعديلاتك لصانع الصفحات.
- **إعدادات Studio:** افتح Studio من شريط التنقل في أي صفحة. الإعدادات بتتحفظ بين التبويبات (`localStorage` + `useSyncExternalStore`):
  - **ألوان البراند (Brand Tokens):** 4 ثيمات داكنة جاهزة (*Midnight*، *Ember*، *Mint*، *Grape*) أو تقدر تحدد ألوانك الخاصة (Primary، Secondary، Tertiary، Background، Surface، Text) واستدارة الحواف (Radius) مرة واحدة، فتتطبق على كل البلوكس والبرومتات والكود.
  - **إحساس الحركة (Motion Feel):** سويتش عام بين **هادي (Calm)**، **حيوي (Lively)**، و**مجنون (Wild)** يظبط سرعة وقوة الحركات في المكتبة كلها.
  - **الوضع العربي و RTL (`EN` / `عربي`):** يحوّل المعاينات فورًا للعربي من اليمين للشمال (`dir="rtl"`) بخط `IBM Plex Sans Arabic`، ويزوّد البرومت بتعليمات الـ RTL والـ Logical Properties أوتوماتيك، ويضيف تعليقات RTL في الكود.
- **صانع الصفحات ([`/builder/`](https://blocks.reyad.site/builder/)):** جمّع أكتر من بلوك من المكتبة، رتّبهم بالسحب والإفلات (Drag & Drop) أو بأسهم `↑` و `↓`، شوف الصفحة كلها متركبة تحت بعضها لايف، وبعدين صدّر:
  - **برومت واحد مجمّع للصفحة كلها** بالترتيب، أو
  - **ملف ZIP جاهز** (بيتعمل جوه المتصفح بدون أي مكتبات خارجية) وفيه: `Page.tsx`، مجلد `components/blocks/*.tsx`، ملف `PROMPT.md`، وملف `README.md`.
- **دعم 8 تقنيات في البرومت:** بدّل التقنية المستهدفة بين React و Next.js و Vue 3 و Svelte 5 و Astro و HTML/CSS/JS و Flutter و SwiftUI، والبرومت يتظبط على أساسها.
- **متوافق مع shadcn Registry:** كل بلوك له ملف JSON ثابت على `/r/<slug>.json` (والفهرس كامل على `/r/registry.json`) عشان يتسطب بأمر CLI واحد.
- **بحث سريع وفلترة بالـ Tags وشريط التصنيفات:** بحث لحظي من الصفحة الرئيسية (اضغط `/` للوصول السريع)، أزرار Tags، وشريط علوي مقسّم لـ **Sections** و **Components** مع عدد البلوكس وصفحات تصفح مستقلة (`/browse/<view>/`).
- **معاينات معزولة وتحميل ذكي (Lazy Loading):** كل معاينة بتشتغل جوه إطار معزول (`isolate` و `contain: layout paint` ومنع روابط `#` الوهمية من التأثير على الصفحة)، وبلوكس المعرض بتتحمل بس لما تقرب من شاشة المستخدم عشان التصفح يفضل ناعم وسريع على الموبايل.
- **Accessibility و SEO متكامل:** احترام `prefers-reduced-motion`، دعم الكيبورد، HTML دلالي سليم، خريطة موقع `@astrojs/sitemap`، روابط Canonical، بطاقات OG و Twitter، بيانات مهيكلة JSON-LD، وملف `robots.txt`.

---

## لقطات من الموقع

| المكتبة | الـ Playground | صانع الصفحات (عربي RTL) |
|---|---|---|
| ![مكتبة Blocks Code مع العنوان المتحرك والبحث](docs/screenshots/library.jpg) | ![صفحة الـ Playground بالتحكم المباشر والبرومت والكود](docs/screenshots/playground.jpg) | ![صانع الصفحات وهو بيصدّر صفحة عربي من اليمين للشمال](docs/screenshots/page-builder-arabic.jpg) |

---

## كل الـ 38 بلوك في المكتبة

المكتبة فيها حاليًا **38 بلوك مستقل**، منهم **26 قسم صفحات كامل (Sections)** و**12 مكوّن جاهز (Components)**.

### الأقسام — Sections (25)

| البلوك | التصنيف | الحركة والتفاعل المميز | الكود المتاح |
|---|---|---|---|
| [Kinetic Aurora](https://blocks.reyad.site/blocks/hero/kinetic-aurora/) | Hero | أورورا متحركة، ظهور العنوان كلمة كلمة من الضباب، زرار مغناطيسي، وإضاءة تتبع الماوس | React, HTML |
| [Particle Bloom](https://blocks.reyad.site/blocks/hero/particle-bloom/) | Hero | آلاف الجزيئات على Canvas بتكتب الكلمة، تبعد عن الماوس، وتنفجر لما تدوس | React |
| [X-Ray Lens](https://blocks.reyad.site/blocks/hero/xray-lens/) | Hero | عدسة بتتحرك بالماوس وتكشف المخطط الهندسي والـ Blueprint اللي تحت التصميم | React |
| [Orbit Carousel](https://blocks.reyad.site/blocks/hero/orbit-carousel/) | Hero | حلقة كروت ثلاثية الأبعاد بتلف تلقائي وتتسحب بالقصور الذاتي وتهدى مع الماوس | React |
| [Launch Countdown](https://blocks.reyad.site/blocks/hero/launch-countdown/) | Hero | عداد تنازلي 3D بأرقام بتتقلب (Split-Flap)، أشعة ضوء، وفورم قائمة انتظار | React |
| [Showcase Columns](https://blocks.reyad.site/blocks/hero/showcase-columns/) | Hero | أعمدة كروت بتتحرك عكس بعض وتهدى مع الماوس، وخط مرسوم تحت الكلمة | React |
| [Reelmark Video Hero](https://blocks.reyad.site/blocks/hero/reelmark/) | Hero | كاروسيل فيديو مقوّس من 10 كروت بحركة سحب ناعمة ومكوّن ناف بار `ReelmarkNav` | React |
| [Cycling Logo Wall](https://blocks.reyad.site/blocks/logos/cycling-wall/) | Logos | شبكة لوجوهات بتتبدل بموجة قطرية أو عشوائية من الضباب، والماوس ينوّر خطوط الشبكة | React |
| [Bento Spotlight](https://blocks.reyad.site/blocks/features/bento-spotlight/) | Features | إضاءة تمشي على حدود الكروت مع الماوس، Tilt 3D، و4 رسوم متحركة جوه المربعات | React |
| [Dish Orbit Carousel](https://blocks.reyad.site/blocks/features/feature-orbit/) | Features | منيو بصور أطباق شفافة بتلف في مدار، مع عرض المكونات والبحث في الأطباق | React |
| [Live Bento](https://blocks.reyad.site/blocks/features/live-bento/) | Features | 6 مربعات كل واحد فيها تجربة حية شغّالة (رسم بياني، عداد، مفاتيح، كرة أرضية، فحص، مدار) | React |
| [Hotspot Explorer](https://blocks.reyad.site/blocks/features/hotspot-explorer/) | Features | جولة تفاعلية على صورة المنتج بنقاط نابضة وإضاءة تتنقل مع جولة تلقائية | React |
| [Process Steps](https://blocks.reyad.site/blocks/features/process-steps/) | Features | شكل SVG بيتحوّل بنعومة بين خطوات العمل مع أرقام بتلف وتبويبات بمؤقت | React |
| [Compare Slider](https://blocks.reyad.site/blocks/features/compare-slider/) | Features | مقارنة قبل وبعد بمقبض Spring ناعم يعمل بالسحب واللمس وأسهم الكيبورد | React |
| [Product Customizer](https://blocks.reyad.site/blocks/features/product-customizer/) | Features | مخصّص منتج: اللون بيتصب زي السائل، تغيير الخامة والمقاس، وحفر اسم لايف | React |
| [Gallery Lightbox](https://blocks.reyad.site/blocks/features/gallery-lightbox/) | Features | معرض صور بفلترة متحركة و Lightbox يكبر من مكان الكارت مع السحب | React |
| [Scroll Expand Media](https://blocks.reyad.site/blocks/features/scroll-expand/) | Features | إطار ميديا بيتمدد بنعومة مع السكرول من كارت صغير لشاشة كاملة | React |
| [Scroll Counters](https://blocks.reyad.site/blocks/stats/scroll-counters/) | Stats | أرقام إحصائيات بتعدّ في موجة عند الظهور أو مربوطة بالسكرول مع أشرطة تقدم | React |
| [Rolling Pricing](https://blocks.reyad.site/blocks/pricing/rolling-pricing/) | Pricing | سويتش شهري/سنوي منزلق، أسعار أرقامها بتلف زي العداد، وإطار ضوئي يدور حول الباقة المميزة | React |
| [Compare Table Pricing](https://blocks.reyad.site/blocks/pricing/compare-table/) | Pricing | جدول مقارنة باقات بعمود بارز يتزحلق مع الماوس، أسعار بتلف، وفلتر للفروق بس | React |
| [Swipe Deck](https://blocks.reyad.site/blocks/testimonials/swipe-deck/) | Testimonials | كروت آراء عملاء على شكل رصة تسحبها وترميها وترجع تحت الكومة | React |
| [Marquee Testimonial Wall](https://blocks.reyad.site/blocks/testimonials/marquee-wall/) | Testimonials | أعمدة تقييمات بتتحرك عكس بعض وتقف عند الماوس مع ماركر يعلّم الجمل المهمة | React |
| [Spring FAQ](https://blocks.reyad.site/blocks/faq/spring-accordion/) | FAQ | أسئلة شائعة بتتفتح بحركة Spring وبحث لايف يفلتر الأسئلة ويعلّم الكلمات المطابقة | React |
| [Velocity Marquee](https://blocks.reyad.site/blocks/cta/velocity-marquee/) | CTA | صفوف نصوص عملاقة تتسرّع وتتعكس وتميل حسب سرعة السكرول | React |
| [Quote Builder](https://blocks.reyad.site/blocks/cta/quote-builder/) | CTA | حاسبة تسعير فورية باختيار الخدمة والكمية والإضافات وإجمالي أرقامه بتلف زي العداد | React |
| [Giant Wordmark Footer](https://blocks.reyad.site/blocks/footer/giant-wordmark/) | Footer | فوتر متكامل يتتوّجه اسم براند عملاق بعرض الصفحة حروفه تترفع وتنور مع الماوس | React |

### المكونات — Components (12)

| البلوك | التصنيف | الحركة والتفاعل المميز | الكود المتاح |
|---|---|---|---|
| [Liquid Magnet Button](https://blocks.reyad.site/blocks/buttons/liquid-magnet/) | Buttons | زرار مغناطيسي ينجذب للماوس، يتملى بلون سائل من نقطة الدخول ويطلع Ripple عند الضغط | React, HTML |
| [Hold to Confirm](https://blocks.reyad.site/blocks/buttons/hold-confirm/) | Buttons | اضغط مطولًا للتأكيد: اللون يتملى، حلقة تقدم تدور، الزرار يهتز، وفي الآخر كونفيتي | React |
| [Signature Button Set](https://blocks.reyad.site/blocks/buttons/signature-set/) | Buttons | 6 أزرار احترافية في ملف واحد: شعاع حدود، لمعة، ضغطة 3D، تتبع إضاءة، سهم يملأ الزرار، وحروف بتلف | React |
| [Bottom Border Stroke Pulse](https://blocks.reyad.site/blocks/buttons/border-pulse/) | Buttons | زرار بشعاع ليزر يمسح الحد السفلي مع انعكاس ضوئي نابض بالأسفل | React |
| [Decode Scramble](https://blocks.reyad.site/blocks/text/decode-scramble/) | Text | عنوان حروفه بتتفك من رموز عشوائية حرف بحرف عند الظهور وعند مرور الماوس | React, HTML |
| [Flip Word Rotator](https://blocks.reyad.site/blocks/text/flip-rotator/) | Text | عنوان فيه كلمة متغيرة حروفها تتقلب 3D بالتتابع مع تمدد عرض الحاوية وخط عداد | React |
| [Holo Foil Card](https://blocks.reyad.site/blocks/cards/holo-foil/) | Cards | كارت هولوجرافيك بيميل 3D مع الماوس بلمعة قوس قزح ونجوم وبريق ويتقلب للضهر | React |
| [Morph Cursor](https://blocks.reyad.site/blocks/cursor/morph-cursor/) | Cursor | مؤشر مخصص بحلقة وذيل نقاط، يحضن الأزرار، يتحول لكبسولة بعنوان فوق الصور، ولمؤشر كتابة فوق النصوص | React |
| [Floating Fields](https://blocks.reyad.site/blocks/inputs/floating-field/) | Inputs | حقول نص وإيميل وباسورد قابلة لإعادة الاستخدام بعنوان عائم ورسائل تحقق وزر إظهار الباسورد | React |
| [Searchable Select](https://blocks.reyad.site/blocks/inputs/search-select/) | Inputs | قائمة اختيار بالبحث تدعم التنقل بالكيبورد وحالة عدم وجود نتائج وربط الفورم الأصلي | React |
| [Checkbox & Switch](https://blocks.reyad.site/blocks/forms/choice-controls/) | Forms | عناصر Checkbox و Switch جاهزة للفورمز بتفاعل كيبورد أصلي وحالة التعطيل وحركة سلسة | React |
| [Morph Navbar](https://blocks.reyad.site/blocks/navigation/morph-navbar/) | Navigation | ناف بار كبسولة عائم يصغر مع السكرول، يستخبى وانت نازل ويظهر وانت طالع، بقائمة موبايل متحولة | React |

---

## تشغيل المشروع محليًا

المشروع بيتطلب **Node.js `>= 22.18`**.

```bash
git clone https://github.com/reyad-dev/blocks-code.git
cd blocks-code
npm install
npm run dev        # يفتح السيرفر المحلي على http://localhost:4321
```

### الأوامر المتاحة

| الأمر | بيعمل إيه؟ |
|---|---|
| `npm run dev` | يشغّل سيرفر التطوير المحلي (`http://localhost:4321`) |
| `npm run validate` | يفحص كل البلوكس: وجود الملفات المطلوبة، تطابق القيم الافتراضية بين `block.json` و `block.tsx`، استقلالية الـ imports، وسلامة الـ templates |
| `npm run build` | يشغّل `npm run validate` ثم `astro check` لفحص الأنواع، وبعدها يبني النسخة الـ Static في مجلد `dist/` |
| `npm run build:fast` | يبني الموقع فورًا بـ `astro build` بدون خطوات الفحص |
| `npm run preview` | يعرض نسخة `dist/` المبنية محليًا عشان تجربها زي الإنتاج بالظبط |
| `npm run new:block -- <category>/<slug> <section\|component>` | ينشئ مجلد بلوك جديد بالملفات الأساسية جاهزة للتعديل |

> **ملحوظة مهمة على Windows:** ما تشغّلش `npm run build` وسيرفر `npm run dev` شغّال في نفس الوقت لأنهم بيستخدموا نفس مجلد `node_modules/.vite`. اقفله الأول قبل البناء.

---

## إزاي تستخدم أي بلوك في مشروعك

### الطريقة 1: عن طريق shadcn CLI

سطّب أي بلوك بأمر واحد مباشرة جوه مشروعك:

```bash
npx shadcn@latest add https://blocks.reyad.site/r/kinetic-aurora.json
```

وفهرس الـ Registry كامل متاح على `https://blocks.reyad.site/r/registry.json`.

### الطريقة 2: نسخ الكود الجاهز (Copy-Paste)

1. افتح أي بلوك في الموقع وعدّل الألوان والنصوص والحركة زي ما تحب.
2. افتح تبويب **Code**، اختار النسخة لو فيه أكتر من واحدة، وانسخ الكود.
3. نزّل المكتبات المطلوبة (غالبًا `npm i framer-motion lucide-react`) في مشروع يستخدم **React 19** (أو 18+) و **Tailwind CSS v4** (الـ Container Queries مدعومة فيه أساسيًا).

### الطريقة 3: البرومت لمساعد الذكاء الاصطناعي

1. افتح تبويب **AI prompt** تحت أي بلوك.
2. اختار التقنية اللي شغال بيها (`React`، `Next.js`، `Vue 3`، `Svelte 5`، `Astro`، `HTML`، `Flutter`، أو `SwiftUI`).
3. انسخ البرومت وابعته لـ **Claude Code، Cursor، v0، Bolt، Lovable** أو أي أداة AI بتبرمج بيها.

### الطريقة 4: بناء صفحة كاملة في Page Builder

اضغط **Add to page** على البلوكس اللي عجبتك، وادخل على [**صانع الصفحات**](https://blocks.reyad.site/builder/)، رتّب الأقسام، وحمّل **مشروع React كامل في ملف ZIP** أو انسخ **برومت الصفحة كلها**.

---

## إزاي المشروع شغال من جوه (المعمارية)

### 1. سلسلة حساب القيم (Resolution Chain)

كل بلوك بيشتغل عبر مسار واحد موحّد (`src/lib/resolve.ts`) يضمن إن المعاينة والبرومت والكود عمرهم ما يختلفوا عن بعض:

```text
القيم الافتراضية (block.json)
  └─▶ نصوص اللغة (i18n.ar لما تختار عربي)
        └─▶ ألوان البراند (Studio: primary, secondary, tertiary, background, surface, text, radius)
              └─▶ إحساس الحركة (Calm: 1.6x مدة / 0.5x قوة · Lively: 1x · Wild: 0.6x / 1.7x)
                    └─▶ تعديلات المستخدم (أدوات الـ Playground أو هاش الرابط #o=)
                          │
                          ├──► block.tsx  ──► المعاينة اللايف + كود React (بيتحدث بين علامتي @options)
                          ├──► prompt.md  ──► البرومت المخصّص للتقنية (+ قسم RTL تلقائيًا في العربي)
                          └──► code/*     ──► ملفات اللغات الإضافية (HTML, Vue, Svelte, Flutter…)
```

### 2. هيكل مجلد كل بلوك

كل بلوك عبارة عن مجلد مستقل جوه `src/blocks/<category>/<slug>/`:

```text
src/blocks/<category>/<slug>/
├── block.json   # الاسم، الوصف، النوع، الـ tags، الـ dependencies، الخيارات القابلة للتعديل، والنصوص العربي i18n.ar
├── block.tsx    # مكوّن React مستقل بالكامل (فيه علامتي @options-start و @options-end)
├── prompt.md    # قالب البرومت باستخدام: {{=key}} و {{#if}}…{{/if}} و {{#unless}} و {{#eq}}
└── code/        # مجلد اختياري للغات تانية (مثلاً html.html أو vue.vue أو svelte.svelte)
```

- **استقلالية الكود:** ملف `block.tsx` ممنوع يستورد أي حاجة من جوه المشروع — بس `react` والمكتبات المعلنة في `block.json` تحت `dependencies`.
- **Container Queries بدل الـ iframes:** البلوكس بتستخدم `@container` و `@md:` و `@lg:` بدل مقاسات الشاشة العامة، عشان تقدر تجرب الموبايل والتابلت جوه نفس الصفحة بسلاسة.
- **حالة عالمية بدون مكتبات تقيلة:** مخزن الـ Studio (`src/lib/studio.ts`) مبني بـ `useSyncExternalStore` + `localStorage` عشان يربط كل جُزر React في Astro مع بعض، ومحرك الـ Templates (`src/lib/template.ts`) وضغط الـ ZIP (`src/lib/zip.ts`) مكتوبين بالكامل بدون dependencies خارجية.

### 3. خريطة ملفات المشروع

```text
blocks-code/
├── .claude/skills/add-block/   # دليل وخطوات إضافة بلوك أو لغة جديدة لمساعدي الذكاء الاصطناعي
├── .github/workflows/          # ملفات النشر التلقائي على Azure Static Web Apps و cPanel FTP
├── docs/screenshots/           # صور التوثيق الموجودة في الـ README
├── public/                     # favicon.svg، og.png، .htaccess، staticwebapp.config.json
├── scripts/
│   ├── new-block.mjs           # سكريبت إنشاء بلوك جديد
│   └── validate-blocks.mjs     # سكريبت التحقق من تطابق القيم الافتراضية والـ imports والـ templates
├── src/
│   ├── blocks/                 # كل الـ 38 بلوك مقسّمين على 16 تصنيف
│   ├── components/             # StudioSettings، Playground، PageBuilder، OutputPanel، Stage، Controls، CodeView…
│   ├── layouts/Base.astro      # القالب الأساسي، الـ SEO والـ JSON-LD، الهيدر وشريط التصنيفات
│   ├── lib/                    # registry.ts، studio.ts، resolve.ts، template.ts، react-export.ts، shadcn.ts، zip.ts…
│   └── pages/                  # الصفحة الرئيسية، صفحات التصفح، صفحات البلوكس، صانع الصفحات، ونقاط r/*.json
├── astro.config.mjs            # إعدادات Astro Static مع دعم SITE_URL / BASE_PATH والـ Sitemap
├── wrangler.jsonc              # إعدادات الرفع على Cloudflare Workers
├── PROJECT.md                  # المرجع الرئيسي لحالة المشروع وقراراته
└── CONTRIBUTING.md             # قواعد المساهمة ومعايير جودة البلوكس
```

---

## إضافة بلوك جديد والمساهمة

1. اعمل مجلد البلوك الجديد:
   ```bash
   npm run new:block -- features/orbit-grid section
   ```
2. صمّم `block.tsx` بفكرة حركة واضحة ومميزة، واستخدم `@container` واحترم `prefers-reduced-motion`. وحافظ على إن كائن `defaults` بين `// @options-start` و `// @options-end` يطابق `block.json` بالحرف.
3. اكتب `prompt.md` بأسلوب واضح ومحدد بالأرقام والتوقيتات مع متغيرات القالب (`{{=key}}`, `{{#if key}}…{{/if}}`).
4. اختياري: اربط الألوان بـ `"token"` (`primary`, `secondary`, `tertiary`, `background`, `surface`, `text`, `radius`)، وحدد خيارات الحركة بـ `"motionRole"` (`"duration"` أو `"intensity"`)، وضيف الترجمة العربي في `i18n.ar`، أو ضيف ملف لغة جديد في `code/<stem>.<ext>`.
5. تأكد إن كل حاجة سليمة وابني المشروع:
   ```bash
   npm run validate
   npm run build
   ```

تقدر تشوف التفاصيل الكاملة في [CONTRIBUTING.md](CONTRIBUTING.md) و [PROJECT.md](PROJECT.md) و [.claude/skills/add-block/SKILL.md](.claude/skills/add-block/SKILL.md).

---

## الرفع والاستضافة (Deploy)

لأن ناتج `npm run build` عبارة عن ملفات Static بالكامل في مجلد `dist/`، الموقع يشتغل على أي استضافة:

| الاستضافة | الطريقة |
|---|---|
| **Azure Static Web Apps** | متجهّز أوتوماتيك في [`.github/workflows/azure-static-web-apps.yml`](.github/workflows/azure-static-web-apps.yml) مع [`public/staticwebapp.config.json`](public/staticwebapp.config.json). |
| **Vercel** | اربط الريبو بـ Vercel (بيتعرف على Astro تلقائيًا) وحدد متغير `SITE_URL` على دومينك. |
| **Cloudflare Pages / Workers** | اختار Astro preset (`npm run build` ومجلد `dist`)، أو شغّل `npx wrangler deploy` باستخدام [`wrangler.jsonc`](wrangler.jsonc). |
| **cPanel / Apache** | ارفع محتوى `dist/` جوه `public_html/` (ملف `.htaccess` جاهز)، أو شغّل ورك فلو [`.github/workflows/deploy-cpanel.yml`](.github/workflows/deploy-cpanel.yml). |

متغيرات البيئة الاختيارية وقت البناء: `SITE_URL` (الدومين الأساسي) و `BASE_PATH` (لو الموقع مرفوع جوه مسار فرعي مثل `/blocks-code`).

---

## التقنيات المستخدمة وخارطة الطريق

**مبني باستخدام:** [Astro 7](https://astro.build) · [React 19](https://react.dev) · [Tailwind CSS v4](https://tailwindcss.com) · [Framer Motion 14](https://motion.dev) · [Lucide React](https://lucide.dev) · [Shiki 4](https://shiki.style) · [Zod](https://zod.dev) · [TypeScript](https://www.typescriptlang.org)

**الخطط القادمة:**
- دعم توكن لون النص `text` في كل البلوكس الداكنة وإضافة ثيمات فاتحة للبراند
- بلوكس جديدة: نماذج تواصل، جداول زمنية (Timelines)، شبكات فريق العمل، كروت مقالات، وصفحات 404
- تحسينات بصرية إضافية لمكونات الفورمز الأساسية
- تغطية كاملة للترجمة العربي في القوائم الثابتة وزيادة نسخ HTML / Vue / Svelte
- ميزة AI Remix اختيارية عبر Cloudflare Worker

كل التفاصيل والخطط محدثة أول بأول في ملف [PROJECT.md](PROJECT.md).

---

## المطوّر والترخيص

تم تطوير المشروع بواسطة **محمد رياض ([@reyad-dev](https://github.com/reyad-dev))** — مطوّر ومصمم و Vibe Coder.

لو **ReyadBlocks / Blocks Code** فادك في شغلك، نجمة ⭐ على GitHub بتساعد غيرك يلاقيه!

المشروع مرخّص تحت [رخصة MIT](LICENSE) © Mohamed Reyad.

</div>
