#!/usr/bin/env python3
"""Gera style.min.css e script.min.js e atualiza o CSS embutido no index.html.

Uso (na raiz do projeto):  python3 tools/minify.py
Sem dependências externas. Execute sempre que editar assets/css/style.css
ou assets/js/script.js. Não é obrigatório para publicar: os arquivos
minificados já estão no repositório.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSS = ROOT / 'assets/css/style.css'
JS = ROOT / 'assets/js/script.js'


def min_css(s: str) -> str:
    s = re.sub(r'/\*.*?\*/', '', s, flags=re.S)
    s = re.sub(r'\s+', ' ', s)
    s = re.sub(r'\s*([{}:;,>~])\s*', r'\1', s)
    s = s.replace(';}', '}')
    # restaura espaços necessários em seletores/valores
    s = re.sub(r'\)and\(', ') and (', s)
    s = s.replace('@media(', '@media (')
    return s.strip()


def min_js(s: str) -> str:
    s = re.sub(r'/\*.*?\*/', '', s, flags=re.S)
    out = []
    for line in s.splitlines():
        t = line.strip()
        if not t or t.startswith('//'):
            continue
        out.append(t)
    return '\n'.join(out) + '\n'


def main():
    css = min_css(CSS.read_text(encoding='utf-8'))
    (ROOT / 'assets/css/style.min.css').write_text(css, encoding='utf-8')
    js = min_js(JS.read_text(encoding='utf-8'))
    (ROOT / 'assets/js/script.min.js').write_text(js, encoding='utf-8')
    idx = ROOT / 'index.html'
    html = idx.read_text(encoding='utf-8')
    html, n = re.subn(r'<style id="css">.*?</style>', lambda m: '<style id="css">' + css + '</style>', html, flags=re.S)
    idx.write_text(html, encoding='utf-8')
    print(f'style.min.css: {len(css)} bytes | script.min.js: {len(js)} bytes | CSS embutido atualizado: {bool(n)}')


if __name__ == '__main__':
    main()
