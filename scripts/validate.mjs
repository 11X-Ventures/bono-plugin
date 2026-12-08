#!/usr/bin/env node
// Checks the plugin manifests and skills before a release or a directory submission.
// Run: node scripts/validate.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const MCP_URL = 'https://api.heybono.ai/mcp';
const errors = [];
const fail = (msg) => errors.push(msg);
const read = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));

function checkName(name, where) {
  if (!/^(?!.*(?:--|\.\.))[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/.test(name || '')) fail(`${where}: bad plugin name "${name}"`);
}

// Cursor
const cursor = read('.cursor-plugin/plugin.json');
checkName(cursor.name, '.cursor-plugin/plugin.json');
if (!fs.existsSync(path.join(root, cursor.logo || ''))) fail('.cursor-plugin/plugin.json: logo file missing');
if (read('mcp.json').mcpServers?.bono?.url !== MCP_URL) fail('mcp.json: bono url must be ' + MCP_URL);

// Claude Code
checkName(read('.claude-plugin/plugin.json').name, '.claude-plugin/plugin.json');
const claudeMcp = read('.mcp.json').mcpServers?.bono;
if (claudeMcp?.type !== 'http' || claudeMcp?.url !== MCP_URL) fail('.mcp.json: bono must be type http at ' + MCP_URL);

// ChatGPT (Agent Plugins)
const chat = read('chatgpt/plugin.json');
checkName(chat.name, 'chatgpt/plugin.json');
const allowedRoot = new Set(['$schema', 'name', 'version', 'description', 'author', 'homepage', 'repository', 'license', 'keywords', 'extensions']);
for (const key of Object.keys(chat)) if (!allowedRoot.has(key)) fail(`chatgpt/plugin.json: "${key}" is not allowed at the root`);
const chatMcp = read('chatgpt/mcp.json');
const servers = Object.values(chatMcp.mcpServers || {});
if (servers.length !== 1) fail('chatgpt/mcp.json: exactly one MCP server is allowed');
for (const s of servers) {
  if (s.type !== 'streamable-http' || s.url !== MCP_URL) fail('chatgpt/mcp.json: server must be streamable-http at ' + MCP_URL);
  if (s.headers) fail('chatgpt/mcp.json: public submissions reject server headers');
  const auth = s.extensions?.['com.openai']?.auth;
  if (auth?.type !== 'oauth' || !/^https:\/\//.test(auth.authorizationUrl || '') || !/^https:\/\//.test(auth.tokenUrl || '')) {
    fail('chatgpt/mcp.json: extensions["com.openai"].auth needs type oauth with https authorizationUrl and tokenUrl');
  }
  if (!['cimd', 'dcr', 'provided'].includes(auth?.client?.mode)) fail('chatgpt/mcp.json: auth.client.mode must be cimd, dcr or provided');
}
const openai = chat.extensions?.['com.openai'] || {};
const ui = openai.interface || {};
for (const [field, max] of [['displayName', 30], ['shortDescription', 30], ['longDescription', 4000]]) {
  if (!ui[field]) fail(`chatgpt: interface.${field} is required`);
  else if (ui[field].length > max) fail(`chatgpt: interface.${field} is ${ui[field].length} chars (max ${max})`);
}
for (const field of ['websiteURL', 'supportURL', 'privacyPolicyURL', 'termsOfServiceURL']) {
  if (!/^https:\/\//.test(ui[field] || '')) fail(`chatgpt: interface.${field} must be an https URL`);
}
const prompts = Array.isArray(ui.defaultPrompt) ? ui.defaultPrompt : [ui.defaultPrompt].filter(Boolean);
if (prompts.length > 3) fail('chatgpt: at most 3 defaultPrompt entries');
for (const p of prompts) if (p.length > 128 || p.includes('@')) fail(`chatgpt: defaultPrompt too long or has an @mention: ${p}`);
if ((ui.capabilities || []).length > 20) fail('chatgpt: at most 20 capabilities');
for (const icon of [ui.logo, ui.composerIcon]) {
  if (!icon || !fs.existsSync(path.join(root, icon))) fail(`chatgpt: icon missing: ${icon}`);
}
const cases = openai.review?.test_cases || {};
if ((cases.positive || []).length !== 5) fail('chatgpt: exactly 5 positive test cases are required');
if ((cases.negative || []).length !== 3) fail('chatgpt: exactly 3 negative test cases are required');
for (const c of cases.positive || []) {
  if (!c.tools_triggered || !c.expected_behavior) fail(`chatgpt: positive case "${c.description}" needs tools_triggered and expected_behavior`);
}

// MCP Registry
const registry = read('server.json');
if (registry.name !== 'io.github.11X-Ventures/bono') fail('server.json: name must be io.github.11X-Ventures/bono');
if ((registry.description || '').length > 100) fail('server.json: description is over 100 characters');
if (registry.version !== cursor.version) fail('server.json: version must match .cursor-plugin/plugin.json');
const remotes = registry.remotes || [];
if (remotes.length !== 1 || remotes[0].type !== 'streamable-http' || remotes[0].url !== MCP_URL) {
  fail('server.json: one streamable-http remote at ' + MCP_URL);
}

// Skills: front matter, and no rival assistant names or pricing words in what ChatGPT ships.
const RIVALS = /\b(ChatGPT|OpenAI|Claude|Anthropic|Gemini|Copilot|Perplexity|Grok|Muse|Cursor)\b/;
const skillDirs = fs.readdirSync(path.join(root, 'skills')).map((d) => path.join('skills', d));
const onboarding = (openai.onboardingSkill || '').replace(/^\.\//, '');
if (onboarding && !fs.existsSync(path.join(root, onboarding))) fail(`chatgpt: onboardingSkill not found: ${onboarding}`);
for (const dir of skillDirs) {
  const file = path.join(root, dir, 'SKILL.md');
  if (!fs.existsSync(file)) {
    fail(`${dir}: SKILL.md missing`);
    continue;
  }
  const text = fs.readFileSync(file, 'utf8');
  const fm = text.match(/^---\n([\s\S]*?)\n---/);
  const name = fm?.[1].match(/^name:\s*(.+)$/m)?.[1].trim();
  const description = fm?.[1].match(/^description:\s*(.+)$/m)?.[1].trim();
  if (!name || name !== path.basename(dir)) fail(`${dir}: front matter name must equal the folder name`);
  if (!description) fail(`${dir}: front matter description is required`);
  if (RIVALS.test(text)) fail(`${dir}: names another AI product (${text.match(RIVALS)[0]})`);
}
const listingText = JSON.stringify(ui);
if (RIVALS.test(listingText)) fail(`chatgpt listing names another AI product (${listingText.match(RIVALS)[0]})`);
if (/\bfree\b/i.test(listingText)) fail('chatgpt listing uses the word "free"');

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'));
  process.exit(1);
}
console.log('✓ Cursor, Claude Code, ChatGPT and MCP Registry packages look valid');
