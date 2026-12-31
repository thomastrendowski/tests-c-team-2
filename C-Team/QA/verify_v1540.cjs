const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),crypto=require('crypto'),{pathToFileURL,fileURLToPath}=require('url');
const game=path.resolve(__dirname,'../Game_Files/Game');
const rows=JSON.parse(fs.readFileSync(path.join(__dirname,'exact_sprite_dedupe_v1540.json'),'utf8'));
const loader=fs.readFileSync(path.join(game,'js/local-loader-v588.js'),'utf8');
function make(baseURI){
 class Element{setAttribute(k,v){this[k]=v}insertAdjacentHTML(){}}
 class Image extends Element{set src(v){this.url=v}get src(){return this.url}}
 class Media extends Element{}class Source extends Element{}class CSS{setProperty(){}}
 const c={URL,document:{baseURI},HTMLImageElement:Image,HTMLMediaElement:Media,HTMLSourceElement:Source,Element,CSSStyleDeclaration:CSS,Audio:class{},fetch:v=>v};c.window=c;
 vm.createContext(c);vm.runInContext(loader,c);
 return c;
}
for(const baseURI of [pathToFileURL(path.join(game,'index.html')).href,'http://localhost/Game_Files/Game/index.html']){
 const c=make(baseURI);
 for(const row of rows){
  const expected=new URL(row.retained,baseURI).href;
  assert(!fs.existsSync(path.join(game,row.removed)),row.removed);
  const actual=fs.readFileSync(path.join(game,row.retained));
  assert.equal(crypto.createHash('sha256').update(actual).digest('hex'),row.sha256);
  for(const name of [row.removed,'./'+row.removed,new URL(row.removed,baseURI).href]){
   const im=new c.HTMLImageElement();im.src=name;
   assert.equal(new URL(im.src,baseURI).href,expected);
   assert.equal(new URL(c.fetch(name),baseURI).href,expected);
   const another=new c.HTMLImageElement();another.setAttribute('src',name);
   assert.equal(new URL(another.src,baseURI).href,expected);
  }
 }
 for(const name of ['bob-walk-0.webp','harry-idle-0.webp'])assert.equal(c.__CT_LOCAL_RESOLVE__('assets/v1537/'+name),'assets/v1537/'+name);
}
console.log('PASS: '+rows.length+' duplicate sprite paths resolve to byte-identical existing files with both file:// and HTTP bases, direct src, setAttribute and fetch. Bob/Harry paths unchanged.');
