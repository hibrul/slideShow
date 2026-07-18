# বাংলাদেশের সাত রঙ — Cinematic Slideshow

একটা fullscreen, fully-animated slideshow — বাংলাদেশের সাতটা বিখ্যাত জায়গা নিয়ে। Ken Burns zoom, parallax scene layers, staggered text animation, floating particles, autoplay progress bar, keyboard + swipe navigation — সব একদম শুরু থেকে বানানো, কোনো bulky animation library ছাড়াই (pure CSS + React state)।

## চালানোর নিয়ম

```bash
npm install
npm run dev
```

`http://localhost:5173` খুলুন।

```bash
npm run build && npm run preview   # production build
```

## নিয়ন্ত্রণ (Controls)

- **←/→ বাটন**: আগের/পরের স্লাইড
- **Space**: autoplay চালু/বন্ধ
- **সোয়াইপ**: মোবাইলে বাঁয়ে/ডানে সোয়াইপ করে স্লাইড পাল্টান
- **ডান পাশের ডট**: সরাসরি যেকোনো স্লাইডে যান
- **উপরের প্রোগ্রেস বার**: কোন স্লাইড কতক্ষণ ধরে চলছে, তার নির্দেশক

## প্রজেক্ট স্ট্রাকচার

```
src/
  main.jsx, App.jsx
  data/slides.js              # ৭টা স্লাইডের সব কনটেন্ট ও রঙ এখানে
  hooks/useSlideshow.js         # নেভিগেশন, autoplay timer, keyboard, swipe — সব লজিক এখানে
  components/
    Slideshow.jsx               # মূল কন্টেইনার, সব জোড়া দেয়
    SlideBackground.jsx          # gradient + Ken Burns zoom + scene illustration
    SlideContent.jsx              # শিরোনাম/বর্ণনা/স্ট্যাট, staggered animation সহ
    Particles.jsx                  # ভাসমান কণা, প্রতি স্লাইডে থিম অনুযায়ী রঙ
    ProgressBar.jsx                 # উপরের সেগমেন্টেড autoplay বার
    Dots.jsx                         # ডান পাশের নেভিগেশন ডট
    Controls.jsx                      # প্রিভিয়াস/নেক্সট/প্লে-পজ বাটন
    Counter.jsx                        # ০১ / ০৭ কাউন্টার
    icons/SlideIcon.jsx                 # প্রতিটা স্লাইডের জন্য কাস্টম SVG illustration
  styles/
    variables.css, base.css, slideshow.css, animations.css, responsive.css
```

নতুন জায়গা যোগ করতে চাইলে শুধু `src/data/slides.js`-এ একটা নতুন অবজেক্ট আর `icons/SlideIcon.jsx`-এ একটা case যোগ করলেই হবে।
