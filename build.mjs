import { mkdir, copyFile, cp } from 'node:fs/promises';
await mkdir('dist', { recursive: true });
for (const file of ['index.html', 'styles.css', 'script.js', 'favicon.svg', 'robots.txt', 'app-ads.txt', 'logo-horizontal.png', 'logo-square.png', 'logo-symbol.png']) {
  await copyFile(file, `dist/${file}`);
}
// 게임 소개 이미지와 게임별 페이지 (예: /jellyboat/privacy/)
for (const dir of ['games', 'jellyboat']) {
  await cp(dir, `dist/${dir}`, { recursive: true });
}
console.log('Built BLACKMAP website in dist/');
