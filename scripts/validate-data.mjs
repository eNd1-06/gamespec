// GameSpec データ検証。使い方: node scripts/validate-data.mjs
// エラー（構造・整合性の問題）があると終了コード1。警告（既知の問題・要確認）は表示のみ。
import { readFileSync } from "node:fs";
import { mice } from "../data/mice.ts";
import { monitors } from "../data/monitors.ts";
import { keyboards } from "../data/keyboards.ts";
import { headsets } from "../data/headsets.ts";
import { mousepads } from "../data/mousepads.ts";
import { gpus } from "../data/gpus.ts";
import { controllers } from "../data/controllers.ts";
import { earphones } from "../data/earphones.ts";
import { chairs } from "../data/chairs.ts";
import * as vsPairs from "../data/vs-pairs.ts";

const categories = { mice, monitors, keyboards, headsets, mousepads, gpus, controllers, earphones, chairs };
const pairSets = {
  mice: vsPairs.MICE_VS_PAIRS, monitors: vsPairs.MONITOR_VS_PAIRS,
  keyboards: vsPairs.KEYBOARD_VS_PAIRS, headsets: vsPairs.HEADSET_VS_PAIRS,
  mousepads: vsPairs.MOUSEPAD_VS_PAIRS, gpus: vsPairs.GPU_VS_PAIRS,
  controllers: vsPairs.CONTROLLER_VS_PAIRS, earphones: vsPairs.EARPHONE_VS_PAIRS,
  chairs: vsPairs.CHAIR_VS_PAIRS,
};

const errors = [];
const warnings = [];
const thisYear = new Date().getFullYear();
let total = 0;
let searchLinks = 0;

for (const [cat, items] of Object.entries(categories)) {
  total += items.length;
  const slugs = new Map();
  const names = new Map();
  for (const item of items) {
    const id = `${cat}/${item.slug ?? "(slugなし)"}`;
    // 必須項目と値の妥当性
    for (const field of ["slug", "name", "brand", "price", "amazonUrl", "releaseYear"]) {
      if (item[field] === undefined || item[field] === null || item[field] === "") {
        errors.push(`${id}: 必須項目 ${field} が空`);
      }
    }
    if (!(item.price > 0)) errors.push(`${id}: price が不正 (${item.price})`);
    if (!(item.releaseYear >= 2000 && item.releaseYear <= thisYear + 1)) {
      errors.push(`${id}: releaseYear が不正 (${item.releaseYear})`);
    }
    if (item.amazonUrl && !/^https:\/\/(www\.)?amazon\.co\.jp\//.test(item.amazonUrl)) {
      errors.push(`${id}: amazonUrl が amazon.co.jp でない (${item.amazonUrl})`);
    }
    if (item.amazonUrl?.includes("/s?k=")) searchLinks += 1;
    if (Array.isArray(item.recommendFor) && item.recommendFor.length === 0) {
      warnings.push(`${id}: recommendFor が空`);
    }
    if ("weight" in item && !(item.weight > 0)) errors.push(`${id}: weight が不正 (${item.weight})`);
    // ブランド名の重複表示（例: brand=Alienware, name="Alienware AW..."）
    if (item.brand && item.name?.startsWith(item.brand + " ")) {
      warnings.push(`${id}: name が brand で始まっており表示が重複する可能性 (${item.brand} / ${item.name})`);
    }
    if (item.isNew && item.releaseYear < thisYear - 1) {
      warnings.push(`${id}: isNew だが releaseYear=${item.releaseYear} と古い`);
    }
    slugs.set(item.slug, (slugs.get(item.slug) ?? 0) + 1);
    if (!names.has(item.name)) names.set(item.name, new Set());
    names.get(item.name).add(item.slug);
  }
  for (const [slug, count] of slugs) {
    if (count > 1) warnings.push(`${cat}: slug重複 ${slug} ×${count}（既知・統合はPR止まり）`);
  }
  for (const [name, slugSet] of names) {
    if (slugSet.size > 1) warnings.push(`${cat}: 名前重複（slug違い） ${name} [${[...slugSet].join(", ")}]`);
  }
  // vsペアの参照先が実在するか
  const slugSet = new Set(items.map((i) => i.slug));
  for (const pair of pairSets[cat] ?? []) {
    for (const slug of pair) {
      if (!slugSet.has(slug)) errors.push(`${cat}: vsペアの参照先が存在しない (${slug})`);
    }
    if (pair[0] === pair[1]) errors.push(`${cat}: vsペアが同一製品同士 (${pair[0]})`);
  }
}

// meta description の製品数と実数の照合
const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");
const m = layout.match(/(\d+)カテゴリ(\d+)製品/);
if (!m) {
  warnings.push("app/layout.tsx: meta description に「NカテゴリM製品」の表記が見つからない");
} else {
  const [, catCount, productCount] = m.map(Number);
  if (catCount !== Object.keys(categories).length) {
    errors.push(`meta description: カテゴリ数 ${catCount} ≠ 実数 ${Object.keys(categories).length}`);
  }
  if (productCount !== total) {
    errors.push(`meta description: 製品数 ${productCount} ≠ 実数 ${total}`);
  }
}

if (searchLinks > 0) {
  warnings.push(`Amazonリンクが検索結果ページのもの: ${searchLinks}件（個別ページ特定が望ましい）`);
}
warnings.push("earphones: weight定義（片耳/両耳/ケーブル込み）と感度単位（dB/Vrms・dB/mW）の混在は未解決。定義が決まるまで比較根拠にしない");

console.log(`全${Object.keys(categories).length}カテゴリ・${total}製品を検証`);
for (const w of warnings) console.log(`WARN  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
console.log(`結果: エラー${errors.length}件 / 警告${warnings.length}件`);
process.exit(errors.length > 0 ? 1 : 0);
