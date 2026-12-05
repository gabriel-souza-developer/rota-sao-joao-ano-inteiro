/* Utilitários locais de navegador para pré-renderização no repositório da landing. */
import { existsSync } from "node:fs";
import { chromium } from "playwright-core";

export async function carregarPlaywright() { return chromium; }

export async function abrirNavegador(browser) {
  if (process.env.CHROME_PATH) return browser.launch({ executablePath: process.env.CHROME_PATH, headless: true });
  try { return await browser.launch({ headless: true }); } catch { /* tenta Chrome do sistema */ }
  const candidatos = [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    process.env.LOCALAPPDATA && process.env.LOCALAPPDATA + "/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser"
  ].filter(Boolean);
  const chrome = candidatos.find(existsSync);
  if (!chrome) throw new Error("Nenhum navegador encontrado. Instale o Chrome ou defina CHROME_PATH.");
  return browser.launch({ executablePath: chrome, headless: true });
}
