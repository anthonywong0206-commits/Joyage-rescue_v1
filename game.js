'use strict';
const $=id=>document.getElementById(id);
const clone=x=>JSON.parse(JSON.stringify(x));
const THEMES=[
 {id:'emotion',name:'情緒管理',icon:'♥',color:'#ff6953',desc:'認識與接納情緒',boss:'情緒迷思魔王'},
 {id:'stress',name:'壓力應對',icon:'⚡',color:'#ffc72d',desc:'學習健康減壓',boss:'壓力魔王'},
 {id:'social',name:'人際關係',icon:'♟',color:'#59cbc5',desc:'建立支援網絡',boss:'孤立迷思魔王'},
 {id:'habit',name:'健康習慣',icon:'✿',color:'#b7e36b',desc:'照顧身心健康',boss:'失衡魔王'},
 {id:'mental',name:'精神健康迷思',icon:'✦',color:'#b9b1ff',desc:'理解精神健康與求助',boss:'污名迷思魔王'}
];
const DEFAULT={
 presets:{
  easy:{duration:45,speed:.72,interval:2.1,monster:45,decoy:25,magnetKills:5,magnetSeconds:8,obstacle:12,hp:100,bossHp:300,damage:15,bossDamage:100,bossTime:0,autoAttack:true},
  normal:{duration:60,speed:1,interval:1.65,monster:45,decoy:35,magnetKills:5,magnetSeconds:8,obstacle:20,hp:100,bossHp:400,damage:20,bossDamage:100,bossTime:0,autoAttack:false},
  hard:{duration:75,speed:1.3,interval:1.3,monster:45,decoy:40,magnetKills:5,magnetSeconds:8,obstacle:28,hp:100,bossHp:600,damage:25,bossDamage:100,bossTime:10,autoAttack:false}
 },
 showFeedback:true, largeText:false,
 myths:[
  {theme:'emotion',text:'哭泣代表軟弱',explain:'哭泣是自然的情緒反應，不代表軟弱。'},
  {theme:'emotion',text:'有情緒就是不健康',explain:'喜怒哀樂都是正常的情緒；學習辨識與接納它們。'},
  {theme:'emotion',text:'難過時要假裝開心',explain:'容許自己感受難過，亦可以找信任的人傾談。'},
  {theme:'stress',text:'壓力大就要一直忍住',explain:'適當休息、表達感受和尋求支援，有助應對壓力。'},
  {theme:'stress',text:'休息等於浪費時間',explain:'休息是照顧自己的一部分，能幫助恢復精力。'},
  {theme:'stress',text:'凡事都要做到完美',explain:'接受限制，設定可達到的小目標，亦值得肯定。'},
  {theme:'social',text:'求助就是麻煩別人',explain:'適時求助是照顧自己的方法，也讓彼此有互相支持的機會。'},
  {theme:'social',text:'叫人別想太多就夠了',explain:'耐心聆聽對方的感受，比急於說服對方更有支持性。'},
  {theme:'social',text:'遇到困難只能靠自己',explain:'親友、社區與專業服務均可成為支援。'},
  {theme:'habit',text:'熬夜不影響情緒',explain:'充足與規律的睡眠有助維持身心狀態。'},
  {theme:'habit',text:'忙碌就不用休息',explain:'在日程中預留休息時間，有助維持生活平衡。'},
  {theme:'habit',text:'運動一定要很劇烈',explain:'按自身能力選擇合適活動，由日常步行開始也可以。'},
  {theme:'emotion',text:'哭泣是自然反應',explain:'哭泣是自然情緒反應，不必因此責怪自己。',target:false},
  {theme:'emotion',text:'接納自己的情緒',explain:'每個人都可以有不同情緒。',target:false},
  {theme:'stress',text:'適時休息有助減壓',explain:'休息有助恢復精力。',target:false},
  {theme:'stress',text:'遇到壓力可以求助',explain:'適時尋求支援有助應對困難。',target:false},
  {theme:'social',text:'主動求助是照顧自己',explain:'適時求助有助照顧自己的需要。',target:false},
  {theme:'social',text:'耐心聆聽有助支持',explain:'尊重與聆聽有助建立支持關係。',target:false},
  {theme:'habit',text:'規律睡眠有益身心',explain:'規律作息有助維持身心健康。',target:false},
  {theme:'habit',text:'適量運動有助健康',explain:'選擇適合自己的活動，循序漸進。',target:false}
 ],
 habits:[
  {theme:'emotion',text:'接納情緒'}, {theme:'emotion',text:'自我關懷'}, {theme:'emotion',text:'寫下感受'},
  {theme:'stress',text:'深呼吸'}, {theme:'stress',text:'適當休息'}, {theme:'stress',text:'設定小目標'},
  {theme:'social',text:'主動求助'}, {theme:'social',text:'耐心聆聽'}, {theme:'social',text:'與朋友傾偈'},
  {theme:'habit',text:'規律睡眠'}, {theme:'habit',text:'適量運動'}, {theme:'habit',text:'均衡生活'}
 ],
 questions:[
  {theme:'emotion',q:'當自己感到難過時，哪一種做法較合適？',a:'容許自己有情緒，找信任的人傾談',b:'立即壓抑感受，假裝沒有事',correct:0,explain:'情緒是正常反應，接納感受並尋求支援都有助照顧自己。'},
  {theme:'emotion',q:'情緒低落是否代表自己軟弱？',a:'是，應該忍住不能表達',b:'不是，每個人都會經歷不同情緒',correct:1,explain:'每個人都會有低落的時候，表達感受並不代表軟弱。'},
  {theme:'emotion',q:'以下哪個方法有助認識自己的情緒？',a:'留意身體感覺並寫下感受',b:'不理會任何感受',correct:0,explain:'留意及記錄感受，可幫助我們了解自己的需要。'},
  {theme:'emotion',q:'情緒困擾持續影響生活時，可以怎樣做？',a:'一定要獨自處理',b:'向信任的人或合適專業人員求助',correct:1,explain:'適時求助是照顧自己的表現。'},
  {theme:'stress',q:'面對壓力時，以下哪一種做法較健康？',a:'深呼吸、規劃任務、適時休息',b:'一直逼自己加倍工作',correct:0,explain:'規劃任務、休息及調節呼吸，有助管理壓力。'},
  {theme:'stress',q:'當任務很多、難以完成時，可以怎樣做？',a:'要求自己一次完成全部',b:'將任務拆成較小步驟',correct:1,explain:'將任務分成小步驟，有助減少負擔和建立成功感。'},
  {theme:'stress',q:'感到疲累時，以下哪個做法較合適？',a:'照顧自己的需要，安排休息',b:'責怪自己不夠努力',correct:0,explain:'休息不等於懶惰，照顧自己的需要同樣重要。'},
  {theme:'stress',q:'如果壓力持續並影響日常生活，應該？',a:'不理會，等待它自己消失',b:'找信任的人或專業支援',correct:1,explain:'適時尋求支援，有助探索合適的應對方法。'},
  {theme:'social',q:'當朋友情緒低落，哪一種做法較合適？',a:'耐心聆聽，表示理解',b:'叫對方不要想太多',correct:0,explain:'聆聽及理解能讓對方感受到支持。'},
  {theme:'social',q:'有人分享困難時，我們首先可以？',a:'立即批評和給指示',b:'詢問對方需要甚麼支援',correct:1,explain:'尊重對方的需要，比急於提供建議更合適。'},
  {theme:'social',q:'平日如何建立支援網絡？',a:'與親友及社區保持聯繫',b:'任何困難都不能讓別人知道',correct:0,explain:'有質素的人際聯繫，能增加互相支持的機會。'},
  {theme:'social',q:'當朋友有持續情緒困擾時，合適的方法是？',a:'替對方作所有決定',b:'尊重其意願，鼓勵尋求適當支援',correct:1,explain:'尊重選擇，並提供合適的求助資訊。'},
  {theme:'habit',q:'以下哪個生活習慣有助照顧身心？',a:'保持規律睡眠及適量活動',b:'每天熬夜直到很累才休息',correct:0,explain:'規律作息及適量活動有助維持身心健康。'},
  {theme:'habit',q:'想增加日常活動量，哪個方法較可行？',a:'一開始便要求自己做劇烈運動',b:'按能力循序漸進，例如散步',correct:1,explain:'從合適且可持續的活動開始，更容易建立習慣。'},
  {theme:'habit',q:'忙碌的一天，應該怎樣照顧自己？',a:'安排飲水、用餐與休息時間',b:'跳過所有休息時間',correct:0,explain:'在日程中安排基本需要及休息，有助照顧身心。'},
  {theme:'habit',q:'健康生活習慣最重要的是？',a:'短期內改變所有習慣',b:'按自己的情況逐步建立可持續習慣',correct:1,explain:'循序漸進及持續的小改變，同樣值得肯定。'}
 ]
};
// V2.4 content pack: each approved pair also produces a contextual two-choice Boss question.
const BANK_VERSION=2, MAX_BANK_ENTRIES=500;
const NEW_PAIRS={
 emotion:[
  ['生氣代表自己是壞人','生氣是正常的情緒','當自己因事情不順利而感到生氣，哪個想法較合適？','生氣是正常的感受；重要的是如何理解和選擇合適的行動。'],
  ['每天都必須保持開心','容許自己有不同情緒','今天心情不太好，可以怎樣看待自己的感受？','人的心情會變化，不必要求自己時刻保持開心。'],
  ['年紀大一定會情緒低落','年齡不決定快樂程度','以下哪句較能尊重不同年齡人士的感受？','每個人的生活處境和感受不同，不應單憑年齡推斷心情。'],
  ['笑容代表沒有煩惱','有笑容也可能有煩惱','朋友平日經常微笑，我們可以怎樣理解他的感受？','外表的笑容不一定反映全部感受，可以關心對方而不作武斷推測。'],
  ['表達情緒就是失控','可以適當表達情緒','感到不安時，以下哪個觀念較有幫助？','適當說出感受有助理解自己的需要，表達情緒不等於失控。'],
  ['難過的感覺永遠不會消失','情緒會隨時間改變','當難過的感覺持續了一段時間，哪個想法較合適？','感受會隨時間和處境改變；需要時也可尋求信任的人或合適支援。'],
  ['負面情緒代表自己沒有價值','情緒不代表個人價值','今天感到失落，是否表示自己沒有價值？','情緒是當下的感受，並不決定一個人的能力或價值。'],
  ['生氣就可以向別人發脾氣','表達情緒也要尊重別人','遇到令人憤怒的事情，以下哪句較合適？','可以先停一停，整理感受，再以尊重自己的方式與他人溝通。'],
  ['一個人只能有一種情緒','不同情緒可以同時存在','面對搬家等生活轉變，可以怎樣感受？','對同一件事同時感到期待、緊張或不捨，都可以是自然的反應。'],
  ['不開心就不值得被關心','任何情緒都值得被理解','當朋友表示自己不開心，哪個觀念較有幫助？','無論心情如何，每個人都值得被尊重、理解及關心。']
 ],
 stress:[
  ['所有壓力都是有害的','適量壓力也可帶來動力','面對一項有挑戰性的任務，以下哪句較合適？','壓力的影響因人和處境而異；適量壓力有時能推動行動，過多時則需要調節。'],
  ['所有問題都要立即解決','可以分辨事情的優先次序','同時有幾件事情急需處理，哪個觀念較有幫助？','分辨重要和迫切的事情，把任務逐步完成，可以減少負擔。'],
  ['計劃改變就代表失敗','可以因應情況調整計劃','原定計劃遇到突發變化，可以怎樣看待？','因應新情況調整計劃是靈活應對，不代表失敗。'],
  ['遇到困難一定是自己的錯','先了解事情發生的原因','事情未如理想時，以下哪個做法較合適？','先了解實際處境、原因和自己的需要，不必把所有責任歸咎自己。'],
  ['減壓一定要花很多錢','簡單活動也可以放鬆','想找一個日常減壓方法，以下哪句較合適？','散步、聽音樂或與人傾談等合適的簡單活動，也可能帶來放鬆。'],
  ['所有事情都要由自己控制','專注於自己能控制的事','遇到自己無法改變的事情，哪個想法較有幫助？','把力氣放在自己可以影響的事情，並接納無法控制的部分。'],
  ['不斷擔心就能解決問題','可以將擔心化為行動','對準備中的活動感到擔心，可以怎樣看待？','把具體的擔心轉化成可行的小步驟，比反覆擔心更有助行動。'],
  ['只有放假時才能放鬆','每天都可安排放鬆時間','平日事情不少，應否留一些時間給自己？','在日常生活中安排短暫休息，也是照顧自己的一種方法。'],
  ['別人的要求一定要答應','有需要時可以婉拒','手頭工作已經很多，別人再提出要求時，哪句較合適？','可以誠實表達自己的能力和界線，必要時協商或婉拒。'],
  ['別人的減壓方法一定適合自己','尋找適合自己的減壓方法','朋友介紹一個減壓方法，但你不太適應，應怎樣看待？','每個人的喜好和需要不同，可以嘗試其他合適而安全的方法。']
 ],
 social:[
  ['朋友越多就一定越快樂','關係質素同樣重要','建立人際關係時，以下哪句較合適？','有質素的互動、信任與支持，同樣是人際關係的重要部分。'],
  ['意見不同就是不尊重','不同意見也可互相尊重','與朋友意見不一致時，哪個觀念較有幫助？','保持尊重和聆聽，不一定要同意所有意見。'],
  ['年紀大就不能結識新朋友','任何年齡都可建立友誼','退休後想認識新朋友，以下哪個想法較合適？','不同人生階段都可以透過合適的活動和互動建立新關係。'],
  ['親友應該知道我的需要','可以主動表達自己的需要','希望親友提供支援時，以下哪個做法較合適？','他人不一定知道我們的需要，清楚表達可以幫助彼此理解。'],
  ['關心別人就要替他作決定','關心也要尊重他人的選擇','朋友正面對一個重要決定，我們可以怎樣支持他？','可以提供資訊及聆聽，並尊重對方作選擇的權利。'],
  ['朋友之間不能有秘密','每個人都有私隱和界線','朋友暫時不想分享某件私事，應怎樣看待？','親密關係中仍可保留私隱，分享多少應由本人決定。'],
  ['拒絕朋友就是不重視友誼','好朋友也可以互相尊重界線','朋友提出一項你未能做到的要求，哪句較合適？','坦誠表達能力和界線，亦可以是維繫健康友誼的一部分。'],
  ['發生爭執就要結束友誼','冷靜後可以嘗試溝通','與重視的朋友發生爭執，以下哪個觀念較合適？','若情況合適而安全，可以先冷靜，再嘗試理解對方及溝通。'],
  ['不見面就不能維持關係','電話也可以維繫感情','朋友搬到較遠的地方，以下哪句較合適？','見面以外，也可透過電話、訊息等方式保持聯繫。'],
  ['感到孤單代表沒有人關心','孤單不代表沒有人關心','感到孤單時，哪個想法較有幫助？','孤單是一種感受，不等於沒有支持；可以按需要尋找合適的人際聯繫。']
 ],
 habit:[
  ['年紀大就不用學習新事物','終身學習能豐富生活','想嘗試一項未學過的興趣，以下哪句較合適？','學習不受年齡限制，可以按興趣和能力探索新事物。'],
  ['退休後不需要安排生活','建立日常生活節奏','退休後時間安排改變，哪個做法較有幫助？','建立適合自己的日常節奏，有助安排活動、休息和社交。'],
  ['健康習慣一定要一次改好','從小改變開始','希望建立新的生活習慣時，以下哪句較合適？','從可做到的小改變開始，逐步建立適合自己的習慣。'],
  ['培養興趣是浪費時間','興趣可以增添生活樂趣','在空閒時間參與自己喜歡的活動，哪個觀念較合適？','有興趣的活動可以讓生活更豐富，亦是照顧自己的方式。'],
  ['每天都要過得非常忙碌','忙碌與休息需要平衡','安排一整天的活動時，以下哪句較合適？','活動與休息都重要，可以按自身需要安排生活。'],
  ['偶爾中斷好習慣就算失敗','可以重新開始建立習慣','原本的生活習慣偶爾中斷，應怎樣看待？','偶爾遇到變化不等於失敗，可以重新開始並調整步伐。'],
  ['只有完成大目標才值得開心','小小成就也值得欣賞','今天完成了一件小事，哪個想法較合適？','每個適合自己的小進步都值得看見和肯定。'],
  ['有人陪伴才可以享受生活','獨處也可以有樂趣','有一些自己一個人的空閒時間，可以如何看待？','獨處時也可以選擇合適而喜歡的活動，享受自己的時間。'],
  ['照顧別人比照顧自己更重要','照顧別人也要照顧自己','經常照顧家庭成員的人，以下哪個觀念較合適？','照顧他人時也要留意自己的感受、休息和支援需要。'],
  ['每天的生活只能一成不變','可以嘗試不同的生活活動','想令日常生活多一點新鮮感，以下哪句較合適？','可按能力與興趣嘗試新的安全活動，也可保留熟悉的習慣。']
 ],
 mental:[
  ['精神健康只是年輕人的事','任何年齡都需要照顧精神健康','精神健康與年齡有甚麼關係？','每個人生階段都值得照顧感受、人際關係及身心需要。'],
  ['精神健康困擾是一件羞恥的事','精神健康困擾不值得被歧視','有人正面對精神健康困擾，以下哪句較合適？','困擾不代表個人的價值；每個人都值得被理解和尊重。'],
  ['情緒困擾的人不能貢獻社區','每個人都有自己的能力和價值','如何看待正經歷情緒困擾的社區成員？','不應單憑困擾否定一個人的能力、價值或參與機會。'],
  ['接受情緒支援代表沒有能力','主動尋求支援是一種自我關懷','遇到難以獨自應對的情況，怎樣看待尋求支援？','主動尋找合適的支援是照顧自己的方法，不代表能力不足。'],
  ['家人有情緒困擾就應隱瞞','可以尊重私隱並提供適當支援','家人遇到情緒困擾，我們應怎樣看待？','尊重本人私隱和意願，並在合適情況下提供關心與支援。'],
  ['外表開朗就不需要情緒支援','每個人都有機會需要支援','一位平日表現開朗的朋友，是否不需要別人關心？','外表不一定反映所有感受，每個人都可能需要適當支援。'],
  ['精神健康只需要個人努力','家庭及社區支援同樣重要','以下哪句較能理解精神健康與支援的關係？','除了個人努力，生活環境、人際關係和可獲得的支援亦很重要。'],
  ['一次情緒低落就代表患病','不應單憑一次情緒低落判斷','朋友有一次情緒低落，可以怎樣看待？','情緒變化可以是日常反應，不應根據單一次感受作診斷；有持續困擾可尋求合適支援。']
 ]
};
const EXTRA_HABITS={
 emotion:['留意感受','容許不完美','友善對待自己','分享感受','寫感恩日記','停一停再回應','欣賞小進步','聆聽內心需要'],
 stress:['安排放鬆時間','分辨優先次序','調整計劃','循序漸進','放下不能控制的事','表達需要','安排短暫休息','設定個人界線'],
 social:['主動聯絡','尊重他人選擇','表達感謝','互相理解','關心鄰里','分享喜悅','保持聯繫','尊重私隱'],
 habit:['培養興趣','日常步行','適時飲水','學習新事物','欣賞小成就','安排休息','享受獨處','參與社區活動'],
 mental:['主動求助','尊重私隱','接納差異','互相支持','保持聯繫','聆聽感受','認識社區資源','自我照顧']
};
const NEW_BANK={myths:[],habits:[],questions:[]};
for(const [theme,pairs] of Object.entries(NEW_PAIRS))for(const [wrong,right,q,explain] of pairs){
 NEW_BANK.myths.push({theme,text:wrong,explain,target:true},{theme,text:right,explain,target:false});
 NEW_BANK.questions.push({theme,q,a:wrong,b:right,correct:1,explain});
}
for(const [theme,labels] of Object.entries(EXTRA_HABITS))for(const text of labels)NEW_BANK.habits.push({theme,text});
for(const key of Object.keys(NEW_BANK))DEFAULT[key].push(...NEW_BANK[key]);
DEFAULT.bankVersion=BANK_VERSION;

const FAR_Z=.17, TRAVEL_SECONDS=6.5, COIN_REACH_Z=1-2*.14, MIN_ITEM_GAP=.16, MONSTER_ROW_GAP=.20; // Last two virtual road-depth cells.
const KEY='joy-rescue-settings-v1';
const PRESETS=[['easy','樂齡／入門'],['normal','普通'],['hard','挑戰']];
const num=(x,min,max,fallback)=>{x=Number(x);return Number.isFinite(x)?Math.min(max,Math.max(min,x)):fallback};
const str=(x,n)=>String(x??'').trim().slice(0,n);
const validTheme=x=>THEMES.some(t=>t.id===x)||x==='all'?x:'all';
const ASSETS={monster:'./assets/monsterleft.webp',monsterAlt:'./assets/monsterright.webp',coin:'./assets/coinv.webp',obstacle:'./assets/barricade.webp',reach:'./assets/heropunch.webp',run:['./assets/heroa.webp','./assets/heroc.webp','./assets/herob.webp','./assets/heroc.webp']};
const preloaded=[]; if(typeof Image!=='undefined')for(const src of [...ASSETS.run,ASSETS.reach,ASSETS.monster,ASSETS.monsterAlt,ASSETS.coin,ASSETS.obstacle,'./assets/streetwide.webp','./assets/streetportrait.webp']){const img=new Image();img.src=src;preloaded.push(img)}
const HEART_PATH='<svg viewBox="0 0 36 33" aria-hidden="true"><path d="M18 31C10 25 2 19 2 10 2 1 12-1 18 7 24-1 34 1 34 10c0 9-8 15-16 21Z"/></svg>';
function fullscreenActive(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
function syncFullscreen(){const active=fullscreenActive();document.body.classList.toggle('is-fullscreen',active);for(const id of ['runFullscreen','bossFullscreen','homeFullscreen','missionFullscreen']){const b=$(id);if(b){b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',active?'離開全螢幕':'切換全螢幕');b.title=active?'離開全螢幕':'切換全螢幕'}}}
function fullscreenNotice(){if(screen==='run'){const box=$('runToast');box.textContent='目前瀏覽器不支援原生全螢幕；遊戲已使用滿版模式。';box.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.classList.remove('show'),3500)}else if(screen==='boss'){if(!paused)pauseGame();$('modalBody').prepend(el('p','','此瀏覽器不支援原生全螢幕；遊戲仍可滿版顯示。'))}else{dialog('全螢幕模式','此瀏覽器不支援原生全螢幕。遊戲仍會使用滿版介面；手機建議轉橫畫面遊玩。',[['明白','primary',null]])}}
async function toggleFullscreen(){try{if(fullscreenActive()){const fn=document.exitFullscreen||document.webkitExitFullscreen;if(!fn){fullscreenNotice();return}await fn.call(document)}else{const root=document.documentElement;const fn=root?.requestFullscreen||root?.webkitRequestFullscreen;if(!fn){fullscreenNotice();return}await fn.call(root)}syncFullscreen()}catch{fullscreenNotice()}}
function landscape(){return window.innerWidth>window.innerHeight}
function geometry(){const portrait=!landscape();return{horizon:portrait?.23:.265,front:portrait?.965:.992,spread:portrait?.355:.362}}

function normalize(data){
 const c=clone(DEFAULT); if(!data||typeof data!=='object')return c;
 c.bankVersion=Number.isInteger(data.bankVersion)?data.bankVersion:1;
 for(const [k] of PRESETS){const p=data.presets?.[k];if(!p)continue;const d=c.presets[k];
  for(const [field,min,max] of [['duration',15,180],['speed',.55,1.7],['interval',.9,4],['monster',15,75],['decoy',0,65],['magnetKills',1,30],['magnetSeconds',2,20],['obstacle',0,45],['hp',60,200],['bossHp',100,1000],['damage',5,40],['bossDamage',50,250],['bossTime',0,60]])d[field]=num(p[field],min,max,d[field]);
  d.magnetKills=Math.round(d.magnetKills);d.magnetSeconds=Math.round(d.magnetSeconds);
  d.autoAttack=typeof p.autoAttack==='boolean'?p.autoAttack:d.autoAttack;
  d.monster=Math.min(d.monster,95-d.obstacle);
 }
 c.showFeedback=typeof data.showFeedback==='boolean'?data.showFeedback:true;
 c.largeText=!!data.largeText;
 if(Array.isArray(data.myths))c.myths=data.myths.slice(0,MAX_BANK_ENTRIES).map(m=>({theme:validTheme(m?.theme),text:str(m?.text,45),explain:str(m?.explain,180),target:m?.target!==false})).filter(m=>m.text&&m.explain);
 if(Array.isArray(data.habits))c.habits=data.habits.slice(0,MAX_BANK_ENTRIES).map(h=>({theme:validTheme(h?.theme),text:str(h?.text,24)})).filter(h=>h.text);
 if(Array.isArray(data.questions))c.questions=data.questions.slice(0,MAX_BANK_ENTRIES).map(q=>({theme:validTheme(q?.theme),q:str(q?.q,180),a:str(q?.a,100),b:str(q?.b,100),correct:+q?.correct===1?1:0,explain:str(q?.explain,220)})).filter(q=>q.q&&q.a&&q.b&&q.explain);
 return c;
}
function migrateBank(c){
 if(c.bankVersion>=BANK_VERSION)return c;
 for(const key of Object.keys(NEW_BANK)){
  const identity=x=>x.theme+'|'+(key==='questions'?x.q:x.text);
  const seen=new Set(c[key].map(identity));
  for(const entry of NEW_BANK[key])if(!seen.has(identity(entry))&&c[key].length<MAX_BANK_ENTRIES){c[key].push(clone(entry));seen.add(identity(entry))}
 }
 c.bankVersion=BANK_VERSION;return c
}
let config;try{
 const raw=JSON.parse(localStorage.getItem(KEY)||'null'),normalized=normalize(raw),needsUpgrade=normalized.bankVersion<BANK_VERSION;
 config=migrateBank(normalized);
 if(needsUpgrade){try{localStorage.setItem(KEY,JSON.stringify(config))}catch{}}
}catch{config=clone(DEFAULT)}
let selectedTheme='emotion', selectedPreset='normal', screen='home', draft=null, adminTab='general', adminFilter='*', editPreset='normal', settingsDirty=false;
let game=null, raf=0, lastTime=0, paused=false, countdownEnd=0, toastTimer=0, impactTimer=0, qInterval=0, qStarted=0, qRemaining=0, modalResume=null;
const pick=a=>a[Math.floor(Math.random()*a.length)];
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const themeObj=()=>THEMES.find(t=>t.id===selectedTheme);
function pool(list){const filtered=list.filter(x=>x.theme===selectedTheme||x.theme==='all');return filtered}
// Shuffled, no-replacement decks preserve difficulty's true/false split. On refill,
// put the recently shown entries after the other entries to prevent boundary repeats.
function drawFromDeck(key,candidates,identity,exclude=null){
 const distinct=[...new Map(candidates.map(x=>[identity(x),x])).values()];if(!distinct.length)return undefined;
 const signature=JSON.stringify(distinct.map(identity).sort());let deck=game.decks[key];
 if(!deck||deck.signature!==signature)deck=game.decks[key]={signature,queue:[],recent:[]};
 if(!deck.queue.length){
  const fresh=shuffle(distinct),avoid=new Set(deck.recent.slice(-Math.min(3,distinct.length-1)));
  // slice(-0) is deliberately avoided for a one-item custom bank.
  deck.queue=distinct.length>1?[...fresh.filter(x=>!avoid.has(identity(x))),...fresh.filter(x=>avoid.has(identity(x)))]:fresh;
 }
 let i=0;if(exclude!==null&&deck.queue.length>1){const available=deck.queue.findIndex(x=>identity(x)!==exclude);if(available>=0)i=available}
 const chosen=deck.queue.splice(i,1)[0];deck.recent.push(identity(chosen));if(deck.recent.length>3)deck.recent.shift();return chosen
}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function show(id){document.querySelectorAll('.screen').forEach(e=>e.classList.toggle('hidden',e.id!==id));screen=id;window.scrollTo(0,0);document.body.classList.toggle('large-text',config.largeText);}
function showHome(){stopRun();stopQuestion();paused=false;show('home')}
function showMission(){show('mission');renderMission()}
function renderMission(){
 const themes=$('themeList'),presets=$('presetList');
 if(!themes.children.length){
  for(const t of THEMES){const b=el('button','theme mission-card');b.type='button';b.dataset.theme=t.id;b.title=t.desc;
   const art=el('span','mission-card-art');art.setAttribute('aria-hidden','true');b.append(art,el('b','mission-card-name',t.name));
   b.onclick=()=>{selectedTheme=t.id;updateMissionSelection()};themes.append(b)}
 }
 if(!presets.children.length){
  const labels={easy:'簡單',normal:'普通',hard:'困難'};
  for(const [k] of PRESETS){const b=el('button','preset mission-preset',labels[k]);b.type='button';b.dataset.preset=k;b.onclick=()=>{selectedPreset=k;updateMissionSelection()};presets.append(b)}
 }
 updateMissionSelection()
}
function updateMissionSelection(){
 for(const b of $('themeList').children){const active=b.dataset.theme===selectedTheme;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))}
 for(const b of $('presetList').children){const active=b.dataset.preset===selectedPreset;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))}
 const p=config.presets[selectedPreset];$('difficultyNote').textContent=p.duration+'秒跑酷・魔王 '+p.bossHp+' HP・'+(p.autoAttack?'輔助雷射':'手動雷射')+'・'+(p.bossTime?p.bossTime+'秒答題':'答題不限時');
}
function dialog(title,body,actions){
 $('modalTitle').textContent=title;$('modalBody').replaceChildren();if(typeof body==='string')$('modalBody').append(el('p','',body));else $('modalBody').append(body);
 $('modalActions').replaceChildren();for(const [label,cls,handler] of actions){const b=el('button',cls,label);b.onclick=()=>{closeDialog();handler?.()};$('modalActions').append(b)}$('modal').classList.remove('hidden');$('modalActions').querySelector('button')?.focus()
}
function closeDialog(){$('modal').classList.add('hidden')}
function instructions(){const d=el('div');for(const t of ['電腦：← → 或 A / D 換線；Space 發射雷射。','手機橫向：與原版本相同，左下角方向鍵換線、右下角雷射鍵射擊，也可左右掃動畫面。手機直向：在全畫面任何非功能按鈕區域左右拖曳，即時控制換線；輕點底部中央閃電鍵射擊，右側愛心回血。即使從閃電鍵開始拖曳，也只會移動、不會觸發手動射擊。右上角可切換全螢幕。','看清遠方三條跑道的文字：只射擊錯誤迷思，擊中即變成金幣；射中正確觀念會扣血。正確觀念怪獸不可射擊；保持同一跑道安全通過，即可獲得 1 枚金幣。','怪獸及其轉換金幣的跑道會保留安全空間，不會有路障或另一隻怪獸阻擋。','同線金幣到達前方兩格時，超人會伸手自動收取。毋須等到碰撞，可立即換線。','每擊破指定數量的迷思怪獸，磁力自動啟動並吸收三條跑道上的金幣。','每 3 枚金幣可回復 25 HP，Boss 戰亦可用來強化一次答對後的攻擊。','Boss 每題二選一：←／A 選左方 A，→／B 選右方 B，亦可直接點擊選項。答對攻擊魔王，答錯魔王反擊。','怪獸、習慣金幣及 Boss 題目各自洗牌；同類題目抽完才重新抽取，減少重複。'])d.append(el('p','',t));dialog('操作方法',d,[['明白','primary',null]])}
function stopRun(){resetPortraitGesture();cancelAnimationFrame(raf);raf=0;clearTimeout(toastTimer);clearTimeout(impactTimer);$('coinFlightLayer').replaceChildren();if(game)game.flights=[]}
function stopQuestion(){clearInterval(qInterval);qInterval=0}
function start(){
 if(!pool(config.myths).some(m=>m.target!==false)||!pool(config.habits).length||!pool(config.questions).length){dialog('題庫未完成','請先在管理員設定為所選主題加入至少一隻迷思怪獸、一種習慣金幣及一條 Boss 題目，或將題目設定為所有任務。',[['管理員設定','primary',openAdmin]]);return}
 stopRun();stopQuestion();closeDialog();let p=clone(config.presets[selectedPreset]);game={p,theme:themeObj(),hp:p.hp,maxHp:p.hp,score:0,coins:0,energy:0,magnetCharge:0,magnetUntil:0,magnetActivations:0,magnetCoins:0,reachUntil:0,flights:[],kills:0,missed:0,obstacles:0,answers:0,correct:0,streak:0,bestStreak:0,learn:[],elapsed:0,spawnAt:p.interval*1.1,lane:1,objects:[],nextId:1,wrongShots:0,attackCooldown:0,boost:false,bossHp:p.bossHp,bossMax:p.bossHp,questionNo:0,decks:Object.create(null),locked:false,finished:false};paused=false;lastTime=0;
 $('objects').replaceChildren();$('laserLayer').replaceChildren();$('runToast').classList.remove('show');$('hero').classList.remove('strike','hurt','magnet-active');$('coinFlightLayer').replaceChildren();$('runTheme').textContent=game.theme.name;show('run');updateHero();updateHUD();spawnOpeningWave();updatePreview();animateRunner(0);drawMotion(0);countdownEnd=performance.now()+2600;$('countdown').classList.remove('hidden');$('countdown').textContent='3';raf=requestAnimationFrame(loop)
}
function updateHUD(){const h=game.hp/game.maxHp, hearts=Math.ceil(h*3);if(game.hudHearts!==hearts){$('lives').innerHTML=Array.from({length:3},(_,i)=>HEART_PATH.replace('<svg ',i>=hearts?'<svg class="empty" ':'<svg ')).join('');game.hudHearts=hearts}
 $('healthText').textContent='HP '+Math.ceil(game.hp)+'/'+game.maxHp;$('runHealthBar').style.width=Math.max(0,h*100)+'%';$('coinCount').textContent=game.coins;$('timer').textContent=Math.max(0,Math.ceil(game.p.duration-game.elapsed));$('energyNum').textContent=game.energy;$('energyFill').style.height=Math.min(100,game.energy/9*100)+'%';$('runScore').textContent=game.score;$('runProgress').style.width=Math.min(100,game.elapsed/game.p.duration*100)+'%';$('streak').textContent=game.streak>1?'連擊 ×'+game.streak:'';$('healRunBtn').disabled=game.energy<3||game.hp>=game.maxHp;$('portraitHealBtn').disabled=$('healRunBtn').disabled;updateMagnetHUD()}
function updateHero(){const g=geometry();$('hero').style.left=(50+(game.lane-1)*g.spread*100)+'%'}
function animateRunner(t){if(!game)return;const frame=t<game.reachUntil?ASSETS.reach:ASSETS.run[Math.floor(t*11*game.p.speed)%ASSETS.run.length];if(game.frame!==frame){$('heroSprite').src=frame;game.frame=frame}const bob=Math.sin(t*Math.PI*11*game.p.speed)*Math.min(5,window.innerHeight*.006||3);$('hero').style.setProperty('--stride-bob',bob.toFixed(2)+'px')}
const raySpecs=Array.from({length:36},(_,i)=>{const side=i%2?1:-1;const a=(i*.61803398875)%1;const b=(i*.41421356237)%1;return{side,offset:(i*.2718281828)%1,ex:side<0?-.16+a*.37:1.16-a*.37,ey:.65+b*.63,life:.12+b*.15,width:.0015+a*.0035,opacity:.35+b*.45}});
const sideRays=Array.from({length:16},(_,i)=>({side:i%2?1:-1,offset:(i*.383)%1,ex:i%2?1.13:-.13,ey:.04+((i*.631)%1)*.72,life:.08+((i*.23)%1)*.16,width:.0016,opacity:.45}));
let motionSize={width:0,height:0,dpr:0},canvasCtx=null;
function drawMotion(t){if(!game)return;const canvas=$('speedCanvas');if(!canvas?.getContext)return;const rect=canvas.getBoundingClientRect();const w=rect.width,h=rect.height;if(!w||!h)return;const dpr=Math.min(1.7,window.devicePixelRatio||1);if(w!==motionSize.width||h!==motionSize.height||dpr!==motionSize.dpr){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);motionSize={width:w,height:h,dpr};canvasCtx=canvas.getContext('2d',{alpha:true});if(canvasCtx)canvasCtx.setTransform(dpr,0,0,dpr,0,0)}const c=canvasCtx;if(!c)return;c.clearRect(0,0,w,h);
 const speed=game.p.speed,g=geometry(),vx=w*.5,vy=h*g.horizon;
 for(const r of [...raySpecs,...sideRays]){const phase=(r.offset+t*speed*(r.ey>.64?.82:.51))%1;const end=.29+phase*.89,start=Math.max(.17,end-r.life*(.5+end));const x1=vx+(w*r.ex-vx)*start,y1=vy+(h*r.ey-vy)*start,x2=vx+(w*r.ex-vx)*end,y2=vy+(h*r.ey-vy)*end;const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,half=(Math.min(w,h)*r.width)*(.5+phase*1.9);const nx=-dy/L*half,ny=dx/L*half;c.fillStyle='rgba(255,237,190,'+(r.opacity*Math.sin(Math.PI*phase)).toFixed(3)+')';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2+nx,y2+ny);c.lineTo(x2-nx,y2-ny);c.closePath();c.fill()}
 // Repeating thin asphalt glints projected towards the player; roads and rails stay sharp.
 for(let i=0;i<12;i++){const phase=(i*.083+t*speed*.74)%1,d=phase*phase,side=i%2?1:-1;const cx=vx+side*w*(.20+.1*((i*.438)%1))*d,cy=vy+(h-vy)*d;const len=h*(.006+.04*d);c.strokeStyle='rgba(255,201,151,'+(.08+.26*d).toFixed(2)+')';c.lineWidth=.8+d*2;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+side*len*.45,cy+len);c.stroke()}
 // Small cream contact-dust puffs behind the superhero's stride.
 const footX=w*(.5+(game.lane-1)*g.spread),footY=h*g.front;
 for(let i=0;i<7;i++){const ph=(t*speed*2.5+i/7)%1;const x=footX-(.045+.075*ph)*w+(i%2?1:-1)*w*.009;const y=footY-h*.024+h*.05*ph;const r=Math.min(w,h)*(.008+.025*ph);c.globalAlpha=.40*(1-ph);c.fillStyle='#ffedce';c.beginPath();c.ellipse(x,y,r*1.4,r*.65,-.25,0,Math.PI*2);c.fill();c.globalAlpha=1}
 // The edge buildings continuously advance outward and fade through a new depth cycle.
 const phase=(t*speed*.62)%1;const pulse=1.005+phase*.105;$('runStage').style.setProperty('--city-zoom',pulse.toFixed(4));$('runStage').style.setProperty('--city-fade',(.49*Math.sin(Math.PI*phase)).toFixed(3));
}
function move(delta){if(screen!=='run'||paused||!game||performance.now()<countdownEnd)return;game.lane=Math.max(0,Math.min(2,game.lane+delta));updateHero();collectAvailableCoins();updatePreview();updateHUD()}
function remember(title,explain){if(!game.learn.some(x=>x.title===title))game.learn.push({title,explain})}
function toast(t,priority=false){if(!config.showFeedback)return;if(!priority&&game?.toastPriorityUntil>game.elapsed)return;if(priority&&game)game.toastPriorityUntil=game.elapsed+1.6;$('runToast').textContent=t;$('runToast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('runToast').classList.remove('show'),2600)}
function impact(t){const e=$('impact');e.style.left=(50+(game.lane-1)*geometry().spread*70)+'%';e.textContent=t;e.classList.remove('flash');void e.offsetWidth;e.classList.add('flash');clearTimeout(impactTimer);impactTimer=setTimeout(()=>e.classList.remove('flash'),630)}
function nearestMonster(lane=game.lane){return game.objects.filter(o=>!o.done&&o.type==='monster'&&o.lane===lane&&o.z>=FAR_Z-.001&&o.z<1.06).sort((a,b)=>b.z-a.z)[0]}
function beam(layer,stage,from,to,enemy=false){
 const bounds=stage.getBoundingClientRect(), f=from.getBoundingClientRect(), target=to?.getBoundingClientRect();
 const x=f.left+f.width*.5-bounds.left,y=f.top+f.height*.23-bounds.top;
 const tx=target?target.left+target.width*.5-bounds.left:bounds.width*(.5+(game.lane-1)*.075),ty=target?target.top+target.height*.47-bounds.top:bounds.height*geometry().horizon;
 const dx=tx-x,dy=ty-y;const ray=el('div','laser-beam'+(enemy?' enemy':''));ray.style.left=x+'px';ray.style.top=y+'px';ray.style.width=Math.hypot(dx,dy)+'px';ray.style.transform='rotate('+Math.atan2(dy,dx)+'rad)';const spark=el('div','laser-spark'+(enemy?' enemy':''));spark.style.left=tx+'px';spark.style.top=ty+'px';layer.append(ray,spark);setTimeout(()=>{ray.remove();spark.remove()},470)
}
function attack(){if(screen!=='run'||!game||paused||game.hp<=0||performance.now()<countdownEnd||game.elapsed<game.attackCooldown)return;
 game.attackCooldown=game.elapsed+.5;const o=nearestMonster();beam($('laserLayer'),$('runStage'),$('heroSprite'),o?.node);
 if(o){if(o.data.target!==false)convertMonster(o);else{game.wrongShots++;remember(o.data.text,o.data.explain);remove(o);hurt(game.p.damage);toast('誤擊正確觀念！'+o.data.explain,true)}}if(game.hp>0)collectAvailableCoins();updatePreview();updateHUD()
}
function monsterData(wantTarget,exclude=null){
 const list=pool(config.myths);let candidates=list.filter(m=>(m.target!==false)===wantTarget);
 if(!candidates.length&&!wantTarget)candidates=pool(DEFAULT.myths).filter(m=>m.target===false);
 if(!candidates.length)candidates=list;
 return drawFromDeck(wantTarget?'myths-negative':'myths-positive',candidates,m=>m.text,exclude?.text??null)
}
function coinContents(o,data=null){o.type='coin';o.data=data??drawFromDeck('habits',pool(config.habits),h=>h.text);o.node.className='item coin'+(o.converted?' converted':'');const img=el('img');img.src=ASSETS.coin;img.alt='';o.node.replaceChildren(img,el('span','coin-label',o.data.text))}
function spawn(type,lane,z=FAR_Z,variant=null,exclude=null,wantTarget=null){
 const node=el('div','item '+type);const o={type,lane,z,node,done:false,id:game.nextId++};
 if(type==='monster'){o.data=monsterData(wantTarget??(Math.random()*100>=game.p.decoy),exclude);o.variant=variant??(Math.random()<.5?0:1);if(o.variant)node.classList.add('alt');let img=el('img');img.src=o.variant?ASSETS.monsterAlt:ASSETS.monster;img.alt='觀念怪獸';const sign=el('div','monster-sign',o.data.text);const length=[...o.data.text].length;const factor=length>35?.48:length>27?.58:length>19?.69:length>13?.83:1;sign.style.setProperty('--label-scale',factor);node.append(img,sign)}
 if(type==='coin')coinContents(o);
 if(type==='obstacle'){let img=el('img');img.src=ASSETS.obstacle;img.alt='街道路障';node.append(img)}
 $('objects').append(node);game.objects.push(o);place(o);return o
}
// Reserve each monster's lane until the monster or its earned coin clears.
function canSpawn(type,lane,z=FAR_Z){
 const live=game.objects.filter(o=>!o.done), same=live.filter(o=>o.lane===lane);
 if(same.some(o=>Math.abs(o.z-z)<MIN_ITEM_GAP))return false;
 const protectedObject=o=>o.type==='monster'||(o.type==='coin'&&o.converted===true);
 if(type==='monster'){
  if(same.some(o=>protectedObject(o)||o.type==='obstacle'))return false;
  // Stagger monsters between lanes, so a mixed-belief row cannot form.
  if(live.some(o=>o.type==='monster'&&Math.abs(o.z-z)<MONSTER_ROW_GAP))return false;
 }
 if(type==='obstacle'&&same.some(protectedObject))return false;
 return true
}
function spawnSafe(type,lane,z=FAR_Z,variant=null,exclude=null,wantTarget=null){
 return canSpawn(type,lane,z)?spawn(type,lane,z,variant,exclude,wantTarget):null
}
function spawnOpeningWave(){
 const sides=shuffle([0,2]);spawnSafe('monster',sides[0],.24,0);spawnSafe('coin',1,.24);spawnSafe('coin',sides[1],.24)
}
function spawnWave(){
 const p=game.p,lanes=shuffle([0,1,2]), used=new Set();
 const add=type=>{const lane=lanes.find(l=>!used.has(l)&&canSpawn(type,l));if(lane===undefined)return null;
  const o=spawnSafe(type,lane);if(o)used.add(lane);return o};
 const seed=Math.random()*100,type=seed<p.monster?'monster':seed<p.monster+p.obstacle?'obstacle':'coin';
 // If a requested object would obstruct a protected lane, use a coin only in a clear slot.
 const first=add(type)||add('coin');if(!first)return;
 if(first.type!=='coin')add('coin');
 else if(Math.random()<.42)add('monster');
 // Never place a second monster across the same wave.
 if(first.type!=='obstacle'&&Math.random()<.18)add('coin')
}
function place(o){const z=Math.max(FAR_Z,Math.min(1.07,o.z)),g=geometry();const depth=Math.pow(z,1.18);const x=50+(o.lane-1)*g.spread*100*depth;const y=(g.horizon+(g.front-g.horizon)*depth)*100;const scale=.045+1.09*Math.pow(z,1.12);o.node.style.left=x+'%';o.node.style.top=y+'%';o.node.style.transform='translate(-50%,-100%) scale('+scale.toFixed(4)+')';o.node.style.opacity='1';o.node.style.zIndex=String(Math.round(z*100))}
function updatePreview(){if(!game)return;for(let l=0;l<3;l++){const card=$('preview'+l);const o=game.objects.filter(o=>!o.done&&o.lane===l).sort((a,b)=>b.z-a.z)[0];const value=o?(o.type==='monster'?o.data.text:o.type==='coin'?'金幣 · '+o.data.text:'街道路障'):'—';const t=card.querySelector('span');if(t.textContent!==value)t.textContent=value;card.classList.toggle('selected',l===game.lane)}}
function remove(o){o.done=true;o.node.remove()}
function magnetActive(){return !!game&&game.elapsed<game.magnetUntil}
function updateMagnetHUD(){const active=magnetActive(), charge=game.magnetCharge, max=game.p.magnetKills, seconds=Math.max(0,game.magnetUntil-game.elapsed);
 const status=active?'吸收中 · '+Math.ceil(seconds)+'秒':charge+'/'+max;const label=$('magnetStatus');if(label.textContent!==status)label.textContent=status;
 const detail=$('magnetNext');const next=active?'下次充能 '+charge+'/'+max:'擊破迷思充能';if(detail.textContent!==next)detail.textContent=next;
 $('magnetFill').style.width=(active?seconds/game.p.magnetSeconds:charge/max)*100+'%';
 $('magnetHud').classList.toggle('active',active);$('hero').classList.toggle('magnet-active',active)
}
function activateMagnetIfReady(){if(magnetActive()||game.magnetCharge<game.p.magnetKills)return false;
 game.magnetCharge=0;game.magnetUntil=game.elapsed+game.p.magnetSeconds;game.magnetActivations++;updateMagnetHUD();return true
}
function chargeMagnet(){game.magnetCharge=Math.min(game.p.magnetKills,game.magnetCharge+1);return activateMagnetIfReady()}
function flyCoin(o,magnetic){const stage=$('runStage').getBoundingClientRect(), source=o.node.getBoundingClientRect();
 if(!stage.width||!stage.height)return;
 const image=el('img','coin-flight'+(magnetic?' magnetic':''));image.src=ASSETS.coin;image.alt='';const sx=(source.left+source.width*.5-stage.left)/stage.width,sy=(source.top+source.height*.44-stage.top)/stage.height;
 const startSize=Math.max(17,Math.min(100,source.width*.68));image.style.width=startSize+'px';image.style.left=sx*100+'%';image.style.top=sy*100+'%';$('coinFlightLayer').append(image);
 game.flights.push({node:image,x:sx,y:sy,born:game.elapsed,duration:magnetic?.62:.36,magnetic})
}
function updateCoinFlights(){if(!game.flights.length)return;const stage=$('runStage').getBoundingClientRect(), rect=$('heroSprite').getBoundingClientRect();
 if(!stage.width||!stage.height)return;
 const w=Math.min(rect.width,rect.height*724/543),h=w*543/724, left=rect.left+(rect.width-w)*.5,top=rect.top+rect.height-h;
 const remaining=[];for(const f of game.flights){const t=Math.min(1,Math.max(0,(game.elapsed-f.born)/f.duration));if(t>=1){f.node.remove();continue}
  const tx=(left+w*(f.magnetic?.64:.88)-stage.left)/stage.width,ty=(top+h*(f.magnetic?.43:.18)-stage.top)/stage.height;
  const smooth=1-Math.pow(1-t,2);const arc=Math.sin(t*Math.PI)*(f.magnetic?.06:.035);
  f.node.style.left=(f.x+(tx-f.x)*smooth)*100+'%';f.node.style.top=(f.y+(ty-f.y)*smooth-arc)*100+'%';
  f.node.style.transform='translate(-50%,-50%) scale('+(1-.55*t)+') rotate('+(t*110)+'deg)';f.node.style.opacity=String(1-Math.max(0,(t-.78)/.22));remaining.push(f)
 }game.flights=remaining
}
function collectCoin(o,magnetic=false,learnHabit=true){if(o.done||o.type!=='coin')return false;
 flyCoin(o,magnetic);remove(o);game.coins++;game.energy++;game.score+=20;if(magnetic)game.magnetCoins++;game.reachUntil=Math.max(game.reachUntil,game.elapsed+.35);
 if(learnHabit)remember('正確習慣：'+o.data.text,'在日常生活中嘗試建立適合自己的健康習慣。');return true
}
function collectAvailableCoins(){if(!game||game.hp<=0)return 0;activateMagnetIfReady();const active=magnetActive();let count=0, last='';
 for(const o of game.objects){if(o.done||o.type!=='coin')continue;if(active||(o.lane===game.lane&&o.z>=COIN_REACH_Z)){last=o.data.text;if(collectCoin(o,active))count++}}
 if(count){animateRunner(game.elapsed);if(!(game.toastPriorityUntil>game.elapsed))impact('+'+count*20+(active?' 磁力':''));
  toast(active?'磁力吸收 '+count+' 枚金幣！':(count===1?'正確習慣：'+last+' +1 能量':'收集 '+count+' 枚金幣！'));updateHUD()}
 return count
}
function convertMonster(o){if(o.done)return;const myth=o.data;o.converted=true;coinContents(o);place(o);game.kills++;game.streak++;game.bestStreak=Math.max(game.bestStreak,game.streak);game.score+=100+Math.min(50,(game.streak-1)*10);remember(myth.text,myth.explain);
 const activated=chargeMagnet();toast((activated?'磁力啟動！':'迷思變成金幣！')+myth.explain,true);impact(activated?'磁力啟動！':'迷思擊破！+100');updateHUD()
}
function hurt(n){game.hp=Math.max(0,game.hp-n);game.streak=0;$('hero').classList.remove('hurt');void $('hero').offsetWidth;$('hero').classList.add('hurt');impact('−'+n+' HP');updateHUD()}
function rewardSafeBelief(o){
 if(o.done||o.type!=='monster'||o.data.target!==false)return false;
 const belief=o.data;remember(belief.text,belief.explain);o.converted=true;coinContents(o,{theme:belief.theme,text:belief.text});place(o);
 if(!collectCoin(o,false,false))return false;
 animateRunner(game.elapsed);impact('正確觀念 +20');toast('正確觀念！安全通過 +1 金幣。'+belief.explain,true);updateHUD();return true
}
function collide(o){if(o.done)return;if(o.lane===game.lane){if(o.type==='monster'){if(o.data.target!==false){game.missed++;remember(o.data.text,o.data.explain);toast('小心迷思！'+o.data.explain,true);hurt(game.p.damage)}else{rewardSafeBelief(o);return}}else if(o.type==='coin'){collectCoin(o,magnetActive());return}else{game.obstacles++;hurt(game.p.damage);toast('小心障礙物！左右移動避開。')}}remove(o);updateHUD()}
function loop(t){
 if(screen!=='run'||!game||game.finished)return;if(paused){lastTime=t;raf=requestAnimationFrame(loop);return}
 if(t<countdownEnd){drawMotion(0);$('countdown').textContent=Math.max(1,Math.ceil((countdownEnd-t)/1000));lastTime=t;raf=requestAnimationFrame(loop);return}
 $('countdown').classList.add('hidden');if(!lastTime)lastTime=t;const dt=Math.min(.05,(t-lastTime)/1000);lastTime=t;game.elapsed+=dt;animateRunner(game.elapsed);drawMotion(game.elapsed);
 if(game.elapsed>=game.spawnAt&&game.elapsed<game.p.duration-(1-FAR_Z)*TRAVEL_SECONDS/game.p.speed){spawnWave();game.spawnAt=game.elapsed+game.p.interval}
 if(game.p.autoAttack){const o=nearestMonster();if(o&&o.data.target!==false&&o.z>=.55)attack()}
 for(const o of game.objects){if(o.done)continue;o.z+=dt*game.p.speed/TRAVEL_SECONDS;place(o)}
 collectAvailableCoins();for(const o of game.objects){if(!o.done&&o.z>=1)collide(o)}updateCoinFlights();
 game.objects=game.objects.filter(o=>!o.done);updatePreview();updateHUD();
 if(game.hp<=0){finish(false,'跑酷未完成');return}
 if(game.elapsed>=game.p.duration){beginBoss();return}
 raf=requestAnimationFrame(loop)
}
function heal(){if(!game||paused||game.energy<3||game.hp>=game.maxHp||game.hp<=0)return;game.energy-=3;game.hp=Math.min(game.maxHp,game.hp+25);if(screen==='run'){toast('自我關懷！恢復 25 HP');updateHUD()}else{updateBossHUD();$('bossFeedback').textContent='自我關懷！恢復 25 HP。'}}
function pauseGame(){if(paused||!game||!['run','boss'].includes(screen))return;paused=true;const at=performance.now();if(screen==='boss'&&game.p.bossTime&&!game.locked){qRemaining=Math.max(0,qRemaining-(performance.now()-qStarted)/1000);stopQuestion()}dialog('任務暫停','準備好就繼續出擊！',[['返回首頁','outline',showHome],['繼續任務','primary',()=>{paused=false;if(screen==='run'){if(at<countdownEnd)countdownEnd+=performance.now()-at;lastTime=performance.now()}if(screen==='boss'&&!game.locked)startQTimer(qRemaining)}]])}
function beginBoss(){stopRun();for(const o of game.objects)remove(o);game.objects=[];$('bossLaserLayer').replaceChildren();$('bossName').textContent=game.theme.boss;show('boss');updateBossHUD();nextQuestion()}
function updateBossHUD(){const p=game.p;$('bossPlayerHp').textContent=Math.ceil(game.hp)+'/'+game.maxHp;$('bossPlayerBar').style.width=game.hp/game.maxHp*100+'%';$('bossHp').textContent=Math.ceil(game.bossHp)+'/'+game.bossMax;$('bossHpBar').style.width=Math.max(0,game.bossHp/game.bossMax*100)+'%';$('bossEnergy').textContent=game.energy;$('boostBtn').disabled=game.energy<3||game.boost||game.locked;$('boostBtn').textContent=game.boost?'⚡ 強化已啟動':'⚡ 強化攻擊（3能量）';$('healBossBtn').disabled=game.energy<3||game.hp>=game.maxHp||game.hp<=0||game.finished}
function startQTimer(seconds){stopQuestion();if(!game.p.bossTime||game.locked){$('qTimer').textContent=game.p.bossTime?'':'不限時';return}qRemaining=Math.max(0,seconds);qStarted=performance.now();if(qRemaining<=0){answer(-1);return}const update=()=>{if(paused||game.locked)return;const left=Math.max(0,qRemaining-(performance.now()-qStarted)/1000);$('qTimer').textContent=Math.ceil(left)+' 秒';if(left<=0)answer(-1)};update();qInterval=setInterval(update,100)}
function nextQuestion(){if(game.finished)return;if(game.bossHp<=0||game.hp<=0){finish(game.bossHp<=0);return}game.current=drawFromDeck('boss',pool(config.questions),q=>q.q);game.questionNo++;game.locked=false;game.choices=shuffle([{text:game.current.a,correct:game.current.correct===0},{text:game.current.b,correct:game.current.correct===1}]);$('qNumber').textContent='BOSS 題目 '+game.questionNo;$('question').textContent=game.current.q;$('options').replaceChildren();game.choices.forEach((c,i)=>{const b=el('button','answer');const copy=el('span','answer-copy');copy.append(el('span','answer-label',c.text),el('small','boss-keyhint',i===0?'← 方向鍵':'→ 方向鍵'));b.append(el('b','',i===0?'A':'B'),copy);b.setAttribute('aria-keyshortcuts',i===0?'ArrowLeft A 1':'ArrowRight B 2');b.title=i===0?'← / A / 1':'→ / B / 2';b.addEventListener('click',()=>answer(i));$('options').append(b)});$('bossFeedback').textContent='';$('bossFeedback').className='boss-feedback';$('nextBtn').classList.add('hidden');updateBossHUD();startQTimer(game.p.bossTime)}
function boost(){if(game.locked||game.energy<3||game.boost||paused)return;game.energy-=3;game.boost=true;updateBossHUD();$('bossFeedback').textContent='正能量蓄力！下一次答對，攻擊傷害提升 50%。'}
function answer(i){if(screen!=='boss'||paused||game.locked||game.finished)return;game.locked=true;stopQuestion();$('qTimer').textContent='';const good=i>=0&&game.choices[i].correct;game.answers++;const btns=[...$('options').children];btns.forEach((b,j)=>{b.disabled=true;if(game.choices[j].correct)b.classList.add('correct');else if(i===j)b.classList.add('wrong')});remember(game.current.q,game.current.explain);const art=good?$('bossArt'):$('bossHero');art.classList.remove('hit');void art.offsetWidth;art.classList.add('hit');beam($('bossLaserLayer'),$('bossStage'),good?$('bossHero'):$('bossArt'),good?$('bossArt'):$('bossHero'),!good);let headline,flash;
 if(good){game.correct++;let damage=Math.round(game.p.bossDamage*(game.boost?1.5:1));game.boost=false;game.bossHp=Math.max(0,game.bossHp-damage);game.score+=250;headline='答啱！魔王 −'+damage+' HP。';flash='必殺! −'+damage}
 else{game.hp=Math.max(0,game.hp-game.p.damage);headline=(i===-1?'時間到！':'答錯了！')+' 超人 −'+game.p.damage+' HP。';flash='反擊! −'+game.p.damage}
 $('bossFeedback').className='boss-feedback '+(good?'good':'bad');$('bossFeedback').textContent=headline+' '+game.current.explain;
 const e=$('bossImpact');e.textContent=flash;e.classList.remove('flash');void e.offsetWidth;e.classList.add('flash');updateBossHUD();$('nextBtn').textContent=game.bossHp<=0||game.hp<=0?'查看結算 ➜':'下一題 ➜';$('nextBtn').classList.remove('hidden')
}
function finish(win,reason){if(!game||game.finished)return;game.finished=true;stopRun();stopQuestion();show('result');$('resultTitle').textContent=win?'城市拯救成功！':'再接再厲！';$('resultSubtitle').textContent=win?'你成功擊破迷思，為城市帶來正能量。':(reason||'魔王暫時佔了上風')+'，每一次嘗試都是學習。';$('finalScore').textContent=game.score.toLocaleString('zh-HK');$('resultStats').replaceChildren();for(const [title,value] of [['迷思擊破',game.kills],['習慣金幣',game.coins],['誤擊正確觀念',game.wrongShots],['Boss 答對',game.correct+'/'+game.answers]]){const div=el('div','stat');div.append(el('b','',value),el('small','',title));$('resultStats').append(div)}
 $('learningList').replaceChildren();let lessons=game.learn.length?game.learn:[{title:'每種情緒都值得被理解',explain:'接納自己的感受，並在有需要時尋求支援。'}];for(const l of lessons){const div=el('div','learn-item');div.append(el('strong','',l.title),el('p','',l.explain));$('learningList').append(div)}
}
function openAdmin(){draft=clone(config);adminTab='general';adminFilter='*';editPreset=selectedPreset;settingsDirty=false;$('adminMessage').textContent='';show('admin');renderAdmin()}
function dirty(){settingsDirty=true;$('adminMessage').textContent='有未儲存的變更。'}
function field(label,input,help){const d=el('label','field');d.append(el('span','',label),input);if(help)d.append(el('small','',help));return d}
function inp(value,handler,{type='text',min,max,step,maxLength}={}){const x=el('input');x.type=type;x.value=value;if(min!==undefined)x.min=min;if(max!==undefined)x.max=max;if(step!==undefined)x.step=step;if(maxLength)x.maxLength=maxLength;x.oninput=()=>{handler(type==='number'?x.value:x.value);dirty()};return x}
function area(value,handler,maxLength){const x=el('textarea');x.value=value;x.maxLength=maxLength;x.oninput=()=>{handler(x.value);dirty()};return x}
function select(value,choices,handler,markDirty=true){const x=el('select');for(const [v,label] of choices){const opt=el('option','',label);opt.value=v;x.append(opt)}x.value=value;x.onchange=()=>{handler(x.value);if(markDirty)dirty()};return x}
function check(label,value,handler){const d=el('label','check');const x=el('input');x.type='checkbox';x.checked=value;x.onchange=()=>{handler(x.checked);dirty()};d.append(x,el('span','',label));return d}
function group(title){const s=el('section','admin-section');if(title)s.append(el('h2','',title));return s}
function renderAdmin(){for(const b of $('adminTabs').children)b.classList.toggle('active',b.dataset.tab===adminTab);const root=$('adminBody');root.replaceChildren();if(adminTab==='general'){
 const s=group('難度預設');const seg=el('div','presets');for(const [k,name] of PRESETS){const b=el('button','preset'+(editPreset===k?' active':''),name);b.onclick=()=>{editPreset=k;renderAdmin()};seg.append(b)}s.append(seg,el('p','muted','分別編輯三種難度；任務選擇頁可即時選擇已儲存的設定。'));root.append(s);
 const p=draft.presets[editPreset];const a=group('城市跑酷');const grid=el('div','field-grid');
 const n=(key,label,min,max,step,help)=>field(label,inp(p[key],v=>p[key]=v,{type:'number',min,max,step}),help);
 grid.append(n('duration','跑酷時間（秒）',15,180,1,'15–180 秒'),n('speed','奔跑速度倍率',.55,1.7,.05,'0.55–1.70'),n('interval','每波出現間隔（秒）',.9,4,.1,'間隔越短，出現越密集'),n('monster','迷思怪獸出現比例（%）',15,75,1),n('decoy','怪獸中正確觀念比例（%）',0,65,1,'射中正確觀念會扣血；同線安全通過可獲金幣'),n('obstacle','障礙物出現比例（%）',0,45,1,'怪獸或其轉換金幣佔用的跑道不會生成路障'),n('hp','超人最大生命值',60,200,5),n('damage','誤擊／碰撞／Boss 答錯扣血',5,40,5));grid.append(check('輔助雷射（只自動擊破錯誤迷思）',p.autoAttack,v=>p.autoAttack=v));a.append(grid);root.append(a);
 const m=group('金幣及磁力');const mg=el('div','field-grid');mg.append(n('magnetKills','磁力啟動所需擊破數',1,30,1,'每擊破一隻錯誤迷思增加 1 點；達標自動啟動'),n('magnetSeconds','磁力持續時間（秒）',2,20,1,'啟動時自動吸收三線所有金幣。'));m.append(mg,el('p','muted','同線金幣距離前方兩格時自動伸手收集；磁力能量獨立於回血及 Boss 強化能量。'));root.append(m);
 const b=group('Boss 決戰');const g=el('div','field-grid');g.append(n('bossHp','魔王生命值',100,1000,50),n('bossDamage','答對一題的攻擊傷害',50,250,10),n('bossTime','每題限時（秒）',0,60,1,'0 = 不設時限'));b.append(g);root.append(b);
 const c=group('輔助及教學');c.append(check('跑酷中顯示知識解說',draft.showFeedback,v=>draft.showFeedback=v),check('較大文字（題目及知識解說）',draft.largeText,v=>draft.largeText=v));root.append(c);
 return}
 const key=adminTab;const singular={myths:'迷思怪獸',habits:'習慣金幣',questions:'Boss 題目'}[key];
 root.append(el('p','muted entry-note',key==='myths'?'怪獸可載有錯誤迷思或正確觀念。只可射擊錯誤迷思；正確觀念不應射擊；沿同一跑道安全通過可獲 1 枚金幣。未新增正確觀念時會使用內置正確觀念。':key==='habits'?'金幣顯示正面的生活習慣；每枚提供 1 能量。':'每題必須有兩個選項和一個正確答案；戰鬥時選項位置會隨機。'));
 const choices=[['all','所有任務'],...THEMES.map(t=>[t.id,t.name])];
 const matching=draft[key].filter(item=>adminFilter==='*'||item.theme===adminFilter).length;
 const filter=group();filter.append(field('檢視主題（'+matching+'／'+draft[key].length+' 筆）',select(adminFilter,[['*','全部題目'],...choices],v=>{adminFilter=v;renderAdmin()},false)));root.append(filter);
 draft[key].forEach((item,i)=>{if(adminFilter!=='*'&&item.theme!==adminFilter)return;const s=group();const head=el('div','entry-head');head.append(el('b','',singular+' '+(i+1)));const rm=el('button','remove','刪除');rm.onclick=()=>{draft[key].splice(i,1);dirty();renderAdmin()};head.append(rm);s.append(head);const g=el('div','entry-grid');g.append(field('主題',select(item.theme,choices,v=>item.theme=v)));
 if(key==='myths'){g.append(field('怪獸文字（45字內）',inp(item.text,v=>item.text=v,{maxLength:45})));g.append(field('怪獸類型',select(item.target===false?'false':'true',[['true','應擊破：錯誤迷思'],['false','不應擊破：正確觀念']],v=>item.target=v==='true')));let d=field('知識解說',area(item.explain,v=>item.explain=v,180));d.classList.add('wide');g.append(d)}
 if(key==='habits')g.append(field('金幣文字（24字內）',inp(item.text,v=>item.text=v,{maxLength:24})));
 if(key==='questions'){let q=field('題目',area(item.q,v=>item.q=v,180));q.classList.add('wide');g.append(q,field('選項 A',area(item.a,v=>item.a=v,100)),field('選項 B',area(item.b,v=>item.b=v,100)),field('正確答案',select(String(item.correct),[['0','A'],['1','B']],v=>item.correct=+v)));let f=field('答案解說',area(item.explain,v=>item.explain=v,220));f.classList.add('wide');g.append(f)}
 s.append(g);root.append(s)});
 const add=el('button','outline add-entry','＋ 新增'+singular);add.onclick=()=>{if(draft[key].length>=MAX_BANK_ENTRIES){$('adminMessage').textContent='最多 '+MAX_BANK_ENTRIES+' 筆。';return}const t=adminFilter==='*'?selectedTheme:adminFilter;draft[key].push(key==='myths'?{theme:t,text:'',explain:'',target:true}:key==='habits'?{theme:t,text:''}:{theme:t,q:'',a:'',b:'',correct:0,explain:''});dirty();renderAdmin();root.lastElementChild?.scrollIntoView({block:'end'})};root.append(add)
}
function validateDraft(){const c=normalize(draft);for(const k of ['myths','habits','questions'])if(c[k].length!==draft[k].length||!c[k].length)return {error:'請填妥所有題庫欄位，並確保各題庫至少有一筆。'};for(const [k] of PRESETS){for(const f of Object.keys(c.presets[k]))if(f!=='autoAttack'&&(!String(draft.presets[k][f]).trim()||!Number.isFinite(+draft.presets[k][f])||+draft.presets[k][f]!==c.presets[k][f]))return{error:'難度設定超出允許範圍，或怪獸及障礙物比例合計超過 95%。'}}return{c}}
function saveConfig(){const r=validateDraft();if(r.error){$('adminMessage').textContent=r.error;return}config=r.c;draft=clone(config);settingsDirty=false;try{localStorage.setItem(KEY,JSON.stringify(config));$('adminMessage').textContent='設定已儲存！'}catch{$('adminMessage').textContent='本次設定已套用，但瀏覽器未能永久儲存。請匯出備份。'}renderAdmin()}
function exportConfig(){const r=validateDraft();if(r.error){$('adminMessage').textContent=r.error;return}const blob=new Blob([JSON.stringify(r.c,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=el('a');a.href=url;a.download='JoyRescue_Settings.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
async function importConfig(file){try{const parsed=JSON.parse(await file.text());if(!parsed.presets||!Array.isArray(parsed.myths)||!Array.isArray(parsed.habits)||!Array.isArray(parsed.questions))throw Error('invalid');const c=normalize(parsed);if(!c.myths.length||!c.habits.length||!c.questions.length||c.myths.length!==parsed.myths.length||c.habits.length!==parsed.habits.length||c.questions.length!==parsed.questions.length)throw Error('invalid');draft=migrateBank(c);dirty();renderAdmin();$('adminMessage').textContent='已匯入設定預覽，按「儲存設定」才會正式套用。'}catch{$('adminMessage').textContent='匯入失敗：請選擇本遊戲匯出的有效 JSON 設定檔。'}}
for(const id of ['homeFullscreen','missionFullscreen','runFullscreen','bossFullscreen'])$(id).onclick=toggleFullscreen;document.addEventListener('fullscreenchange',syncFullscreen);document.addEventListener('webkitfullscreenchange',syncFullscreen);$('homeStartBtn').onclick=showMission;$('missionBack').onclick=showHome;$('startBtn').onclick=start;$('helpBtn').onclick=instructions;$('settingsBtn').onclick=openAdmin;
$('leftBtn').onclick=()=>move(-1);$('rightBtn').onclick=()=>move(1);$('attackBtn').onclick=attack;$('healRunBtn').onclick=heal;$('portraitHealBtn').onclick=heal;$('pauseBtn').onclick=pauseGame;$('bossPause').onclick=pauseGame;$('healBossBtn').onclick=heal;$('boostBtn').onclick=boost;$('nextBtn').onclick=nextQuestion;
$('backHome').onclick=showHome;$('retryBtn').onclick=start;
$('adminBack').onclick=()=>{if(settingsDirty)dialog('尚未儲存','返回首頁會捨棄未儲存的變更。',[['繼續編輯','outline',null],['捨棄變更','primary',showHome]]);else showHome()};
$('adminTabs').onclick=e=>{const b=e.target.closest('button');if(b){adminTab=b.dataset.tab;renderAdmin()}};$('saveBtn').onclick=saveConfig;$('exportBtn').onclick=exportConfig;$('importBtn').onclick=()=>$('importFile').click();$('importFile').onchange=e=>{const file=e.target.files[0];if(file)importConfig(file);e.target.value=''};$('resetBtn').onclick=()=>dialog('回復預設？','修改中的題庫及設定將被預設內容取代，儲存後正式套用。',[['取消','outline',null],['回復預設','primary',()=>{draft=clone(DEFAULT);dirty();renderAdmin()}]]);
document.addEventListener('keydown',e=>{if(!$('modal').classList.contains('hidden'))return;if(['home','mission'].includes(screen)&&e.key==='F1'){e.preventDefault();instructions();return}if(screen==='mission'&&e.key==='Escape'){e.preventDefault();showHome();return}if(screen==='run'){if(['ArrowLeft','ArrowRight','a','d','A','D',' ','Escape'].includes(e.key))e.preventDefault();if(e.repeat&&e.key!==' ')return;if(['ArrowLeft','a','A'].includes(e.key))move(-1);if(['ArrowRight','d','D'].includes(e.key))move(1);if(e.key===' ')attack();if(e.key==='Escape')pauseGame()}else if(screen==='boss'){if(e.altKey||e.ctrlKey||e.metaKey)return;const key=e.key.toLowerCase();if(['arrowleft','arrowright','a','b','1','2','escape'].includes(key))e.preventDefault();if(e.repeat)return;if(['arrowleft','a','1'].includes(key))answer(0);else if(['arrowright','b','2'].includes(key))answer(1);else if(key==='escape')pauseGame()}});
// Portrait touch only: the whole running stage is a horizontal drag surface.
// Tapping the centered lightning button is the only portrait manual-fire gesture.
function portraitTouchMode(){return !!window.matchMedia?.('(orientation: portrait) and (any-pointer: coarse)')?.matches}
let portraitGesture=null,portraitPointerEndedAt=-Infinity;
const portraitStage=$('runStage'),portraitFireBtn=$('portraitFireBtn');
function portraitInputReady(){return portraitTouchMode()&&screen==='run'&&!!game&&!paused&&game.hp>0&&performance.now()>=countdownEnd}
function resetPortraitGesture(release=true){
 const previous=portraitGesture;portraitGesture=null;
 if(previous)portraitPointerEndedAt=performance.now();
 portraitFireBtn.classList.remove('pressed');
 if(previous&&release){try{if(portraitStage.hasPointerCapture(previous.id))portraitStage.releasePointerCapture(previous.id)}catch{}}
}
function beginPortraitGesture(e){
 const button=e.target.closest?.('button');
 // Keep pause, fullscreen and heal as normal touch buttons. The fire button
 // participates in the drag surface so a swipe starting there never fires.
 if(button&&button!==portraitFireBtn)return;
 e.stopPropagation();e.preventDefault();
 if(!portraitInputReady()||portraitGesture||e.isPrimary===false||e.button!==0)return;
 const fireTap=button===portraitFireBtn;
 portraitGesture={id:e.pointerId,fireTap,startX:e.clientX,startY:e.clientY,anchorX:e.clientX,dragged:false,cancelTap:false,
  step:Math.max(24,Math.min(34,(portraitStage.clientWidth||390)*.08))};
 if(fireTap)portraitFireBtn.classList.add('pressed');
 try{portraitStage.setPointerCapture(e.pointerId)}catch{}
}
function trackPortraitGesture(e){
 if(!portraitGesture||portraitGesture.id!==e.pointerId)return;
 e.stopPropagation();e.preventDefault();
 if(!portraitInputReady()){resetPortraitGesture();return}
 const g=portraitGesture,totalX=e.clientX-g.startX,totalY=e.clientY-g.startY;
 if(Math.abs(totalX)>12||Math.abs(totalY)>12){g.cancelTap=true;portraitFireBtn.classList.remove('pressed')}
 if(!g.dragged&&Math.abs(totalX)>=g.step&&Math.abs(totalX)>Math.abs(totalY)*1.12){g.dragged=true;g.cancelTap=true}
 if(!g.dragged)return;
 const dx=e.clientX-g.anchorX,steps=Math.floor(Math.abs(dx)/g.step);
 if(steps<1)return;
 const dir=Math.sign(dx);g.anchorX+=dir*steps*g.step;
 for(let n=0;n<Math.min(steps,2);n++)move(dir)
}
function endPortraitGesture(e){
 if(!portraitGesture||portraitGesture.id!==e.pointerId)return;
 e.stopPropagation();e.preventDefault();trackPortraitGesture(e);
 const g=portraitGesture;if(!g)return;
 const fire=g.fireTap&&!g.cancelTap&&!g.dragged;
 resetPortraitGesture();if(fire&&portraitInputReady())attack()
}
portraitFireBtn.addEventListener('click',e=>{
 e.stopPropagation();
 // A real touch has already been handled by pointerup, so a synthesized
 // click cannot shoot again. Keep keyboard and assistive activation.
 if(e.detail!==0||e.pointerType||performance.now()-portraitPointerEndedAt<300)return;
 if(portraitInputReady())attack()
});
let pointerStart=null;portraitStage.style.touchAction='none';
portraitStage.addEventListener('pointerdown',e=>{
 if(portraitTouchMode()){pointerStart=null;beginPortraitGesture(e);return}
 if(e.target.closest?.('button'))return;
 pointerStart={x:e.clientX,y:e.clientY,id:e.pointerId};try{portraitStage.setPointerCapture(e.pointerId)}catch{}
});
portraitStage.addEventListener('pointermove',e=>{if(portraitGesture)trackPortraitGesture(e)});
portraitStage.addEventListener('pointerup',e=>{
 if(portraitGesture){endPortraitGesture(e);return}
 if(portraitTouchMode()||!pointerStart||pointerStart.id!==e.pointerId)return;
 const dx=e.clientX-pointerStart.x,dy=e.clientY-pointerStart.y;pointerStart=null;
 if(Math.abs(dx)>24&&Math.abs(dx)>Math.abs(dy))move(dx>0?1:-1);else if(Math.abs(dx)<15&&Math.abs(dy)<15)attack()
});
portraitStage.addEventListener('pointercancel',e=>{if(portraitGesture?.id===e.pointerId)resetPortraitGesture(false);pointerStart=null});
portraitStage.addEventListener('lostpointercapture',e=>{if(portraitGesture?.id===e.pointerId)resetPortraitGesture(false)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!paused&&['run','boss'].includes(screen))pauseGame()});window.addEventListener('resize',()=>{if(!portraitTouchMode())resetPortraitGesture();if(screen==='run'&&game){updateHero();game.objects.forEach(place);drawMotion(game.elapsed)}});
showHome();
