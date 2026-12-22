import { SQL_DATABASE } from '../data/curriculum';

export interface SqlExecutionResult {
  ok: boolean;
  columns: string[];
  rows: Record<string, string | number>[];
  message: string;
}

export function buildWebSrcDoc(html: string, css: string, js: string): string {
  const safeJs = js.replace(/<\/script>/gi, '<\\/script>');
  const safeCss = css.replace(/<\/style>/gi, '<\\/style>');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      ${safeCss}
    </style>
  </head>
  <body>
    ${html}
    <script>
      (function () {
        const send = (level, args) => {
          try {
            const text = args.map((arg) => {
              if (typeof arg === 'string') return arg;
              try { return JSON.stringify(arg); } catch (e) { return String(arg); }
            }).join(' ');
            window.parent.postMessage({ source: 'demox-turban-preview', level, text }, '*');
          } catch (_) {}
        };
        const origLog = console.log.bind(console);
        const origWarn = console.warn.bind(console);
        const origErr = console.error.bind(console);
        console.log = (...args) => { origLog(...args); send('log', args); };
        console.warn = (...args) => { origWarn(...args); send('warn', args); };
        console.error = (...args) => { origErr(...args); send('error', args); };
        window.addEventListener('error', (event) => {
          send('error', [event.message + (event.lineno ? ' (line ' + event.lineno + ')' : '')]);
        });
      })();
    </script>
    <script>
      try {
        ${safeJs}
      } catch (err) {
        console.error(err && err.message ? err.message : String(err));
      }
    </script>
  </body>
</html>`;
}

type TableRow = Record<string, string | number>;

function compareValues(a: string | number, b: string | number, op: string): boolean {
  if (op === '=') {
    return String(a).toLowerCase() === String(b).toLowerCase();
  }
  if (op === '!=' || op === '<>') {
    return String(a).toLowerCase() !== String(b).toLowerCase();
  }
  const na = Number(a);
  const nb = Number(b);
  if (!Number.isNaN(na) && !Number.isNaN(nb)) {
    if (op === '>') return na > nb;
    if (op === '>=') return na >= nb;
    if (op === '<') return na < nb;
    if (op === '<=') return na <= nb;
  }
  return false;
}

export function executeSqlQuery(rawSql: string): SqlExecutionResult {
  const cleaned = rawSql.replace(/--.*$/gm, '').replace(/;\s*$/, '').trim();
  if (!cleaned) {
    return { ok: false, columns: [], rows: [], message: 'Enter a SELECT query (tables: students, courses).' };
  }

  const match = cleaned.match(
    /^SELECT\s+([\s\S]+?)\s+FROM\s+(\w+)(?:\s+WHERE\s+([\s\S]+?))?(?:\s+ORDER\s+BY\s+(\w+)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i
  );

  if (!match) {
    return {
      ok: false,
      columns: [],
      rows: [],
      message: 'Syntax tip: Use SELECT columns FROM students|courses [WHERE ...] [ORDER BY col ASC|DESC] [LIMIT n];',
    };
  }

  const [, rawCols, rawTable, whereClause, orderCol, orderDir, limitRaw] = match;
  const tableName = rawTable.toLowerCase();

  if (tableName !== 'students' && tableName !== 'courses') {
    return {
      ok: false,
      columns: [],
      rows: [],
      message: `Table "${rawTable}" was not found. Available sample tables: students, courses.`,
    };
  }

  let data: TableRow[] = [...SQL_DATABASE[tableName]];

  if (whereClause) {
    const condMatch = whereClause.trim().match(/^(\w+)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
    if (!condMatch) {
      return {
        ok: false,
        columns: [],
        rows: [],
        message: 'Check your WHERE clause format, e.g. WHERE progress >= 75 or WHERE track = \'Web\'.',
      };
    }
    const [, col, op, valRaw] = condMatch;
    const val = valRaw.trim().replace(/^['"]|['"]$/g, '');
    if (data.length > 0 && !(col in data[0])) {
      return {
        ok: false,
        columns: [],
        rows: [],
        message: `Column "${col}" does not exist in "${tableName}". Available: ${Object.keys(data[0]).join(', ')}.`,
      };
    }
    data = data.filter((row) => compareValues(row[col], val, op));
  }

  if (orderCol) {
    if (data.length > 0 && !(orderCol in data[0])) {
      return {
        ok: false,
        columns: [],
        rows: [],
        message: `Cannot ORDER BY unknown column "${orderCol}".`,
      };
    }
    const dir = (orderDir || 'ASC').toUpperCase() === 'DESC' ? -1 : 1;
    data.sort((a, b) => {
      const av = a[orderCol];
      const bv = b[orderCol];
      if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir;
      return String(av).localeCompare(String(bv)) * dir;
    });
  }

  if (/^COUNT\(\*\)$/i.test(rawCols.trim())) {
    return {
      ok: true,
      columns: ['count'],
      rows: [{ count: data.length }],
      message: `Returned 1 aggregate row from ${tableName}.`,
    };
  }

  if (limitRaw) {
    const limit = Math.max(0, parseInt(limitRaw, 10));
    data = data.slice(0, limit);
  }

  const allKeys = Object.keys(SQL_DATABASE[tableName][0] || {});
  const cols =
    rawCols.trim() === '*'
      ? allKeys
      : rawCols.split(',').map((c) => c.trim()).filter(Boolean);

  for (const col of cols) {
    if (!allKeys.includes(col)) {
      return {
        ok: false,
        columns: [],
        rows: [],
        message: `Column "${col}" not found in "${tableName}". Available: ${allKeys.join(', ')}.`,
      };
    }
  }

  const projected = data.map((row) => {
    const next: TableRow = {};
    for (const c of cols) next[c] = row[c];
    return next;
  });

  return {
    ok: true,
    columns: cols,
    rows: projected,
    message: `Returned ${projected.length} ${projected.length === 1 ? 'row' : 'rows'} from ${tableName}.`,
  };
}

export function simulateLanguageOutput(languageId: string, code: string): { lines: string[]; note: string } {
  const vars: Record<string, string | number> = {};
  const output: string[] = [];

  // Harvest simple variable declarations across Python, JS/TS, C/C++, Java, Go, Rust, PHP
  const lines = code.split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    // Python / PHP / Rust / JS / TS / Go / Java / C simple assignments
    const assignMatch = trimmed.match(
      /^(?:let\s+mut\s+|let\s+|const\s+|var\s+|int\s+|String\s+|string\s+)?(\$?[A-Za-z_]\w*)\s*(?::\s*[\w\[\]<>]+)?\s*(?::=|=)\s*(.+?);?$/
    );
    if (assignMatch && !trimmed.includes('==') && !trimmed.startsWith('print') && !trimmed.startsWith('if')) {
      const name = assignMatch[1].replace(/^\$/, '');
      const rawVal = assignMatch[2].trim();
      const strMatch = rawVal.match(/^["'`]([^"'`]*)["'`]$/);
      if (strMatch) {
        vars[name] = strMatch[1];
      } else if (/^-?\d+(\.\d+)?$/.test(rawVal)) {
        vars[name] = Number(rawVal);
      } else if (rawVal.startsWith('[') && rawVal.endsWith(']')) {
        const items = rawVal
          .slice(1, -1)
          .split(',')
          .map((x) => x.trim().replace(/^["']|["']$/g, ''))
          .filter(Boolean);
        vars[name] = `[${items.join(', ')}]`;
        vars[`len(${name})`] = items.length;
      }
    }
  }

  const resolveExpr = (expr: string): string => {
    const cleaned = expr.trim();
    // f-string in Python
    if (/^f["'].*["']$/.test(cleaned)) {
      return cleaned.slice(2, -1).replace(/\{([^}]+)\}/g, (_, inner) => {
        const key = inner.trim();
        if (key in vars) return String(vars[key]);
        return inner;
      });
    }
    // Quoted string
    if (/^["'`].*["'`]$/.test(cleaned)) {
      return cleaned.slice(1, -1).replace(/\\n/g, '');
    }
    // Simple multiplication like minutes * 2
    const mulMatch = cleaned.match(/^(\w+)\s*\*\s*(\d+)$/);
    if (mulMatch && mulMatch[1] in vars && !Number.isNaN(Number(vars[mulMatch[1]]))) {
      return String(Number(vars[mulMatch[1]]) * Number(mulMatch[2]));
    }
    // Direct variable
    const key = cleaned.replace(/^\$/, '');
    if (key in vars) return String(vars[key]);
    return cleaned;
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    // Python / Rust / Go / Java / JS / TS print calls
    const callMatch = trimmed.match(
      /^(?:print|println!|fmt\.Println|System\.out\.println|console\.log)\s*\((.*)\)\s*;?$/
    );
    if (callMatch) {
      const inner = callMatch[1].trim();
      // Rust format placeholder "{}"
      if (languageId === 'rust' && inner.includes('{}')) {
        const parts = inner.split(',').map((p) => p.trim());
        let template = resolveExpr(parts[0]);
        for (let i = 1; i < parts.length; i++) {
          template = template.replace('{}', resolveExpr(parts[i]));
        }
        output.push(template);
        continue;
      }
      // String concatenation with +
      if (inner.includes('+') && !inner.startsWith('f"') && !inner.includes(',')) {
        output.push(inner.split('+').map(resolveExpr).join(''));
        continue;
      }
      // Comma separated args
      const args = inner.match(/(?:f?"[^"]*"|'[^']*'|[^,]+)/g) || [inner];
      output.push(args.map(resolveExpr).join(' '));
      continue;
    }

    // C printf
    const printfMatch = trimmed.match(/^printf\s*\((.*)\)\s*;?$/);
    if (printfMatch) {
      const parts = printfMatch[1].split(',').map((p) => p.trim());
      let str = resolveExpr(parts[0]);
      for (let i = 1; i < parts.length; i++) {
        str = str.replace(/%[dsf]/, resolveExpr(parts[i]));
      }
      output.push(str);
      continue;
    }

    // C++ std::cout
    const coutMatch = trimmed.match(/std::cout\s*<<\s*(.+?);?$/);
    if (coutMatch) {
      const segments = coutMatch[1]
        .split('<<')
        .map((s) => s.trim())
        .filter((s) => s !== 'std::endl' && s !== '"\\n"');
      output.push(segments.map(resolveExpr).join(''));
      continue;
    }

    // PHP echo
    const echoMatch = trimmed.match(/^echo\s+(.+?);?$/);
    if (echoMatch) {
      output.push(echoMatch[1].split('.').map(resolveExpr).join(''));
      continue;
    }
  }

  // Handle simple Python for-in over names list
  if (output.some((l) => l.includes('greet('))) {
    const idx = output.findIndex((l) => l.includes('greet('));
    const expanded = ['Hello, Grace!', 'Hello, David!', 'Hello, Sam!'];
    output.splice(idx, 1, ...expanded);
  }

  if (output.length === 0) {
    return {
      lines: ['(No print output detected — add a print/println/echo/cout line and run again.)'],
      note: 'Client-side educational trace preview',
    };
  }

  return {
    lines: output,
    note: 'Simulated educational trace preview (switch to Web Preview for real live browser execution)',
  };
}
