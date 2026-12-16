import { useState, useRef, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './style.module.css';

const MOODS = ['classic', 'happy', 'start', 'love'];
const MOOD_ALIASES = {
  classic: 0,
  happy: 1,
  feliz: 1,
  start: 2,
  code: 2,
  love: 3,
  amor: 3,
};

const COMMAND_LIST = [
  'help',
  'ls',
  'cd',
  'pwd',
  'mkdir',
  'touch',
  'cat',
  'echo',
  'rm',
  'clear',
  'whoami',
  'uname',
  'date',
  'history',
  'neofetch',
  'fastfetch',
  'status',
  'mood',
  'water',
  'regar',
  'start',
];

function createInitialFs() {
  return {
    type: 'dir',
    children: {
      home: {
        type: 'dir',
        children: {
          higor: {
            type: 'dir',
            children: {
              'README.md': {
                type: 'file',
                content: [
                  '# HM-OS Terminal v3.0',
                  'Comandos Linux: ls, cd, pwd, mkdir, touch, cat, echo, rm, clear',
                  'Comandos CRT-Bot: status, mood [classic|happy|start|love], regar / water, start',
                  'Dica: use Tab para autocompletar e setas Cima/Baixo para histórico.',
                ].join('\n'),
              },
              'sobre.txt': {
                type: 'file',
                content:
                  'Higor Milani — Graduado em Ciências da Computação pela Universidade Atitus.\nQA & Test Automation Engineer | Full Stack Developer | Big Data & IA.',
              },
              'stack.txt': {
                type: 'file',
                content:
                  'Java • TypeScript • React • Python • PostgreSQL • Databricks • Playwright • Docker',
              },
              projetos: {
                type: 'dir',
                children: {
                  'solar-bot.log': {
                    type: 'file',
                    content:
                      '[OK] Núcleo solar inicializado\n[OK] Fotosíntese do musgo ativa\n[OK] Terminal interativo acoplado',
                  },
                },
              },
            },
          },
        },
      },
      etc: {
        type: 'dir',
        children: {
          hostname: {
            type: 'file',
            content: 'hm-os',
          },
        },
      },
    },
  };
}

function resolvePath(cwd, target) {
  if (!target || target === '~') return '/home/higor';
  let raw = target;
  if (raw.startsWith('~/')) {
    raw = `/home/higor/${raw.slice(2)}`;
  } else if (!raw.startsWith('/')) {
    raw = `${cwd === '/' ? '' : cwd}/${raw}`;
  }
  const parts = raw.split('/').filter(Boolean);
  const stack = [];
  for (const part of parts) {
    if (part === '.') continue;
    if (part === '..') {
      stack.pop();
    } else {
      stack.push(part);
    }
  }
  return `/${stack.join('/')}`;
}

function getNode(fs, absPath) {
  if (absPath === '/') return fs;
  const parts = absPath.split('/').filter(Boolean);
  let cur = fs;
  for (const part of parts) {
    if (!cur || cur.type !== 'dir' || !cur.children[part]) {
      return null;
    }
    cur = cur.children[part];
  }
  return cur;
}

function cloneFs(node) {
  if (node.type === 'file') {
    return { type: 'file', content: node.content };
  }
  const children = {};
  for (const [k, v] of Object.entries(node.children)) {
    children[k] = cloneFs(v);
  }
  return { type: 'dir', children };
}

function getParentAndName(fs, absPath) {
  if (absPath === '/') return { parent: null, name: '' };
  const parts = absPath.split('/').filter(Boolean);
  const name = parts.pop();
  const parentPath = `/${parts.join('/')}`;
  const parent = getNode(fs, parentPath);
  return { parent, name, parentPath };
}

function formatPromptPath(cwd) {
  if (cwd === '/home/higor') return '~';
  if (cwd.startsWith('/home/higor/')) return `~/${cwd.slice('/home/higor/'.length)}`;
  return cwd;
}

function tokenizeArgs(str) {
  const tokens = [];
  let current = '';
  let quote = null;
  for (let i = 0; i < str.length; i += 1) {
    const ch = str[i];
    if (quote) {
      if (ch === quote) {
        quote = null;
      } else {
        current += ch;
      }
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (/\s/.test(ch)) {
      if (current.length > 0) {
        tokens.push(current);
        current = '';
      }
    } else {
      current += ch;
    }
  }
  if (current.length > 0) tokens.push(current);
  return tokens;
}

function stripSurroundingQuotes(text) {
  const t = text.trim();
  if (
    (t.startsWith('"') && t.endsWith('"') && t.length >= 2) ||
    (t.startsWith("'") && t.endsWith("'") && t.length >= 2)
  ) {
    return t.slice(1, -1);
  }
  return t;
}

const INJECTION_PATTERNS = [
  // HTML / XSS tags & handlers
  /<\s*\/?\s*(script|iframe|img|svg|object|embed|style|link|body|html|head|form|input|button|div|span|a|video|audio|details|marquee|math|meta|base|textarea)\b[^>]*>/i,
  /<\s*\/?\s*[a-z][a-z0-9-]*(\s+[^<>]*)?>/i,
  /\b(javascript|vbscript|data)\s*:/i,
  /\bon(error|load|click|mouseover|focus|blur|submit|input|change|keydown|keyup)\s*=/i,
  /\b(alert|prompt|confirm)\s*\(/i,
  /\b(document\.cookie|document\.write|window\.location|eval\s*\()/i,
  // SQL injection patterns
  /(['"`]\s*(or|and)\s+['"`]?\w+['"`]?\s*=\s*['"`]?\w+)|(\bor\s+1\s*=\s*1\b)|(\band\s+1\s*=\s*1\b)/i,
  /(['"`]\s*(or|and)\s+true\b)/i,
  /(['"`]\s*;\s*--)|(['"`]\s*--(\s|$))/i,
  /\bunion\s+(all\s+)?select\b/i,
  /\bselect\b[\s\S]+\bfrom\b/i,
  /\bdrop\s+(table|database|schema|view)\b/i,
  /\bdelete\s+from\b/i,
  /\binsert\s+into\b/i,
  /\bupdate\s+[a-z0-9_`"[\]]+\s+set\b/i,
  /\b(alter|truncate)\s+table\b/i,
  /\binformation_schema\b/i,
  /\b(sleep\s*\(\s*\d+\s*\)|waitfor\s+delay)\b/i,
];

function detectInjection(input) {
  return INJECTION_PATTERNS.some((pattern) => pattern.test(input));
}

const FETCH_PALETTE = [
  '#2b2d2f',
  '#d95729',
  '#fbbf24',
  '#86efac',
  '#5eead4',
  '#6c8376',
  '#e4cfa9',
  '#f7f3eb',
];

function getRobotAscii() {
  return [
    '   \\     /',
    '    \\___/',
    '.-----------.',
    '|.---------.|',
    '|| /\\   /\\ ||',
    '||o  \\_/  o||',
    "|'---------'|",
    "'-----------'",
  ].join('\n');
}

function getGpuInfo(isEn) {
  const fallback = isEn
    ? 'SolarGFX RTX-Moss 8GB (fallback)'
    : 'SolarGFX RTX-Moss 8GB (simulado)';
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return fallback;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    let raw = '';
    if (ext) {
      raw = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '';
    } else {
      raw = gl.getParameter(gl.RENDERER) || '';
    }
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    if (!raw) return fallback;
    const angleMatch = raw.match(/ANGLE\s*\([^,]+,\s*([^,()]+(?:\([^)]*\))?[^,]*)/i);
    if (angleMatch && angleMatch[1]) {
      return angleMatch[1].replace(/\s*Direct3D.*$/i, '').trim();
    }
    return raw.trim();
  } catch {
    return fallback;
  }
}

function getOsInfo() {
  try {
    const uaDataPlat = navigator.userAgentData?.platform || '';
    const ua = navigator.userAgent || '';
    const plat = navigator.platform || '';
    const source = `${uaDataPlat} ${plat} ${ua}`;
    if (/Win/i.test(source)) return 'Windows';
    if (/Android/i.test(source)) return 'Android';
    if (/iPhone|iPad|iPod/i.test(source)) return 'iOS';
    if (/Mac/i.test(source)) return 'macOS';
    if (/Linux/i.test(source)) return 'Linux';
  } catch {
    // ignore
  }
  return 'HM-OS 3.0.4 x86_64';
}

function getBrowserInfo() {
  try {
    const ua = navigator.userAgent || '';
    if (/Edg\//i.test(ua)) return 'Microsoft Edge';
    if (/OPR\//i.test(ua) || /Opera/i.test(ua)) return 'Opera';
    if (/Firefox\//i.test(ua)) return 'Mozilla Firefox';
    if (/Chrome\//i.test(ua)) return 'Google Chrome';
    if (/Safari\//i.test(ua)) return 'Apple Safari';
  } catch {
    // ignore
  }
  return 'CRT-Bot Station Mk.III';
}

function getCpuInfo(isEn) {
  try {
    const cores = navigator.hardwareConcurrency;
    if (typeof cores === 'number' && cores > 0) {
      return `${cores} ${isEn ? 'cores' : 'núcleos'}`;
    }
  } catch {
    // ignore
  }
  return isEn ? '8 cores (SolarCore v3)' : '8 núcleos (SolarCore v3)';
}

function getMemoryInfo(isEn) {
  try {
    const mem = navigator.deviceMemory;
    if (typeof mem === 'number' && mem > 0) {
      if (mem >= 8) {
        return isEn ? '8 GB+ (browser cap)' : '8 GB+ (limite do navegador)';
      }
      return `~${mem} GB`;
    }
  } catch {
    // ignore
  }
  return isEn ? '16 GB DDR5 (fallback)' : '16 GB DDR5 (simulado)';
}

function getNetworkInfo(isEn) {
  const fallback = isEn
    ? 'Wi-Fi 6 // 5GHz (fallback)'
    : 'Wi-Fi 6 // 5GHz (simulado)';
  try {
    if (navigator.onLine === false) return 'Offline';
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!conn) return fallback;
    const typeLabel =
      conn.type === 'wifi'
        ? 'Wi-Fi'
        : conn.type === 'ethernet'
          ? 'Ethernet'
          : conn.type === 'cellular'
            ? 'Cellular'
            : 'Online';
    const parts = [];
    if (conn.effectiveType) parts.push(conn.effectiveType);
    if (typeof conn.downlink === 'number' && conn.downlink > 0) {
      parts.push(`${conn.downlink} Mbps`);
    }
    return parts.length > 0 ? `${typeLabel} (${parts.join(' • ')})` : typeLabel;
  } catch {
    return fallback;
  }
}

function getUptime() {
  try {
    const totalSec = Math.max(1, Math.floor(performance.now() / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    if (h > 0) return `${h}h ${m}m ${s}s`;
    if (m > 0) return `${m}m ${s}s`;
    return `${s}s`;
  } catch {
    return '42s';
  }
}

function collectSystemFetchData({ moodIndex, waterCount, isEn }) {
  const res =
    typeof window !== 'undefined' && window.screen?.width && window.screen?.height
      ? `${window.screen.width}x${window.screen.height}`
      : '1920x1080';

  return {
    ascii: getRobotAscii(moodIndex),
    rows: [
      { label: 'OS', value: `${getOsInfo()} (HM-OS 3.0)` },
      { label: 'Host', value: getBrowserInfo() },
      { label: 'Uptime', value: getUptime() },
      { label: 'Res', value: res },
      { label: 'CPU', value: getCpuInfo(isEn) },
      { label: 'GPU', value: getGpuInfo(isEn) },
      { label: 'RAM', value: getMemoryInfo(isEn) },
      { label: 'Wi-Fi', value: getNetworkInfo(isEn) },
      {
        label: 'Bot',
        value: `${(MOODS[moodIndex] || 'classic').toUpperCase()} • ${
          isEn ? 'Moss' : 'Musgo'
        } Lv.${waterCount}`,
      },
    ],
  };
}

const BotTerminal = ({
  moodIndex = 0,
  waterCount = 0,
  onSetMood,
  onCycleMood,
  onWaterMoss,
}) => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language?.startsWith('en');

  const [fs, setFs] = useState(createInitialFs);
  const [cwd, setCwd] = useState('/home/higor');
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyCursor, setHistoryCursor] = useState(-1);
  const [lines, setLines] = useState(() => [
    {
      id: 1,
      type: 'muted',
      isWelcome: true,
    },
  ]);

  const outputRef = useRef(null);
  const inputRef = useRef(null);
  const lineIdRef = useRef(2);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const appendLines = useCallback((entries) => {
    setLines((prev) => {
      const next = [...prev];
      for (const entry of entries) {
        next.push({ id: lineIdRef.current++, ...entry });
      }
      return next.slice(-160);
    });
  }, []);

  const handleContainerClick = () => {
    const selection = window.getSelection();
    if (selection && selection.toString().length > 0) return;
    inputRef.current?.focus();
  };

  const runCommand = (rawInput) => {
    const trimmed = rawInput.trim();
    const promptPath = formatPromptPath(cwd);

    if (!trimmed) {
      appendLines([{ type: 'cmd', promptPath, text: '' }]);
      return;
    }

    setCmdHistory((prev) => [...prev, trimmed]);
    setHistoryCursor(-1);

    const out = [{ type: 'cmd', promptPath, text: trimmed }];

    if (detectInjection(trimmed)) {
      out.push({
        type: 'warn',
        text: t('home.terminal_injection_warning'),
      });
      appendLines(out);
      return;
    }

    const firstSpace = trimmed.search(/\s/);
    const rawCmd = firstSpace === -1 ? trimmed : trimmed.slice(0, firstSpace);
    const cmd = rawCmd.toLowerCase();
    const rest = firstSpace === -1 ? '' : trimmed.slice(firstSpace + 1).trim();
    const args = tokenizeArgs(rest);

    switch (cmd) {
      case 'clear': {
        setLines([]);
        return;
      }

      case 'help': {
        if (isEn) {
          out.push(
            { type: 'warn', text: 'Linux commands:' },
            { type: 'info', text: '  ls [dir]        list files & directories' },
            { type: 'info', text: '  cd [dir]        change directory (.. , ~ , /)' },
            { type: 'info', text: '  pwd             print working directory' },
            { type: 'info', text: '  mkdir <dir>     create directory (-p supported)' },
            { type: 'info', text: '  touch <file>    create empty file' },
            { type: 'info', text: '  cat <file>      read file contents' },
            { type: 'info', text: '  echo txt > file write or append (>>) to file' },
            { type: 'info', text: '  rm [-r] <path>  remove file or directory' },
            { type: 'info', text: '  clear, whoami, uname, date, history, neofetch, fastfetch' },
            { type: 'warn', text: 'CRT-Bot commands:' },
            { type: 'success', text: '  status [mood]   show bot state or switch mood' },
            { type: 'success', text: '  mood [name]     classic | happy | start | love' },
            { type: 'success', text: '  water / regar   water the moss (+flora growth)' },
            { type: 'success', text: '  start           trigger PRESS START arcade screen' }
          );
        } else {
          out.push(
            { type: 'warn', text: 'Comandos Linux:' },
            { type: 'info', text: '  ls [pasta]      lista arquivos e diretórios' },
            { type: 'info', text: '  cd [pasta]      navega entre diretórios (.., ~, /)' },
            { type: 'info', text: '  pwd             mostra o diretório atual' },
            { type: 'info', text: '  mkdir <pasta>   cria pasta (-p suportado)' },
            { type: 'info', text: '  touch <arq>     cria arquivo vazio' },
            { type: 'info', text: '  cat <arq>       exibe conteúdo do arquivo' },
            { type: 'info', text: '  echo txt > arq  escreve ou anexa (>>) no arquivo' },
            { type: 'info', text: '  rm [-r] <alvo>  remove arquivo ou pasta' },
            { type: 'info', text: '  clear, whoami, uname, date, history, neofetch, fastfetch' },
            { type: 'warn', text: 'Comandos do CRT-Bot:' },
            { type: 'success', text: '  status [humor]  mostra status ou muda expressão' },
            { type: 'success', text: '  mood [nome]     classic | happy | start | love' },
            { type: 'success', text: '  regar / water   rega o musgo do robô (+flora)' },
            { type: 'success', text: '  start           ativa tela arcade PRESS START' }
          );
        }
        break;
      }

      case 'pwd': {
        out.push({ type: 'info', text: cwd });
        break;
      }

      case 'whoami': {
        out.push({ type: 'info', text: 'higor' });
        break;
      }

      case 'uname': {
        out.push({ type: 'info', text: 'HM-OS 3.0.4 crt-bot x86_64 GNU/Linux' });
        break;
      }

      case 'date': {
        out.push({
          type: 'info',
          text: new Date().toLocaleString(isEn ? 'en-US' : 'pt-BR'),
        });
        break;
      }

      case 'history': {
        const list = [...cmdHistory, trimmed];
        list.forEach((item, idx) => {
          out.push({ type: 'muted', text: `  ${idx + 1}  ${item}` });
        });
        break;
      }

      case 'neofetch':
      case 'fastfetch': {
        const data = collectSystemFetchData({ moodIndex, waterCount, isEn });
        out.push({ type: 'fetch', data });
        break;
      }

      case 'ls': {
        const flags = args.filter((a) => a.startsWith('-'));
        const targets = args.filter((a) => !a.startsWith('-'));
        const showLong = flags.some((f) => f.includes('l'));
        const showAll = flags.some((f) => f.includes('a'));
        const targetPath = targets[0] ? resolvePath(cwd, targets[0]) : cwd;
        const node = getNode(fs, targetPath);

        if (!node) {
          out.push({
            type: 'error',
            text: isEn
              ? `ls: cannot access '${targets[0]}': No such file or directory`
              : `ls: não foi possível acessar '${targets[0]}': Arquivo ou diretório inexistente`,
          });
          break;
        }

        if (node.type === 'file') {
          out.push({ type: 'info', text: targets[0] || targetPath.split('/').pop() });
          break;
        }

        const names = Object.keys(node.children).sort((a, b) => {
          const da = node.children[a].type === 'dir' ? 0 : 1;
          const db = node.children[b].type === 'dir' ? 0 : 1;
          if (da !== db) return da - db;
          return a.localeCompare(b);
        });

        if (showLong) {
          if (showAll) {
            out.push({ type: 'muted', text: 'drwxr-xr-x  higor  .' });
            out.push({ type: 'muted', text: 'drwxr-xr-x  higor  ..' });
          }
          if (names.length === 0 && !showAll) {
            out.push({ type: 'muted', text: isEn ? '(empty directory)' : '(diretório vazio)' });
          } else {
            names.forEach((name) => {
              const child = node.children[name];
              const isDir = child.type === 'dir';
              const perm = isDir ? 'drwxr-xr-x' : '-rw-r--r--';
              const size = isDir ? '4096' : String(child.content.length).padStart(4, ' ');
              out.push({
                type: isDir ? 'warn' : 'info',
                text: `${perm}  higor  ${size}  ${name}${isDir ? '/' : ''}`,
              });
            });
          }
        } else if (names.length === 0) {
          out.push({ type: 'muted', text: isEn ? '(empty directory)' : '(diretório vazio)' });
        } else {
          const formatted = names
            .map((name) => (node.children[name].type === 'dir' ? `${name}/` : name))
            .join('   ');
          out.push({ type: 'info', text: formatted });
        }
        break;
      }

      case 'cd': {
        const target = args[0] || '~';
        const targetPath = resolvePath(cwd, target);
        const node = getNode(fs, targetPath);
        if (!node) {
          out.push({
            type: 'error',
            text: isEn
              ? `cd: ${target}: No such file or directory`
              : `cd: ${target}: Arquivo ou diretório inexistente`,
          });
        } else if (node.type !== 'dir') {
          out.push({
            type: 'error',
            text: isEn ? `cd: ${target}: Not a directory` : `cd: ${target}: Não é um diretório`,
          });
        } else {
          setCwd(targetPath);
        }
        break;
      }

      case 'mkdir': {
        const recursive = args.some((a) => a === '-p');
        const targets = args.filter((a) => !a.startsWith('-'));
        if (targets.length === 0) {
          out.push({
            type: 'error',
            text: isEn ? 'mkdir: missing operand' : 'mkdir: operando ausente',
          });
          break;
        }
        const nextFs = cloneFs(fs);
        let changed = false;

        for (const t of targets) {
          const abs = resolvePath(cwd, t);
          if (abs === '/') continue;

          if (recursive) {
            const parts = abs.split('/').filter(Boolean);
            let cur = nextFs;
            let failed = false;
            for (const part of parts) {
              if (!cur.children[part]) {
                cur.children[part] = { type: 'dir', children: {} };
                changed = true;
              } else if (cur.children[part].type !== 'dir') {
                out.push({
                  type: 'error',
                  text: isEn
                    ? `mkdir: cannot create directory '${t}': File exists`
                    : `mkdir: não é possível criar o diretório '${t}': Arquivo existe`,
                });
                failed = true;
                break;
              }
              cur = cur.children[part];
            }
            if (failed) continue;
          } else {
            const { parent, name } = getParentAndName(nextFs, abs);
            if (!parent || parent.type !== 'dir') {
              out.push({
                type: 'error',
                text: isEn
                  ? `mkdir: cannot create directory '${t}': No such file or directory`
                  : `mkdir: não é possível criar '${t}': Diretório pai inexistente`,
              });
            } else if (parent.children[name]) {
              out.push({
                type: 'error',
                text: isEn
                  ? `mkdir: cannot create directory '${t}': File exists`
                  : `mkdir: não é possível criar '${t}': Já existe`,
              });
            } else {
              parent.children[name] = { type: 'dir', children: {} };
              changed = true;
            }
          }
        }
        if (changed) {
          setFs(nextFs);
          out.push({
            type: 'success',
            text: isEn
              ? `Directory created: ${targets.join(', ')}`
              : `Pasta criada: ${targets.join(', ')}`,
          });
        }
        break;
      }

      case 'touch': {
        const targets = args.filter((a) => !a.startsWith('-'));
        if (targets.length === 0) {
          out.push({
            type: 'error',
            text: isEn ? 'touch: missing file operand' : 'touch: nome do arquivo ausente',
          });
          break;
        }
        const nextFs = cloneFs(fs);
        let changed = false;

        for (const t of targets) {
          const abs = resolvePath(cwd, t);
          const { parent, name } = getParentAndName(nextFs, abs);
          if (!parent || parent.type !== 'dir') {
            out.push({
              type: 'error',
              text: isEn
                ? `touch: cannot touch '${t}': No such file or directory`
                : `touch: não foi possível criar '${t}': Diretório inexistente`,
            });
          } else if (!parent.children[name]) {
            parent.children[name] = { type: 'file', content: '' };
            changed = true;
          }
        }
        if (changed) {
          setFs(nextFs);
          out.push({
            type: 'success',
            text: isEn
              ? `File created: ${targets.join(', ')}`
              : `Arquivo criado: ${targets.join(', ')}`,
          });
        }
        break;
      }

      case 'cat': {
        if (args.length === 0) {
          out.push({
            type: 'error',
            text: isEn ? 'cat: missing file operand' : 'cat: informe o nome do arquivo',
          });
          break;
        }
        for (const t of args) {
          const abs = resolvePath(cwd, t);
          const node = getNode(fs, abs);
          if (!node) {
            out.push({
              type: 'error',
              text: isEn
                ? `cat: ${t}: No such file or directory`
                : `cat: ${t}: Arquivo ou diretório inexistente`,
            });
          } else if (node.type === 'dir') {
            out.push({
              type: 'error',
              text: isEn ? `cat: ${t}: Is a directory` : `cat: ${t}: É um diretório`,
            });
          } else if (node.content === '') {
            out.push({ type: 'muted', text: isEn ? '(empty file)' : '(arquivo vazio)' });
          } else {
            node.content.split('\n').forEach((line) => {
              out.push({ type: 'info', text: line });
            });
          }
        }
        break;
      }

      case 'echo': {
        const redirectMatch = rest.match(/^(.*?)\s*(>>|>)\s*(\S+)\s*$/);
        if (!redirectMatch) {
          out.push({ type: 'info', text: stripSurroundingQuotes(rest) });
          break;
        }
        const [, rawText, op, targetFile] = redirectMatch;
        const content = stripSurroundingQuotes(rawText);
        const abs = resolvePath(cwd, targetFile);
        const nextFs = cloneFs(fs);
        const { parent, name } = getParentAndName(nextFs, abs);

        if (!parent || parent.type !== 'dir') {
          out.push({
            type: 'error',
            text: isEn
              ? `echo: cannot write '${targetFile}': No such directory`
              : `echo: erro ao gravar '${targetFile}': Diretório inexistente`,
          });
          break;
        }
        if (parent.children[name] && parent.children[name].type === 'dir') {
          out.push({
            type: 'error',
            text: isEn
              ? `echo: ${targetFile}: Is a directory`
              : `echo: ${targetFile}: É um diretório`,
          });
          break;
        }

        if (op === '>>' && parent.children[name]) {
          const prev = parent.children[name].content;
          parent.children[name].content = prev ? `${prev}\n${content}` : content;
        } else {
          parent.children[name] = { type: 'file', content };
        }
        setFs(nextFs);
        out.push({
          type: 'success',
          text: isEn ? `Saved to ${targetFile}` : `Gravado em ${targetFile}`,
        });
        break;
      }

      case 'rm': {
        const recursive = args.some((a) => a === '-r' || a === '-rf' || a === '-fr');
        const targets = args.filter((a) => !a.startsWith('-'));
        if (targets.length === 0) {
          out.push({
            type: 'error',
            text: isEn ? 'rm: missing operand' : 'rm: operando ausente',
          });
          break;
        }
        const nextFs = cloneFs(fs);
        let changed = false;

        for (const t of targets) {
          const abs = resolvePath(cwd, t);
          if (abs === '/' || abs === '/home' || abs === '/home/higor') {
            out.push({
              type: 'error',
              text: isEn
                ? `rm: refused to remove protected directory '${abs}'`
                : `rm: diretório protegido '${abs}' não pode ser removido`,
            });
            continue;
          }
          const { parent, name } = getParentAndName(nextFs, abs);
          if (!parent || !parent.children[name]) {
            out.push({
              type: 'error',
              text: isEn
                ? `rm: cannot remove '${t}': No such file or directory`
                : `rm: não foi possível remover '${t}': Inexistente`,
            });
          } else if (parent.children[name].type === 'dir' && !recursive) {
            out.push({
              type: 'error',
              text: isEn
                ? `rm: cannot remove '${t}': Is a directory (use rm -r)`
                : `rm: não foi possível remover '${t}': É um diretório (use rm -r)`,
            });
          } else {
            delete parent.children[name];
            if (cwd === abs || cwd.startsWith(`${abs}/`)) {
              setCwd('/home/higor');
            }
            changed = true;
          }
        }
        if (changed) {
          setFs(nextFs);
          out.push({
            type: 'success',
            text: isEn ? `Removed: ${targets.join(', ')}` : `Removido: ${targets.join(', ')}`,
          });
        }
        break;
      }

      case 'mood':
      case 'status': {
        const arg = args[0]?.toLowerCase();
        if (!arg) {
          if (cmd === 'mood') {
            onCycleMood?.();
            const nextMood = MOODS[(moodIndex + 1) % MOODS.length];
            out.push({
              type: 'success',
              text: isEn
                ? `CRT-Bot mood switched -> ${nextMood}`
                : `Expressão do CRT-Bot alterada -> ${nextMood}`,
            });
          } else {
            const currentMood = MOODS[moodIndex] || 'classic';
            out.push(
              {
                type: 'success',
                text: isEn
                  ? `CRT-BOT // MOOD: ${currentMood.toUpperCase()} | MOSS HYDRATION: LV.${waterCount}`
                  : `CRT-BOT // HUMOR: ${currentMood.toUpperCase()} | HIDRATAÇÃO DO MUSGO: NV.${waterCount}`,
              },
              {
                type: 'muted',
                text: isEn
                  ? 'Tip: status [classic|happy|start|love] or "regar" / "water"'
                  : 'Dica: status [classic|happy|start|love] ou "regar"',
              }
            );
          }
          break;
        }

        if (arg in MOOD_ALIASES) {
          const nextIdx = MOOD_ALIASES[arg];
          onSetMood?.(nextIdx);
          out.push({
            type: 'success',
            text: isEn
              ? `CRT-Bot status set to [${MOODS[nextIdx].toUpperCase()}]`
              : `Status do CRT-Bot definido para [${MOODS[nextIdx].toUpperCase()}]`,
          });
        } else {
          out.push({
            type: 'error',
            text: isEn
              ? `Unknown mood '${arg}'. Available: classic, happy, start, love`
              : `Status '${arg}' inválido. Opções: classic, happy, start, love`,
          });
        }
        break;
      }

      case 'water':
      case 'regar': {
        onWaterMoss?.();
        out.push({
          type: 'success',
          text: isEn
            ? `Moss watered! Flora growth level -> ${waterCount + 1} (+12% O2)`
            : `Musgo regado! Nível da flora -> ${waterCount + 1} (+12% O2)`,
        });
        break;
      }

      case 'start': {
        onSetMood?.(2);
        out.push({
          type: 'success',
          text: isEn
            ? 'CRT-Bot booted arcade mode: PRESS START'
            : 'CRT-Bot iniciou modo arcade: PRESS START',
        });
        break;
      }

      default: {
        out.push({
          type: 'error',
          text: isEn
            ? `${cmd}: command not found — type "help"`
            : `${cmd}: comando não encontrado — digite "help"`,
        });
      }
    }

    appendLines(out);
  };

  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      setLines([]);
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const val = input;
      setInput('');
      runCommand(val);
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextCursor =
        historyCursor === -1 ? cmdHistory.length - 1 : Math.max(0, historyCursor - 1);
      setHistoryCursor(nextCursor);
      setInput(cmdHistory[nextCursor]);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyCursor === -1) return;
      if (historyCursor >= cmdHistory.length - 1) {
        setHistoryCursor(-1);
        setInput('');
      } else {
        const nextCursor = historyCursor + 1;
        setHistoryCursor(nextCursor);
        setInput(cmdHistory[nextCursor]);
      }
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const parts = input.split(/\s+/);
      if (parts.length <= 1) {
        const prefix = (parts[0] || '').toLowerCase();
        const match = COMMAND_LIST.find((c) => c.startsWith(prefix));
        if (match) setInput(`${match} `);
      } else {
        const last = parts[parts.length - 1];
        const dirNode = getNode(fs, cwd);
        if (dirNode?.type === 'dir') {
          const match = Object.keys(dirNode.children).find((name) =>
            name.startsWith(last)
          );
          if (match) {
            parts[parts.length - 1] = match;
            setInput(parts.join(' '));
          }
        }
      }
    }
  };

  const promptPath = formatPromptPath(cwd);

  return (
    <div
      className={styles.terminalShell}
      onClick={handleContainerClick}
      role="region"
      aria-label="HM-OS Interactive Terminal"
    >
      <div ref={outputRef} className={styles.output}>
        {lines.map((line) => (
          <div key={line.id} className={`${styles.line} ${styles[`line_${line.type}`] || ''}`}>
            {line.type === 'cmd' ? (
              <>
                <span className={styles.promptUser}>higor@hm-os</span>
                <span className={styles.promptSep}>:</span>
                <span className={styles.promptPath}>{line.promptPath}</span>
                <span className={styles.promptDollar}>$</span>{' '}
                <span>{line.text}</span>
              </>
            ) : line.type === 'fetch' ? (
              <div className={styles.fetchBlock}>
                <pre className={styles.fetchArt}>{line.data.ascii}</pre>
                <div className={styles.fetchInfo}>
                  <div className={styles.fetchHeader}>
                    <span className={styles.promptUser}>higor</span>
                    <span className={styles.promptSep}>@</span>
                    <span className={styles.promptPath}>hm-os</span>
                  </div>
                  <div className={styles.fetchDivider}>-----------</div>
                  {line.data.rows.map((row) => (
                    <div key={row.label} className={styles.fetchRow}>
                      <span className={styles.fetchLabel}>{row.label}:</span>
                      <span className={styles.fetchVal}>{row.value}</span>
                    </div>
                  ))}
                  <div className={styles.fetchPalette} aria-hidden="true">
                    {FETCH_PALETTE.map((hex) => (
                      <span
                        key={hex}
                        className={styles.swatch}
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : line.isWelcome ? (
              isEn
                ? 'HM-OS v3.0 tty1 — Type "help" for Linux & CRT-Bot commands.'
                : 'HM-OS v3.0 tty1 — Digite "help" para ver os comandos Linux e do CRT-Bot.'
            ) : (
              line.text
            )}
          </div>
        ))}
      </div>

      <div className={styles.inputRow}>
        <label htmlFor="bot-terminal-input" className={styles.promptLabel}>
          <span className={styles.promptUser}>higor@hm-os</span>
          <span className={styles.promptSep}>:</span>
          <span className={styles.promptPath}>{promptPath}</span>
          <span className={styles.promptDollar}>$</span>
        </label>
        <input
          id="bot-terminal-input"
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className={styles.termInput}
          placeholder={isEn ? 'type "help", "ls", "regar"...' : 'digite "help", "ls", "regar"...'}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
        />
      </div>
    </div>
  );
};

export default BotTerminal;
