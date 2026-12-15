// モックの Bloxd api で dist_world_code.js を動かす簡易スモークテスト(node tools/smoke.js)。
// 言語選択・称号・マイパーティ・もちもの画面(アイコン)・持ち物ポップアップの実行時エラーを検出する。
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(require('path').join(__dirname,'..','dist_world_code.debug.js'),'utf8');
const i=src.lastIndexOf('})();');
src=src.slice(0,i)+';globalThis.__t={T,W,ue,featClick,eh,bi,Si,ht,partySwitch,partyCycle,achCheck,achBattle,ACH,Ft,ie,xo,ne,vi,holdMons,Ii,fl,ze,sr,Wu,ke};'+src.slice(i);
const db={};let nid=1000;const calls={},texts=[],drops=new Set(),deleted=new Set();
const api=new Proxy({},{get:(_,k)=>{calls[k]=(calls[k]||0)+1;
 if(k==='now')return()=>Date.now();
 if(k==='sendMessage')return(p,m)=>{texts.push('MSG:'+(typeof m==='string'?m:JSON.stringify(m)));return null};
 if(k==='getPlayerIds')return()=>['p1'];
 if(k==='getPlayerDbValue')return(p,key)=>db[p+key]??"";
 if(k==='setPlayerDbValue')return(p,key,v)=>{db[p+key]=v;return true};
 if(k==='getEntityName')return()=>'Tester';
 if(k==='getBlock')return()=>'Air';
 if(k==='createItemDrop')return(x,y,z,name)=>{const id=++nid;drops.add(id);texts.push('DROP:'+name);return id};
 if(k==='deleteItemDrop')return(id)=>{deleted.add(id);drops.delete(id);return true};
 if(/^(attempt|create)/.test(k))return()=>++nid;
 if(k==='getPosition')return()=>[0,0,0];
 if(k==='getEntitiesInRect')return()=>[];
 return()=>null;}});
const ctx={api,console,Math,JSON,Date,Object,Array};vm.createContext(ctx);vm.runInContext(src,ctx);
const errs=[];const call=(f,...a)=>{try{return f(...a)}catch(e){errs.push(e.stack.split('\n').slice(0,4).join(' | '));}};
const t=ctx.__t;call(ctx.onPlayerJoin,'p1');for(let k=0;k<300;k++)call(ctx.tick);
const P='p1',T1=t.T[P];
console.log('screen',T1.homeScreen,T1.its&&T1.its.mode,'lc',t.Ft[P].lc);
// choose Japanese
call(t.featClick,P,T1.its,500);
console.log('after lang',T1.homeScreen,t.Ft[P].lang,t.Ft[P].lc,'sr',JSON.stringify(t.sr));
for(let k=0;k<100;k++)call(ctx.tick);
console.log('tut', t.Ft[P].tutStep, !!t.ie[P]);
// shop & hold screens
const prof=t.Ft[P];
t.ie[P]=undefined;delete t.ie[P];
call(t.ht,P,'home');
call(t.bi,P,'shop');
console.log('shop drops', texts.filter(x=>x.startsWith('DROP')).length, [...new Set(texts.filter(x=>x.startsWith('DROP')))].slice(0,14).join(','));
call(t.ht,P,'home');
const m=prof.party[0];prof.items={apple:1,melon:1,lifeorb:2};call(t.bi,P,'hold',m);
console.log('hold mode',T1.its.mode,T1.its.mon,'holdMons',t.holdMons(prof,m).length);
call(t.eh,P,null);
// equip via click handling: simulate slot hit: o.hov path -> call vi
call(t.vi,P,m,'apple');console.log('equip apple',prof.owned[m].item);
call(t.Si,P);
const m2=prof.party[1];call(t.vi,P,m2,'apple');console.log('swap',prof.owned[m].item,prof.owned[m2].item);
// party presets
const a0=prof.party.slice();call(t.ht,P,'home');
prof.party=prof.party.slice(0,3);call(t.partySwitch,P,1);console.log('switch->1',prof.pi,prof.party.length);
call(t.partyCycle,P);call(t.partyCycle,P);console.log('cycle back',prof.pi,prof.party.length);
call(t.ze,P);console.log('saved pp',db[P+'bromon_profile'].match(/"pp":"[^"]*"/)[0]);
// achievements
prof.sk=[0,0,0,0,0];prof.sk[2]=12;prof.sk[1]=6;call(t.achCheck,P);console.log('ach',prof.ach.join(),'eq',prof.achEq);
call(t.bi,P,'title');call(t.featClick,P,T1.its,0);console.log('title mode',T1.its.mode,prof.achEq);
console.log('MSGS',texts.filter(x=>x.startsWith('MSG')).slice(-6).map(x=>x.slice(0,150)).join('\n'));
console.log('drops left',drops.size);
console.log(errs.length?'ERR\n'+errs.slice(0,6).join('\n'):'no errors');
// --- battle popup test (fresh player)
{
 const db2=db; 
 // new join for popup test: use existing tutorial battle if any
 const t2=t; call(t.ht,P,'home');
 for (const k of Object.keys(t.ie)) delete t.ie[k];
 call(t.sr&&ctx.playerCommand,P,'tutorial');
 for(let k=0;k<50;k++)call(ctx.tick);
 const b=t.ie[P];
 console.log('battle',!!b, b&&Object.keys(b).length);
 if(b){
  const mon=b.J[0][0];mon.item='melon';
  const before=b.Yt.length;call(t.xo,b,mon);
  const st=b.Yt[b.Yt.length-1];console.log('step queued',b.Yt.length-before,st.ue);
  const dd0=drops.size;
  for(let o=0;o<st.ue;o++){call(()=>st.ve(o));if(o===3)console.log('during popup drops+',drops.size-dd0,'Ge',b.Ge.length);}
  console.log('after popup drops+',drops.size-dd0,'Ge',b.Ge.length, 'last drop', texts.filter(x=>x.startsWith('DROP')).slice(-1)[0]);
 }
 console.log(errs.length?'ERR2\n'+errs.slice(0,6).join('\n'):'no errors 2');
}
{
 texts.length=0;call(t.ht,P,'home');call(t.bi,P,'shop');
 const names=[...new Set(texts.filter(x=>x.startsWith('DROP')).map(x=>x.slice(5)))];
 console.log('shop item icons', names.filter(n=>Object.values(t.ne).some(i=>i.icon===n)).join(','));
 texts.length=0;call(t.ht,P,'home');call(t.bi,P,'hold',t.Ft[P].party[0]);
 console.log('hold icons', [...new Set(texts.filter(x=>x.startsWith('DROP')).map(x=>x.slice(5)))].filter(n=>Object.values(t.ne).some(i=>i.icon===n)).join(','));
 const before=drops.size;call(t.ht,P,'home');console.log('drops freed on leaving',before-drops.size);
}
