# 字体子集化：收集 src 与 html 里出现的所有字符，从 Noto Sans SC 可变字体切出 woff2
import glob, subprocess, string, os
chars = set(string.printable)
chars |= set('，。、；：？！“”‘’（）《》【】「」·—…→←↗⇆✓✕▶●▍￥％＋－×')
for f in glob.glob('src/**/*.*', recursive=True) + glob.glob('*.html'):
    if f.endswith(('.ts', '.css', '.html')):
        chars |= set(open(f, encoding='utf-8').read())
chars = ''.join(sorted(c for c in chars if c >= ' '))
open('/tmp/chars.txt', 'w').write(chars)
src = os.path.expanduser('~/.fonts/NotoSansSC-VF.ttf')
subprocess.run(['pyftsubset', src, '--text-file=/tmp/chars.txt', '--flavor=woff2', '--layout-features=*',
                '--output-file=src/assets/fonts/noto-sc-sub.woff2'], check=True)
print(len(chars), 'chars', os.path.getsize('src/assets/fonts/noto-sc-sub.woff2'), 'bytes')
