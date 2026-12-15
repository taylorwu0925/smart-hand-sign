// Tests execute the actual inline application script with a minimal browser stub.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const script = html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
function setup() {
  const elements = new Map();
  const element = id => {
    if (!elements.has(id)) elements.set(id,{textContent:'',value:'',disabled:false,addEventListener(){},replaceChildren(){},appendChild(){},setAttribute(){}});
    return elements.get(id);
  };
  const calls = {loads:[],stops:0,cancels:0};
  const ctx = vm.createContext({
    document:{createElement:()=>({textContent:""}),getElementById:element,documentElement:{},querySelectorAll:()=>[]},
    window:{isSecureContext:true,addEventListener(){},speechSynthesis:{cancel(){calls.cancels++}}},
    navigator:{mediaDevices:{getUserMedia:async()=>{throw {name:'NotAllowedError'}}}},
    tmImage:{load:async(...args)=>{calls.loads.push(args);return {dispose(){}}}},
    cancelAnimationFrame(){},requestAnimationFrame(){return 1}
  });
  vm.runInContext(script,ctx);
  return {run:code=>vm.runInContext(code,ctx),element,calls,ctx};
}
test('initial controls',()=>{const s=setup();assert.equal(s.element('start-camera').disabled,false);assert.equal(s.element('stop-camera').disabled,true)});
test('Chinese and English status switching',()=>{const s=setup();s.run('changeLanguage("zh-Hant")');assert.equal(s.ctx.document.documentElement.lang,'zh-Hant');assert.equal(s.element('prediction-box').textContent,'狀態：等待啟動…');s.run('changeLanguage("en")');assert.equal(s.element('prediction-box').textContent,'Status: Waiting to start...')});
test('unsupported language falls back to English',()=>{const s=setup();s.run('changeLanguage("xx")');assert.equal(s.ctx.document.documentElement.lang,'en')});
test('default model URL and denied camera',async()=>{const s=setup();await s.run('init()');assert.deepEqual(s.calls.loads[0],['./models/default/model.json','./models/default/metadata.json']);assert.match(s.element('prediction-box').textContent,/permission denied/);assert.equal(s.element('start-camera').disabled,false)});
test('custom model URL normalizes trailing slash',async()=>{const s=setup();s.element('model-url').value=' https://example.org/model ';await s.run('init()');assert.deepEqual(s.calls.loads[0],['https://example.org/model/model.json','https://example.org/model/metadata.json'])});
test('duplicate start while loading is ignored',async()=>{const s=setup();await Promise.all([s.run('init()'),s.run('init()')]);assert.equal(s.calls.loads.length,1)});
test('stop releases active tracks and clears state',()=>{const s=setup();s.ctx.track={stop(){s.calls.stops++}};s.run('active={stream:{getTracks:()=>[track]},predicting:false}; controls(); stopCamera()');assert.ok(s.calls.stops>=1);assert.equal(s.run('active'),null);assert.equal(s.calls.cancels,1);assert.equal(s.element('stop-camera').disabled,true)});
test('prediction threshold and top class in actual loop',async()=>{const s=setup();s.run('active={canvas:{getContext:()=>({save(){},translate(){},scale(){},drawImage(){},restore(){}})},video:{videoWidth:320,videoHeight:320},model:{predict:async()=>[{className:"low",probability:0.4},{className:"high",probability:0.85}]}}');await s.run('loop(active,generation)');assert.match(s.element('prediction-box').textContent,/Detected: high/);s.run('active.model.predict=async()=>[{className:"low",probability:0.849}]');await s.run('loop(active,generation)');assert.match(s.element('prediction-box').textContent,/Scanning/)});

test('invalid prediction values are rejected',()=>{const s=setup();for(const value of ['null','[]','[{className:"",probability:0.99}]','[{className:"x",probability:NaN}]','[{className:"x",probability:1.1}]','[{className:"x",probability:-0.1}]'])assert.equal(s.run('assessPrediction('+value+')'),null)});
test('ambiguous high scores do not qualify',()=>{const s=setup();const r=s.run('assessPrediction([{className:"a",probability:0.91},{className:"b",probability:0.86}])');assert.equal(r.detected,false);assert.equal(r.ambiguous,true)});
test('margin boundary and threshold',()=>{const s=setup();assert.equal(s.run('assessPrediction([{className:"a",probability:0.85},{className:"b",probability:0.75}]).detected'),true);assert.equal(s.run('assessPrediction([{className:"a",probability:0.849}]).detected'),false)});
test('invalid frame clears previous detection',async()=>{const s=setup();s.run('active={canvas:{getContext:()=>({save(){},translate(){},scale(){},drawImage(){},restore(){}})},video:{videoWidth:320,videoHeight:320},model:{predict:async()=>[{className:"high",probability:0.95}]}}');await s.run('loop(active,generation)');assert.match(s.element('prediction-box').textContent,/Detected/);s.run('active.model.predict=async()=>[]');await s.run('loop(active,generation)');assert.equal(s.element('prediction-box').textContent,'No valid prediction.');assert.equal(s.run('currentPrediction'),null)});

function speechSetup() {
  const s=setup();
  s.calls.spoken=[];
  s.ctx.SpeechSynthesisUtterance=function(text){this.text=text};
  s.ctx.window.speechSynthesis.speak=u=>s.calls.spoken.push(u);
  return s;
}
test('speech language and original label',()=>{const s=speechSetup();s.run('setSpeechLanguage("zh-TW"); triggerSpeech("hello")');assert.equal(s.calls.spoken[0].lang,'zh-TW');assert.equal(s.calls.spoken[0].text,'hello')});
test('speech queue and global cooldown',()=>{const s=speechSetup();s.run('triggerSpeech("a"); triggerSpeech("b")');assert.equal(s.calls.spoken.length,1);s.calls.spoken[0].onend();s.run('triggerSpeech("b")');assert.equal(s.calls.spoken.length,1);s.run('lastSpeakTime=0; triggerSpeech("b")');assert.equal(s.calls.spoken.length,2)});
test('disable cancels and suppresses speech',()=>{const s=speechSetup();s.run('triggerSpeech("a"); setSpeechEnabled(false); lastSpeakTime=0; triggerSpeech("b")');assert.equal(s.calls.spoken.length,1);assert.equal(s.calls.cancels,1)});
test('stale speech callbacks do not clear current busy state',()=>{const s=speechSetup();s.run('triggerSpeech("a"); cancelSpeech(); lastSpeakTime=0; triggerSpeech("b")');s.calls.spoken[0].onend();assert.equal(s.run('speechBusy'),true)});
test('unsupported speech and playback failure are safe',()=>{const s=setup();s.run('triggerSpeech("a")');assert.match(s.element('speech-status').textContent,/unavailable/);const p=speechSetup();p.ctx.window.speechSynthesis.speak=()=>{throw Error("failure")};p.run('triggerSpeech("a")');assert.equal(p.run('speechBusy'),false);assert.match(p.element('speech-status').textContent,/failed/)});

function historySetup() {
  const s=setup(), storage=new Map();
  s.ctx.window.localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
  return {...s,storage};
}
test('history is opt-in and ignores rejected results',()=>{const s=historySetup();s.run('recordHistory({detected:true,label:"a",confidence:"95.0"})');assert.equal(s.storage.size,0);s.run('setHistoryEnabled(true); recordHistory({detected:false,label:"a",confidence:"95.0"})');assert.equal(s.storage.size,0)});
test('history deduplicates consecutive labels and stores only allowed fields',()=>{const s=historySetup();s.run('setHistoryEnabled(true); recordHistory({detected:true,label:"a",confidence:"95.0",image:"secret"}); recordHistory({detected:true,label:"a",confidence:"96.0"})');const rows=JSON.parse([...s.storage.values()][0]);assert.equal(rows.length,1);assert.deepEqual(Object.keys(rows[0]).sort(),['confidence','label','time']);s.run('recordHistory(null); recordHistory({detected:true,label:"a",confidence:"95.0"})');assert.equal(JSON.parse([...s.storage.values()][0]).length,2)});
test('history is capped and disabling deletes persisted data',()=>{const s=historySetup();s.run('setHistoryEnabled(true); for(let i=0;i<105;i++) recordHistory({detected:true,label:String(i),confidence:"95.0"})');assert.equal(JSON.parse([...s.storage.values()][0]).length,100);s.run('setHistoryEnabled(false)');assert.equal(s.storage.size,0);assert.equal(s.run('historyEntries.length'),0)});
test('storage errors do not interrupt recognition',()=>{const s=setup();s.run('setHistoryEnabled(true); recordHistory({detected:true,label:"a",confidence:"95.0"}); clearHistory()');assert.match(s.element('history-status').textContent,/unavailable/)});
test('history loads valid saved entries and clear removes them',()=>{const s=historySetup();s.storage.set('smart-hand-sign:history:v1',JSON.stringify([{label:'a',confidence:95,time:1},{label:'bad',confidence:101,time:1}]));s.run('setHistoryEnabled(true)');assert.equal(s.run('historyEntries.length'),1);s.run('clearHistory()');assert.equal(s.storage.size,0)});

test('restored history strips unexpected fields before subsequent persistence',()=>{const s=historySetup();s.storage.set('smart-hand-sign:history:v1',JSON.stringify([{label:'a',confidence:95,time:1,image:'unexpected'}]));s.run('setHistoryEnabled(true); recordHistory({detected:true,label:"b",confidence:"96.0"})');const rows=JSON.parse([...s.storage.values()][0]);assert.equal(rows.length,2);for(const row of rows)assert.deepEqual(Object.keys(row).sort(),['confidence','label','time'])});
