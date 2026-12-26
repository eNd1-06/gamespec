import type { MetadataRoute } from "next";
import { mice } from "@/data/mice";
import { monitors } from "@/data/monitors";
import { keyboards } from "@/data/keyboards";
import { headsets } from "@/data/headsets";
import { mousepads } from "@/data/mousepads";
import { gpus } from "@/data/gpus";
import { controllers } from "@/data/controllers";
import { earphones } from "@/data/earphones";
import { chairs } from "@/data/chairs";
import {
  MICE_VS_PAIRS as VS_PAIRS,
  MONITOR_VS_PAIRS,
  KEYBOARD_VS_PAIRS,
  HEADSET_VS_PAIRS,
  MOUSEPAD_VS_PAIRS,
  GPU_VS_PAIRS,
  CONTROLLER_VS_PAIRS,
  EARPHONE_VS_PAIRS,
  CHAIR_VS_PAIRS,
} from "@/data/vs-pairs";

const BASE_URL = "https://gamespec.vercel.app";
// lastModified は付けない: ページごとの正確な更新日を持たないため、
// 生成時刻を全URLに入れると不正確な lastmod になり Google に無視されうる。

export default function sitemap(): MetadataRoute.Sitemap {
  const mousePages = mice.map((m) => ({
    url: `${BASE_URL}/mice/${m.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const monitorPages = monitors.map((m) => ({
    url: `${BASE_URL}/monitors/${m.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const keyboardPages = keyboards.map((k) => ({
    url: `${BASE_URL}/keyboards/${k.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const headsetPages = headsets.map((h) => ({
    url: `${BASE_URL}/headsets/${h.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const mousepadPages = mousepads.map((p) => ({
    url: `${BASE_URL}/mousepads/${p.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const gpuPages = gpus.map((g) => ({
    url: `${BASE_URL}/gpus/${g.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const controllerPages = controllers.map((c) => ({
    url: `${BASE_URL}/controllers/${c.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const earphonePages = earphones.map((e) => ({
    url: `${BASE_URL}/earphones/${e.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const chairPages = chairs.map((c) => ({
    url: `${BASE_URL}/chairs/${c.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const miceVsPages = VS_PAIRS.map(([a, b]) => ({
    url: `${BASE_URL}/mice/vs/${a}-vs-${b}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const monitorVsPages = MONITOR_VS_PAIRS.filter(([a, b]) =>
    monitors.find((m) => m.slug === a) && monitors.find((m) => m.slug === b)
  ).map(([a, b]) => ({
    url: `${BASE_URL}/monitors/vs/${a}-vs-${b}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const keyboardVsPages = KEYBOARD_VS_PAIRS.filter(([a, b]) =>
    keyboards.find((k) => k.slug === a) && keyboards.find((k) => k.slug === b)
  ).map(([a, b]) => ({
    url: `${BASE_URL}/keyboards/vs/${a}-vs-${b}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const headsetVsPages = HEADSET_VS_PAIRS.filter(([a, b]) =>
    headsets.find((h) => h.slug === a) && headsets.find((h) => h.slug === b)
  ).map(([a, b]) => ({
    url: `${BASE_URL}/headsets/vs/${a}-vs-${b}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const mousepadVsPages = MOUSEPAD_VS_PAIRS.filter(([a, b]) =>
    mousepads.find((m) => m.slug === a) && mousepads.find((m) => m.slug === b)
  ).map(([a, b]) => ({
    url: `${BASE_URL}/mousepads/vs/${a}-vs-${b}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const gpuVsPages = GPU_VS_PAIRS.filter(([a, b]) =>
    gpus.find((g) => g.slug === a) && gpus.find((g) => g.slug === b)
  ).map(([a, b]) => ({
    url: `${BASE_URL}/gpus/vs/${a}-vs-${b}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const controllerVsPages = CONTROLLER_VS_PAIRS.filter(([a, b]) =>
    controllers.find((c) => c.slug === a) && controllers.find((c) => c.slug === b)
  ).map(([a, b]) => ({
    url: `${BASE_URL}/controllers/vs/${a}-vs-${b}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const earphoneVsPages = EARPHONE_VS_PAIRS.filter(([a, b]) =>
    earphones.find((e) => e.slug === a) && earphones.find((e) => e.slug === b)
  ).map(([a, b]) => ({
    url: `${BASE_URL}/earphones/vs/${a}-vs-${b}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const chairVsPages = CHAIR_VS_PAIRS.filter(([a, b]) =>
    chairs.find((c) => c.slug === a) && chairs.find((c) => c.slug === b)
  ).map(([a, b]) => ({
    url: `${BASE_URL}/chairs/vs/${a}-vs-${b}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    { url: BASE_URL, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/mice`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/mice/ranking`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/mice/compare`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/mice/vs`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/mice/guide`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/mice/apex`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/mice/lightweight`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/mice/wireless`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/mice/cospa`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/monitors`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/monitors/ranking`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/monitors/compare`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/monitors/vs`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/monitors/fps`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/monitors/guide`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/monitors/1440p`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/monitors/oled`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/monitors/budget`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/keyboards`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/keyboards/ranking`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/keyboards/compare`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/keyboards/vs`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/keyboards/tkl`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/keyboards/wireless`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/keyboards/60percent`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/keyboards/guide`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/headsets`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/headsets/ranking`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/headsets/compare`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/headsets/vs`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/headsets/fps`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/headsets/wireless`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/headsets/guide`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/mousepads`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/mousepads/ranking`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/mousepads/compare`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/mousepads/vs`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/mousepads/fps`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/mousepads/guide`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/gpus`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/gpus/ranking`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/gpus/compare`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/gpus/vs`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/gpus/midrange`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/gpus/nvidia`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/gpus/amd`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/controllers`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/controllers/ranking`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/controllers/compare`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/controllers/vs`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/controllers/fps`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/earphones`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/earphones/ranking`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/earphones/compare`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/earphones/vs`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/earphones/gaming`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/chairs`, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/chairs/ranking`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/chairs/compare`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/chairs/vs`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/chairs/ergonomic`, changeFrequency: "weekly", priority: 0.85 },
    ...miceVsPages,
    ...monitorVsPages,
    ...keyboardVsPages,
    ...headsetVsPages,
    ...mousepadVsPages,
    ...gpuVsPages,
    ...controllerVsPages,
    ...earphoneVsPages,
    ...chairVsPages,
    ...mousePages,
    ...monitorPages,
    ...keyboardPages,
    ...headsetPages,
    ...mousepadPages,
    ...gpuPages,
    ...controllerPages,
    ...earphonePages,
    ...chairPages,
  ];
}
