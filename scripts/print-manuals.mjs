// Run locally with Playwright, Chrome and CJK fonts after changing a guide.
// The website ships the resulting PDFs and needs no browser at build time.
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {locales,property} from '../assets/branch.js';
import {controlFigure} from '../assets/manual-graphics.js';

const require = createRequire(import.meta.url);
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = new URL('../',import.meta.url);
const logo = await readFile(new URL('assets/images/extay-logo.svg',root),'utf8');
const devices = Object.values(property.facilities).flatMap(f=>f.guides||[]);
const esc = str=>str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const css = `
  * { box-sizing:border-box }
  body { width:500px; margin:0; background:#f8f5ef; color:#242423; font:17px/1.48 Arial,sans-serif; overflow-wrap:anywhere }
  :lang(ko) body {font-family:Arial,"Malgun Gothic",sans-serif;word-break:keep-all}
  :lang(ja) body {font-family:Arial,Meiryo,sans-serif}
  :lang(zh) body {font-family:Arial,"Microsoft YaHei",sans-serif}
  :lang(zh-TW) body {font-family:Arial,"Microsoft JhengHei",sans-serif}
  article { display:flex; flex-direction:column; padding:26px 27px 24px; break-after:page }
  article:last-child { break-after:auto }
  header,footer { display:flex; align-items:center; gap:16px; justify-content:space-between; color:#434343; font:bold 12px/1.4 Arial,sans-serif; letter-spacing:1px }
  header svg { width:80px; height:24px }
  h1 { margin:25px 0 16px; font-size:30px; line-height:1.18; letter-spacing:-.7px }
  h1 small { display:block; font-weight:700; font-size:14px; color:#b33d00; margin-bottom:7px; letter-spacing:.2px }
  .grid { display:flex; gap:8px; padding-bottom:12px }
  figure { flex:1; margin:0; overflow:hidden; border:1px solid #e4e1dc; border-radius:14px; background:#fff }
  .control-art { width:100%; aspect-ratio:420/300; position:relative; display:block }
  .control-art img,.control-art svg { position:absolute; display:block }
  .control-art svg { inset:0; width:100%; height:100% }
  figcaption { border-top:1px solid #e4e1dc; font-size:15px; text-align:center; font-weight:bold; padding:9px 11px }
  .pair figcaption { font-size:14px; padding:8px }
  p { margin:0; padding:11px 0; display:flex; gap:11px; align-items:flex-start }
  p + p { border-top:1px solid #e4e1dc }
  b { display:grid; place-items:center; flex:none; min-width:25px; height:25px; background:#30302e; color:white; border-radius:50%; font-size:14px }
  .notes b { background:#d94b00; min-width:6px; height:6px; margin:10px 2px 0 }
  aside { margin-top:auto; padding:16px 0 12px; font-size:13px; color:#62605e }
  footer { border-top:1px solid #cdc9c2; padding-top:13px }
  footer a { color:#30302e; text-decoration:none; letter-spacing:.4px }
`;
async function documentHTML(d,lang) {
  const phrase=(...row)=>row[locales.indexOf(lang)];
  const quick=phrase('사용 순서','Quick start','使い方','操作步骤','操作步驟');
  const tips=phrase('상세 사용법','Detailed instructions','詳しい使い方','详细使用说明','詳細使用說明');
  const example=phrase('제조사 자료를 바탕으로 만든 예시입니다. 실제 기기와 버튼 위치나 기능이 다를 수 있습니다.',
    'Adapted by EXTAY from manufacturer examples. The controls and features on site may differ.',
    'メーカー資料をもとにEXTAYが翻訳・編集した例です。実機とはボタンの位置や機能が異なる場合があります。',
    '本指南由 EXTAY 根据厂商示例翻译整理。实际按键位置及功能可能有所不同。',
    '本指南由 EXTAY 依廠商範例翻譯整理。實際按鍵位置及功能可能有所不同。');
  const onSite=phrase('숙소 사진','On site','現地写真','实拍','實拍');
  const illustrations=d.slides.filter(s=>s.source);
  const shots=illustrations.length ? illustrations : d.slides;
  const pages=d.id==='microwave' ? [[shots[1]],[shots[0],shots[2]]] : [shots.slice(0,1),shots.slice(1)];
  const name=esc(d.name[lang]);
  const articles=[];
  for(const [index,slides] of pages.entries()) {
    const figures=[];
    for(const slide of slides){
      const image=await readFile(new URL(slide.image.slice(1),root));
      const title=slide.caption[lang];
      const art=controlFigure(slide,phrase,esc,title)
        .replace('src="'+slide.image+'"','src="data:image/webp;base64,'+image.toString('base64')+'"');
      figures.push(`<figure>${art}<figcaption>${esc(title)}</figcaption></figure>`);
    }
    const manufacturer={wash:'Samsung',dry:'Samsung',climate:'Samsung',water:'LG',toaster:'Russell Hobbs'}[d.id];
    const lines=(index?d.notes:d.steps)[lang];
    articles.push(`<article>
      <header>${logo}<span>MANSION CHUNGMURO</span></header>
      <h1><small>${name}</small>${index?tips:quick}</h1>
      ${figures.length?`<div class="grid ${figures.length>1?'pair':''}">${figures.join('')}</div>`:''}
      <section class="${index?'notes':''}">
      ${lines.map((line,i)=>'<p><b>'+(index?'':i+1)+'</b><span>'+esc(line)+'</span></p>').join('')}
      </section>
      <aside>${manufacturer?manufacturer+' · '+example:onSite+' · EXTAY MANSION CHUNGMURO'}</aside>
      <footer><a href="https://extaychungmuro-guide.vercel.app/?guide=appliances&amp;lang=${lang}">extaychungmuro-guide.vercel.app</a><span>0${index+1} / 02</span></footer>
    </article>`);
  }
  return `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>EXTAY · ${name}</title><style>${css}</style><body>${articles.join('')}</body></html>`;
}

const browser=await chromium.launch({channel:'chrome',headless:true});
try {
  const page=await browser.newPage({viewport:{width:500,height:1000}});
  await page.emulateMedia({media:'print'});
  let total=0;
  for (const lang of locales) {
    const dir=new URL('assets/manuals/'+lang+'/',root);
    await mkdir(dir,{recursive:true});
    for (const d of devices) {
      await page.setContent(await documentHTML(d,lang),{waitUntil:'load'});
      const height=await page.evaluate(async()=>{
        await document.fonts.ready;
        // Chromium expands WebP to uncompressed pixels before printing. Embed the
        // photo layer as JPEG and leave translated labels and markers as vectors.
        await Promise.all([...document.images].map(async img=>{
          await img.decode();
          const canvas=document.createElement('canvas');
          const scale=Math.min(1,1280/Math.max(img.naturalWidth,img.naturalHeight));
          canvas.width=Math.round(img.naturalWidth*scale);
          canvas.height=Math.round(img.naturalHeight*scale);
          const context=canvas.getContext('2d');
          context.fillStyle='#fff';
          context.fillRect(0,0,canvas.width,canvas.height);
          context.drawImage(img,0,0,canvas.width,canvas.height);
          img.src=canvas.toDataURL('image/jpeg',.94);
          await img.decode();
        }));
        if(document.documentElement.scrollWidth>500)throw Error('Layout overflow');
        if(document.documentElement.lang!=='ko'&&/[가-힣]/.test(document.body.innerText))throw Error('Missing translation');
        const pages=[...document.querySelectorAll('article')];
        const h=Math.ceil(Math.max(...pages.map(p=>p.getBoundingClientRect().height)))+2;
        pages.forEach(p=>p.style.height=h+'px');
        return h;
      });
      const bytes=await page.pdf({printBackground:true,width:'500px',height:(height+2)+'px',tagged:true});
      const pages=(bytes.toString('latin1').match(/\/Type\s*\/Page\b/g)||[]).length;
      assert.equal(pages,2,lang+'/'+d.id+' pages='+pages);
      await writeFile(fileURLToPath(new URL(d.id+'.pdf',dir)),bytes);
      total+=bytes.length;
    }
    console.log(lang, devices.length,'manuals');
  }
  console.log(Math.ceil(total/1024),'KB total');
} finally { await browser.close(); }
