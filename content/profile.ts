import type { Localized, SocialLink } from "./types";

export const siteUrl = "https://mehdi-dehghani.ir";

export const fullName: Localized<string> = {
  en: "Mehdi Dehghani Firoozabadi",
  fa: "مهدی دهقانی فیروزآبادی",
};

export const shortName: Localized<string> = {
  en: "Mehdi Dehghani Firoozabadi",
  fa: "مهدی دهقانی",
};

export const role: Localized<string> = {
  en: "AI Researcher & Developer",
  fa: "پژوهشگر و توسعه‌دهنده هوش مصنوعی",
};

export const tagline: Localized<string> = {
  en: "Neural network complexity, generative models, and time-series forecasting",
  fa: "پیچیدگی شبکه‌های عصبی، مدل‌های مولد و پیش‌بینی سری‌های زمانی",
};

export const intro: Localized<string> = {
  en: "I am an AI researcher and software developer interested in understanding the structure and complexity of neural networks. My current research studies intrinsic dimension and learned representations across weight, function, and behavioral spaces, using empirical analysis of model populations. I also work on diffusion-based generative models, compact architectures, and multivariate time-series forecasting with deep learning. I teach Python, machine learning, and deep learning.",
  fa: "پژوهشگر هوش مصنوعی و توسعه‌دهنده نرم‌افزار هستم و به مطالعه ساختار و پیچیدگی شبکه‌های عصبی می‌پردازم. پژوهش فعلی من بر بررسی بعد ذاتی و بازنمایی‌های آموخته‌شده در فضاهای وزن، تابع و رفتار شبکه‌ها متمرکز است و در آن از تحلیل تجربی جمعیت مدل‌ها استفاده می‌کنم. در کنار این مسیر، روی مدل‌های مولد مبتنی بر انتشار، معماری‌های فشرده و پیش‌بینی سری‌های زمانی چندمتغیره با یادگیری عمیق نیز کار می‌کنم. همچنین پایتون، یادگیری ماشین و یادگیری عمیق تدریس می‌کنم.",
};

export const aboutLead: Localized<string> = {
  en: "I am an AI researcher and software developer focused on understanding how neural networks represent information and what determines their effective complexity. My current work explores intrinsic dimension across weight, function, and behavioral spaces, comparing model populations and the geometry of their outputs. I also work on diffusion-based generative models and compact architectures, and have developed practical experience in multivariate time-series forecasting with deep learning.",
  fa: "پژوهشگر هوش مصنوعی و توسعه‌دهنده نرم‌افزار هستم. تمرکز اصلی من در پژوهش، فهم این است که شبکه‌های عصبی چگونه اطلاعات را بازنمایی می‌کنند و چه عواملی پیچیدگی مؤثر آن‌ها را تعیین می‌کند. در کار فعلی‌ام، بعد ذاتی را در فضاهای وزن، تابع و رفتار شبکه‌ها بررسی می‌کنم و با تحلیل جمعیت مدل‌ها، ساختار و هندسه خروجی آن‌ها را مقایسه می‌کنم. در کنار آن، به مدل‌های مولد مبتنی بر انتشار و معماری‌های فشرده علاقه‌مندم و در زمینه پیش‌بینی سری‌های زمانی چندمتغیره با یادگیری عمیق نیز تجربه عملی و علاقه پژوهشی دارم.",
};

export const academicNote: Localized<string> = {
  en: "My academic work and independent studies have covered generative models, diffusion and score-based methods, representation learning, dimensionality reduction, optimization, and computer vision.",
  fa: "مطالعات دانشگاهی و پژوهشی من حوزه‌هایی مانند مدل‌های مولد، روش‌های انتشار و مبتنی بر امتیاز، یادگیری بازنمایی، کاهش بُعد، بهینه‌سازی و بینایی ماشین را دربر می‌گیرد.",
};

export const location: Localized<string> = {
  en: "Tehran, Iran",
  fa: "تهران، ایران",
};

export const email = "mehdi274787@gmail.com";
export const phoneDisplay = "+98 912 476 4062";
export const phoneHref = "tel:+989124764062";
export const resumePath = "/resume.pdf";
export const portraitPath = "/images/portrait.jpg";
export const githubUser = "https://github.com/mehdeh";

export const socials: SocialLink[] = [
  {
    id: "github",
    href: "https://github.com/mehdeh",
    label: { en: "GitHub", fa: "گیت‌هاب" },
  },
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/mehdeh/",
    label: { en: "LinkedIn", fa: "لینکدین" },
  },
  {
    id: "x",
    href: "https://x.com/m_dehghani_",
    label: { en: "X", fa: "ایکس" },
  },
  {
    id: "youtube",
    href: "https://www.youtube.com/@mehdidehghani7706",
    label: { en: "YouTube", fa: "یوتیوب" },
  },
  {
    id: "instagram",
    href: "https://www.instagram.com/dehghani_meh/",
    label: { en: "Instagram", fa: "اینستاگرام" },
  },
];
