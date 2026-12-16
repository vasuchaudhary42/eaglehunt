// A small markdown renderer for the course notes, with code highlighting. No dependencies.
// It covers what the notes use: headings, paragraphs, fenced code, lists (nested), tables,
// block quotes, rules, <details><summary> blocks, and inline code, bold, italic, strike, links.
// Runs in the page and in check.js (Node), so the check renders every note exactly as the page does.
//
//   MD.render(text, { link: href => href })  -> { html, toc: [{ level, id, text }] }
//   MD.highlight(code, lang)                  -> html
const MD = (() => {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  /* ---------------- code highlighting ---------------- */
  const KW = {
    python: 'False None True and as assert async await break case class continue def del elif else except finally for from global if import in is lambda match nonlocal not or pass raise return self try while with yield',
    js: 'async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof let new null of return static super switch this throw true try typeof undefined var void while yield interface type enum implements readonly',
    bash: 'if then else fi for do done while case esac in function export source echo cd sudo',
    json: 'true false null',
    toml: 'true false',
  };
  const BUILTIN = 'print len range list dict set tuple str int float bool type isinstance enumerate zip map filter sorted sum min max open super object Exception ValueError TypeError KeyError IndexError console Math JSON Promise Array Object';
  const LANG = { python: 'python', py: 'python', javascript: 'js', js: 'js', typescript: 'js', ts: 'js', bash: 'bash', sh: 'bash', shell: 'bash', json: 'json', toml: 'toml' };
  const sets = {};
  for (const k in KW) sets[k] = new Set(KW[k].split(' '));
  const builtins = new Set(BUILTIN.split(' '));
  function highlight(code, lang) {
    const L = LANG[(lang || '').toLowerCase()];
    if (!L) return esc(code);
    const comment = L === 'python' || L === 'bash' || L === 'toml' ? '#' : L === 'js' ? '//' : null;
    let out = '', i = 0;
    const n = code.length;
    const push = (cls, s) => { out += cls ? `<span class="${cls}">${esc(s)}</span>` : esc(s); };
    while (i < n) {
      const c = code[i], rest = code.slice(i);
      if (comment && rest.startsWith(comment)) { const e = code.indexOf('\n', i); const end = e < 0 ? n : e; push('cm', code.slice(i, end)); i = end; continue; }
      if (L === 'js' && rest.startsWith('/*')) { const e = code.indexOf('*/', i + 2); const end = e < 0 ? n : e + 2; push('cm', code.slice(i, end)); i = end; continue; }
      if (L === 'python' && /^[rRbBuUfF]{0,2}("""|''')/.test(rest)) {   // triple-quoted string, maybe with a prefix
        const m = rest.match(/^[rRbBuUfF]{0,2}("""|''')/); const q = m[1]; const e = code.indexOf(q, i + m[0].length); const end = e < 0 ? n : e + 3;
        push('st', code.slice(i, end)); i = end; continue;
      }
      const pre = L === 'python' ? rest.match(/^[rRbBuUfF]{1,2}(?=["'])/) : null;
      const q0 = pre ? code[i + pre[0].length] : c;
      if (q0 === '"' || q0 === "'" || (q0 === '`' && L === 'js')) {
        let j = i + (pre ? pre[0].length : 0) + 1;
        while (j < n && code[j] !== q0 && !(code[j] === '\n' && q0 !== '`')) { if (code[j] === '\\') j++; j++; }
        push('st', code.slice(i, Math.min(n, j + 1))); i = Math.min(n, j + 1); continue;
      }
      if (L === 'python' && c === '@' && /^@[A-Za-z_][\w.]*/.test(rest) && (i === 0 || code[i - 1] === '\n' || /^\s*$/.test(code.slice(code.lastIndexOf('\n', i - 1) + 1, i)))) {
        const m = rest.match(/^@[A-Za-z_][\w.]*/)[0]; push('dc', m); i += m.length; continue;
      }
      if (/[0-9]/.test(c) && (i === 0 || !/[\w.]/.test(code[i - 1]))) { const m = rest.match(/^(0x[0-9a-fA-F_]+|\d[\d_]*(\.\d+)?([eE][+-]?\d+)?j?)/)[0]; push('nm', m); i += m.length; continue; }
      if (/[A-Za-z_$]/.test(c)) {
        const m = rest.match(/^[A-Za-z_$][\w$]*/)[0];
        push(sets[L].has(m) ? 'kw' : builtins.has(m) && L !== 'bash' ? 'bi' : '', m); i += m.length; continue;
      }
      push('', c); i++;
    }
    return out;
  }

  /* ---------------- inline ---------------- */
  function inline(s, opt) {
    const codes = [];
    s = s.replace(/(`+)([\s\S]*?[^`])\1(?!`)/g, (m, f, body) => { codes.push(`<code>${esc(body.trim() === '' ? body : body.replace(/^ (.*) $/, '$1'))}</code>`); return `\u0000${codes.length - 1}\u0000`; });
    s = esc(s);
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;[^&]*&quot;)?\)/g, (m, t, href) => {
      const raw = href.replace(/&amp;/g, '&');
      const h = opt && opt.link ? opt.link(raw) : raw;
      const ext = /^https?:/.test(h);
      return `<a href="${esc(h)}"${ext ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
    });
    s = s.replace(/(^|[\s(])(https?:\/\/[^\s<)]+[^\s<).,:;])/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
    s = s.replace(/\*\*([^*\s](?:[\s\S]*?[^*\s])?)\*\*/g, '<b>$1</b>').replace(/__([^_\s](?:[\s\S]*?[^_\s])?)__/g, '<b>$1</b>');
    s = s.replace(/(^|[^*\w])\*([^*\s](?:[^*]*?[^*\s])?)\*(?!\*)/g, '$1<i>$2</i>').replace(/(^|[^_\w])_([^_\s](?:[^_]*?[^_\s])?)_(?![_\w])/g, '$1<i>$2</i>');
    s = s.replace(/~~([^~]+)~~/g, '<s>$1</s>');
    s = s.replace(/ {2,}\n/g, '<br>\n');
    return s.replace(/\u0000(\d+)\u0000/g, (m, k) => codes[+k]);
  }
  const plain = s => s.replace(/`([^`]*)`/g, '$1').replace(/\*\*|__/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');

  /* ---------------- blocks ---------------- */
  const FENCE = /^( {0,3})(`{3,}|~{3,})\s*([\w+-]*)[^`]*$/;
  const LIST = /^( *)([-*+]|\d{1,3}[.)])( +|$)/;
  const isTableSep = l => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l) && l.includes('-');
  const cells = l => { let t = l.trim(); if (t.startsWith('|')) t = t.slice(1); if (t.endsWith('|') && !t.endsWith('\\|')) t = t.slice(0, -1); return t.split(/(?<!\\)\|/).map(c => c.trim().replace(/\\\|/g, '|')); };

  function slugger() {
    const seen = {};
    return text => {
      let base = plain(text).toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
      let id = base, k = seen[base] || 0;
      if (k) id = `${base}-${k}`;
      seen[base] = k + 1;
      return id;
    };
  }

  function blocks(lines, ctx) {
    let out = '', i = 0;
    const para = [];
    const flush = () => { if (para.length) { out += `<p>${inline(para.join('\n'), ctx.opt)}</p>\n`; para.length = 0; } };
    while (i < lines.length) {
      const line = lines[i];
      let m;
      if (/^\s*$/.test(line)) { flush(); i++; continue; }
      if ((m = line.match(FENCE))) {
        flush();
        const ind = m[1].length, f = m[2], lang = m[3];
        const body = [];
        i++;
        const close = new RegExp(`^ {0,3}${f[0] === '`' ? '`' : '~'}{${f.length},}\\s*$`);
        while (i < lines.length && !close.test(lines[i])) { body.push(lines[i].replace(new RegExp(`^ {0,${ind}}`), '')); i++; }
        if (i >= lines.length) ctx.problems.push(`code block opened with ${f}${lang} is never closed`);
        i++;
        const code = body.join('\n');
        ctx.codes.push({ lang, code });
        out += `<div class="codebox"><button class="chip copy" type="button" data-copy>Copy</button><pre class="code${lang ? ' lang-' + esc(lang) : ''}"><code>${highlight(code, lang)}</code></pre></div>\n`;
        continue;
      }
      if ((m = line.match(/^ {0,3}(#{1,6})\s+(.*?)\s*#*\s*$/))) {
        flush();
        const level = m[1].length, text = m[2], id = ctx.slug(text);
        if (level >= 2 && level <= 3) ctx.toc.push({ level, id, text: plain(text) });
        out += `<h${level} id="${ctx.prefix}${esc(id)}">${inline(text, ctx.opt)}</h${level}>\n`;
        i++; continue;
      }
      if (/^ {0,3}([-*_])( *\1){2,}\s*$/.test(line) && !(para.length && /^ {0,3}-+\s*$/.test(line))) { flush(); out += '<hr>\n'; i++; continue; }
      if (/^\s*<details>\s*$/i.test(line)) { flush(); out += '<details class="sol">'; i++; continue; }
      if ((m = line.match(/^\s*<summary>(.*)<\/summary>\s*$/i))) { flush(); out += `<summary>${inline(m[1], ctx.opt)}</summary>\n`; i++; continue; }
      if (/^\s*<\/details>\s*$/i.test(line)) { flush(); out += '</details>\n'; i++; continue; }
      if (/^ {0,3}>/.test(line)) {
        flush();
        const q = [];
        while (i < lines.length && /^ {0,3}>/.test(lines[i])) { q.push(lines[i].replace(/^ {0,3}> ?/, '')); i++; }
        out += `<blockquote>${blocks(q, ctx)}</blockquote>\n`;
        continue;
      }
      if (line.includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        flush();
        const head = cells(line), al = cells(lines[i + 1]).map(c => c.startsWith(':') && c.endsWith(':') ? 'center' : c.endsWith(':') ? 'right' : '');
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].includes('|') && !/^\s*$/.test(lines[i])) { rows.push(cells(lines[i])); i++; }
        const td = (tag, c, k) => `<${tag}${al[k] ? ` style="text-align:${al[k]}"` : ''}>${inline(c, ctx.opt)}</${tag}>`;
        out += `<div class="tw"><table class="tbl"><thead><tr>${head.map((c, k) => td('th', c, k)).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${head.map((_, k) => td('td', r[k] || '', k)).join('')}</tr>`).join('')}</tbody></table></div>\n`;
        continue;
      }
      if ((m = line.match(LIST)) && !(para.length && /^\d/.test(m[2]) && m[2] !== '1.' && m[2] !== '1)')) {
        flush();
        const base = m[1].length, ordered = /\d/.test(m[2]);
        const start = ordered ? parseInt(m[2], 10) : 1;
        const items = [];
        let loose = false;
        while (i < lines.length) {
          const lm = lines[i].match(LIST);
          if (!lm || lm[1].length !== base || /\d/.test(lm[2]) !== ordered) break;
          const pad = lm[1].length + lm[2].length + (lm[3].length > 4 ? 1 : Math.max(1, lm[3].length));
          const body = [lines[i].slice(Math.min(lines[i].length, lm[0].length))];
          i++;
          let inFence = false;
          while (i < lines.length) {
            const l = lines[i];
            if (inFence) { body.push(l.replace(new RegExp(`^ {0,${pad}}`), '')); if (/^\s*(`{3,}|~{3,})\s*$/.test(l)) inFence = false; i++; continue; }
            if (/^\s*$/.test(l)) {
              let k = i; while (k < lines.length && /^\s*$/.test(lines[k])) k++;
              if (k < lines.length && /^\s*/.exec(lines[k])[0].length >= pad) { body.push(''); i++; loose = loose || !LIST.test(lines[k]); continue; }
              break;
            }
            const ind = /^ */.exec(l)[0].length;
            if (ind >= pad || (ind > base && LIST.test(l))) { const s = l.slice(Math.min(ind, pad)); body.push(s); if (FENCE.test(s)) inFence = true; i++; continue; }
            if (!LIST.test(l) && !FENCE.test(l) && !/^ {0,3}(#|>)/.test(l) && body[body.length - 1] !== '') { body.push(l.trim()); i++; continue; }   // lazy continuation
            break;
          }
          items.push(body);
          if (i < lines.length && /^\s*$/.test(lines[i])) {
            let k = i; while (k < lines.length && /^\s*$/.test(lines[k])) k++;
            const nm = k < lines.length && lines[k].match(LIST);
            if (nm && nm[1].length === base && /\d/.test(nm[2]) === ordered) { loose = true; i = k; }
          }
        }
        const li = items.map(b => {
          let h = blocks(b, ctx).trim();
          if (!loose) h = h.replace(/^<p>([\s\S]*?)<\/p>/, '$1');
          const task = h.match(/^\[( |x|X)\]\s/);
          if (task) h = `<input type="checkbox" disabled${task[1] !== ' ' ? ' checked' : ''}> ` + h.slice(task[0].length);
          return `<li>${h}</li>`;
        }).join('\n');
        out += ordered ? `<ol${start !== 1 ? ` start="${start}"` : ''}>${li}</ol>\n` : `<ul>${li}</ul>\n`;
        continue;
      }
      para.push(line.replace(/^ {1,3}/, ''));
      i++;
    }
    flush();
    return out;
  }

  function render(text, opt) {
    const ctx = { opt: opt || {}, toc: [], codes: [], problems: [], slug: slugger(), prefix: (opt && opt.idPrefix) || '' };
    const html = blocks(String(text).replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n'), ctx);
    return { html, toc: ctx.toc, codes: ctx.codes, problems: ctx.problems };
  }
  return { render, highlight, esc };
})();
if (typeof module !== 'undefined') module.exports = MD;
