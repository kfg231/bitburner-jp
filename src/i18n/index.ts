/**
 * Display-only localization. English strings are the keys; anything missing from the dictionary stays English.
 * Never translate values used by game logic, saves or the Netscript API.
 *
 * tools/i18n/babel-plugin.js rewrites JSX to use the global `__i18n`, so this module must be imported first.
 */
import React, { useEffect, useState } from "react";
import ja from "./ja.json";

export type Language = "en" | "ja";

const STORAGE_KEY = "bitburner-language";
const dictionary = ja as Record<string, string>;
const listeners = new Set<() => void>();

function loadLanguage(): Language {
  try {
    const saved = globalThis.localStorage?.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "ja") return saved;
    return globalThis.navigator?.language?.startsWith("ja") ? "ja" : "en";
  } catch {
    return "en";
  }
}

let language: Language = loadLanguage();
applyDocumentLang();

function applyDocumentLang(): void {
  if (globalThis.document) globalThis.document.documentElement.lang = language;
}

export function getLanguage(): Language {
  return language;
}

export function setLanguage(next: Language): void {
  language = next;
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, next);
  } catch {
    // Storage can be unavailable; the choice then lasts for this session only.
  }
  applyDocumentLang();
  listeners.forEach((listener) => listener());
}

/** Re-renders the calling component when the language changes. */
export function useLanguage(): Language {
  const [, setTick] = useState(0);
  useEffect(() => {
    const listener = () => setTick((n) => n + 1);
    listeners.add(listener);
    return () => void listeners.delete(listener);
  }, []);
  return language;
}

const OUTER_SPACE = /^([ \t\r\n]*)([\s\S]*?)([ \t\r\n]*)$/;
const PLACEHOLDER = /\{(\d+)\}/;

function lookup(core: string): string | undefined {
  return Object.prototype.hasOwnProperty.call(dictionary, core) ? dictionary[core] : undefined;
}

/** Translates a key with {n} placeholders, keeping the surrounding whitespace. */
function translateKey(key: string): string {
  if (language === "en") return key;
  const [, head, core, tail] = OUTER_SPACE.exec(key) as RegExpExecArray;
  const found = lookup(core);
  return found === undefined ? key : head + found + tail;
}

interface Template {
  regex: RegExp;
  order: number[];
  translation: string;
  weight: number;
}
let templates: Template[] | null = null;
const cache = new Map<string, string>();

/** Dictionary entries with placeholders, used to match strings that were already interpolated. */
function getTemplates(): Template[] {
  if (templates) return templates;
  templates = [];
  for (const [key, translation] of Object.entries(dictionary)) {
    const pieces = key.split(/\{(\d+)\}/);
    if (pieces.length < 3) continue;
    const literals = pieces.filter((_, i) => i % 2 === 0);
    const weight = literals.join("").replace(/\s/g, "").length;
    if (weight < 8) continue; // Too generic, would match unrelated text.
    const escaped = literals.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    templates.push({
      regex: new RegExp("^" + escaped.join("([\\s\\S]*?)") + "$"),
      order: pieces.filter((_, i) => i % 2 === 1).map(Number),
      translation,
      weight,
    });
  }
  templates.sort((a, b) => b.weight - a.weight);
  return templates;
}

function translateText(text: string): string {
  const [, head, core, tail] = OUTER_SPACE.exec(text) as RegExpExecArray;
  const exact = lookup(core);
  if (exact !== undefined) return head + exact + tail;
  const cached = cache.get(text);
  if (cached !== undefined) return cached;
  let result = text;
  for (const template of getTemplates()) {
    const match = template.regex.exec(core);
    if (!match) continue;
    const values: string[] = [];
    template.order.forEach((index, i) => (values[index] = match[i + 1]));
    result = head + template.translation.replace(/\{(\d+)\}/g, (_, i) => values[Number(i)] ?? "") + tail;
    break;
  }
  if (cache.size > 2000) cache.clear();
  cache.set(text, result);
  return result;
}

/** Translates a finished string. Non-strings are returned unchanged. */
export function t<V>(value: V): V {
  if (language === "en" || typeof value !== "string") return value;
  return translateText(value) as V & string;
}

/** Translates a template and fills in its placeholders, producing a string. */
export function f(key: string, values: unknown[]): string {
  return translateKey(key).replace(/\{(\d+)\}/g, (_, i) => String(values[Number(i)]));
}

export function T({ k, v }: { k: string; v?: React.ReactNode[] }): React.ReactElement {
  useLanguage();
  const pieces = translateKey(k).split(PLACEHOLDER);
  const children = pieces.map((piece, i) => (i % 2 === 0 ? piece : v?.[Number(piece)]));
  // Spread instead of passing an array, so React does not ask for keys.
  return React.createElement(React.Fragment, null, ...children);
}

const api = { t, f, T };
declare global {
  // eslint-disable-next-line no-var
  var __i18n: typeof api;
}
globalThis.__i18n = api;
