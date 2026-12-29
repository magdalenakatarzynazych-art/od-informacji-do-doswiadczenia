/* Navigacja w obrębie witryny za pomocą standardowego Gamepad API.
   Odczyt palca na touchpadzie: Gamepad Multitouch lub opcjonalny WebHID
   (Sony DualShock 4 / DualSense, wyłącznie raporty wejściowe).
   Bez dostępu do kursora systemowego, bez wysyłania danych poza urządzenie. */
(() => {
  'use strict';
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const sonyIds=[0x05c4,0x09cc,0x0ce6,0x0df2];
  const sonyPad=gp=>/dualshock|dualsense|^wireless controller|054c|sony|playstation/i.test(gp?.id||'');
  const pressed=(gp,i)=>!!(gp?.buttons?.[i]?.pressed||gp?.buttons?.[i]?.value>.55);
  const stick=(gp,i)=>{
    const x=Number(gp.axes?.[i])||0,y=Number(gp.axes?.[i+1])||0;
    const r=Math.hypot(x,y);if(r<=.17)return {x:0,y:0};
    const gain=(Math.min(1,r)-.17)/(.83*r);return {x:x*gain,y:y*gain};
  };
  function getPad(){
    try{return Array.from(navigator.getGamepads?.()||[]).find(g=>g&&g.connected&&g.mapping==='standard')||null;}
    catch(_){return null;}
  }

  // WebHID DataView nie zawiera bajtu reportId. Rozpoznajemy tylko znane
  // pełne raporty USB/BT; krótkie raporty BT nie przenoszą pozycji palca.
  function decodeSonyTouch(pid,reportId,data){
    const ds4=pid===0x05c4||pid===0x09cc;
    const ds5=pid===0x0ce6||pid===0x0df2;
    let offset,button,limitY,records=1;
    if(ds4&&reportId===1&&data.byteLength===63){offset=34;button=6;limitY=943;records=Math.min(3,data.getUint8(32));}
    else if(ds4&&reportId===0x11&&data.byteLength===77){offset=36;button=8;limitY=943;records=Math.min(4,data.getUint8(34));}
    else if(ds5&&reportId===1&&data.byteLength===63){offset=32;button=9;limitY=1079;}
    else if(ds5&&reportId===0x31&&data.byteLength===77){offset=33;button=10;limitY=1079;}
    else return null;
    const click=!!(data.getUint8(button)&2);
    const touches=[];
    for(let i=0;i<records;i++){
      const frame=[];
      for(let j=0;j<2;j++){
        const k=offset+i*9+j*4;
        if(k+3>=data.byteLength)continue;
        const id=data.getUint8(k);
        if(id&128)continue;
        const mid=data.getUint8(k+2);
        frame.push({id:id&127,x:clamp((data.getUint8(k+1)|(mid&15)<<8)/1919*2-1,-1,1),
          y:clamp(((mid>>4)|data.getUint8(k+3)<<4)/limitY*2-1,-1,1)});
      }
      touches.splice(0,touches.length,...frame);
    }
    return {touches,click};
  }

  class SonyTouch {
    constructor(button){
      this.button=button;this.device=null;this.data=null;this.time=0;this.generation=0;this.nativeSeen=false;
      this.onReport=e=>{
        const decoded=decodeSonyTouch(e.device.productId,e.reportId,e.data);
        if(decoded){this.data=decoded;this.time=performance.now();this.updateButton();}
      };
      this.onHidDisconnect=e=>{if(e.device===this.device){this.device=null;this.data=null;this.updateButton();}};
      navigator.hid?.addEventListener('disconnect',this.onHidDisconnect);
      this.button?.addEventListener('click',()=>this.request());
    }
    async start(gp){
      this.gp=gp;this.nativeSeen=false;this.data=null;const generation=++this.generation;
      this.updateButton();
      if(!sonyPad(gp)||!navigator.hid)return;
      try{
        const list=(await navigator.hid.getDevices()).filter(d=>this.matches(d,gp));
        if(generation===this.generation&&!this.nativeSeen&&list.length===1)await this.open(list[0],generation);
      }catch(_){/* Bez zgody nadal działa sterowanie analogiem. */}
    }
    matches(d,gp){
      if(d.vendorId!==0x054c||!sonyIds.includes(d.productId))return false;
      const match=(gp?.id||'').match(/(?:product[: ]+|054c[-:])([0-9a-f]{4})/i);
      return !match||parseInt(match[1],16)===d.productId;
    }
    async open(device,generation=this.generation){
      if(device!==this.device){
        this.device?.removeEventListener('inputreport',this.onReport);
        if(this.device?.opened)try{await this.device.close();}catch(_){}
        this.device=null;
      }
      if(!device.opened)await device.open();
      if(generation!==this.generation){try{await device.close();}catch(_){}return;}
      this.device=device;device.removeEventListener('inputreport',this.onReport);
      device.addEventListener('inputreport',this.onReport);this.updateButton();
    }
    async request(){
      if(!navigator.hid||!sonyPad(this.gp))return;
      // Wybór urządzenia w przeglądarce wymaga rzeczywistej interakcji
      // użytkownika. Nie wysyłamy raportów ani komend do kontrolera.
      const generation=this.generation;
      try{
        const devices=await navigator.hid.requestDevice({filters:sonyIds.map(productId=>({vendorId:0x054c,productId}))});
        if(generation!==this.generation||!this.gp)return;
        const d=devices.find(x=>this.matches(x,this.gp));
        if(d){await this.open(d,generation);if(generation===this.generation)this.button.textContent='Touchpad — przesuń palcem';}
      }catch(_){this.button.textContent='Włącz touchpad (kliknij myszą / Enter)';}
    }
    updateButton(){
      if(!this.button)return;
      const supported=this.nativeSeen||(this.device&&this.data);
      const hidden=!(navigator.hid&&sonyPad(this.gp)&&!supported);
      if(this.button.hidden!==hidden)this.button.hidden=hidden;
    }
    read(gp){
      // Przeglądarki implementujące rozszerzenie Gamepad Multitouch
      // przekazują pozycję jako parę współrzędnych z zakresu -1…1.
      const native=gp.touchEvents??gp.touches;
      if(native?.length){
        const touches=Array.from(native).map(t=>{
          const p=t.position;
          return {id:t.touchId??t.id??0,x:Number(p?.[0]??t.x),y:Number(p?.[1]??t.y)};
        }).filter(t=>Number.isFinite(t.x)&&Number.isFinite(t.y));
        if(touches.length){this.nativeSeen=true;this.updateButton();return {source:'native',touches,click:this.hidClick()};}
      }
      if(this.nativeSeen)return {source:'native',touches:[],click:this.hidClick()};
      if(this.device&&this.data&&performance.now()-this.time<350)return {source:'hid',...this.data};
      return {source:'none',touches:[],click:false};
    }
    hidClick(){return !!(this.device&&this.data?.click&&performance.now()-this.time<350);}
    stop(){
      ++this.generation;this.gp=null;this.data=null;this.nativeSeen=false;
      if(this.device){const d=this.device;d.removeEventListener('inputreport',this.onReport);this.device=null;if(d.opened)d.close().catch(()=>{});}
      this.updateButton();
    }
  }

  const selector='a[href],button:not([disabled]),[role="button"][tabindex],input:not([disabled]),select:not([disabled]),textarea:not([disabled])';
  function usable(el,scope){
    if(!el||!scope.contains(el)||el.closest('[hidden],[inert],[aria-hidden="true"],body.map-active #gamepad-indicator')||el.disabled)return false;
    const css=getComputedStyle(el);
    return css.visibility!=='hidden'&&css.display!=='none'&&css.pointerEvents!=='none'&&el.getClientRects().length>0;
  }
  function clickTarget(el){
    if(!el)return false;
    if(el.classList.contains('xr-pad-enable')){el.textContent='Włącz touchpad (kliknij myszą / Enter)';return false;}
    // Kliknięcie syntetyczne _blank może zostać zablokowane jako popup.
    // Tylko przy sterowaniu padem przechodzimy w tej samej karcie.
    if(el.matches('a[href]')&&el.target==='_blank'&&/^https?:/i.test(el.href)){
      location.assign(el.href);return true;
    }
    el.click();return true;
  }
  class Navigation {
    constructor({scene=false,status=null}={}){
      this.scene=scene;this.index=null;this.prev=new Set();this.lastContact=null;this.scope=null;this.highlight=null;
      this.cursor=document.createElement('div');this.cursor.className='xr-pad-cursor';this.cursor.hidden=true;this.cursor.setAttribute('aria-hidden','true');document.body.append(this.cursor);
      this.status=status||document.createElement('div');
      if(!status){
        this.status.className='xr-pad-status';this.status.hidden=true;this.status.setAttribute('role','status');
        this.status.innerHTML='<strong>Kontroler</strong><span>Lewy analog / touchpad — kursor · prawy — przewijanie · ✕ / naciśnięcie touchpadu — wybór · ←/→ — linki · ○ — powrót · w galerii L1/R1 — zdjęcia</span>';
        document.body.append(this.status);
      }
      this.hidButton=document.createElement('button');this.hidButton.type='button';this.hidButton.className='xr-pad-enable';this.hidButton.textContent='Włącz ruch touchpadu';this.hidButton.hidden=true;
      this.status.append(this.hidButton);this.touch=new SonyTouch(this.hidButton);
      this.x=innerWidth*.5;this.y=innerHeight*.5;this.focused=null;this.rearm=true;
      this.onBlur=()=>{this.rearm=true;this.lastContact=null;this.hide();};
      this.onPageHide=()=>this.disconnect();
      addEventListener('blur',this.onBlur);addEventListener('pagehide',this.onPageHide);
      document.addEventListener('visibilitychange',this.onBlur);
    }
    sample(gp){
      if(!gp){this.disconnect();return null;}
      const changed=this.index!==gp.index||this.padId!==gp.id;
      if(changed){
        if(this.index!==null)this.touch.stop();
        this.index=gp.index;this.padId=gp.id;this.rearm=true;this.lastContact=null;
        this.status.hidden=false;this.touch.start(gp);
      }
      const touch=this.touch.read(gp);
      const touchPress=(sonyPad(gp)&&pressed(gp,17))||touch.click;
      const next=new Set();
      for(let i=0;i<17;i++)if(pressed(gp,i))next.add(i);
      if(touchPress)next.add(17);
      const prior=this.rearm?next:this.prev;
      const isNew=i=>next.has(i)&&!prior.has(i);
      let dx=0,dy=0;
      const finger=touch.touches.find(v=>this.lastContact&&v.id===this.lastContact.id)||touch.touches[0];
      if(finger&&this.lastContact&&this.lastContact.id===finger.id&&this.lastContact.source===touch.source&&!this.rearm){
        dx=finger.x-this.lastContact.x;dy=finger.y-this.lastContact.y;
        if(Math.abs(dx)>.65||Math.abs(dy)>.65)dx=dy=0;
        if(Math.abs(dx)<.002)dx=0;if(Math.abs(dy)<.002)dy=0;
      }
      this.lastContact=finger?{...finger,source:touch.source}:null;
      this.prev=next;this.rearm=false;
      return {down:i=>next.has(i),press:isNew,left:stick(gp,0),right:stick(gp,2),dx,dy,touchMoved:!!(dx||dy),touchClick:isNew(17)};
    }
    place(scope){
      if(this.scope===scope)return;
      this.clearHighlight();this.scope=scope;this.focused=null;
      const dialog=scope.tagName==='DIALOG'&&scope.open;
      (dialog?scope:document.body).append(this.cursor);
      const r=scope===document.body?null:scope.getBoundingClientRect();
      this.x=r?clamp(r.left+r.width*.5,12,innerWidth-24):innerWidth*.5;
      this.y=r?clamp(r.top+r.height*.46,12,innerHeight-24):innerHeight*.5;
      const active=document.activeElement;
      if(active?.matches(selector)&&usable(active,scope)){
        const rect=active.getBoundingClientRect();
        if(rect.top>=0&&rect.bottom<=innerHeight&&rect.left>=0&&rect.right<=innerWidth){
          this.x=rect.left+rect.width/2;this.y=rect.top+rect.height/2;
        }
      }
    }
    clearHighlight(){this.highlight?.removeAttribute('data-xr-pad-target');this.highlight=null;}
    setHighlight(el){
      if(el===this.highlight)return;
      this.clearHighlight();if(el){el.setAttribute('data-xr-pad-target','');this.highlight=el;}
    }
    target(scope){
      if(this.focused&&usable(this.focused,scope))return this.focused;
      const el=document.elementFromPoint(this.x,this.y)?.closest(selector);
      return usable(el,scope)?el:null;
    }
    cycle(scope,dir){
      let items=Array.from(scope.querySelectorAll(selector)).filter(el=>usable(el,scope)&&!el.closest('.xr-pad-status')&&!el.classList.contains('skip'));
      if(this.scene&&scope===document.body)items=items.filter(el=>{const r=el.getBoundingClientRect();return r.right>0&&r.left<innerWidth&&r.bottom>0&&r.top<innerHeight;});
      if(!items.length)return;
      const index=items.indexOf(this.target(scope));
      const next=items[index<0?(dir>0?0:items.length-1):(index+dir+items.length)%items.length];
      this.focused=next;next.focus({preventScroll:true});next.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
    }
    control(input,dt,{scope=document.body,scrollRoot=null,activate=true,canvasClick=null}={}){
      this.place(scope);
      this.cursor.hidden=false;
      const {left,right,dx,dy}=input;
      if(left.x||left.y||dx||dy){
        this.focused=null;
        this.x+=left.x*850*dt+dx*innerWidth*.73;
        this.y+=left.y*850*dt+dy*innerHeight*.86;
      }
      const scroll=right.y+Number(input.down(13))-Number(input.down(12));
      if(scrollRoot&&scroll){
        scrollRoot.scrollTop+=clamp(scroll,-1,1)*660*dt;
        this.focused=null;
      }
      if(input.press(14))this.cycle(scope,-1);
      if(input.press(15))this.cycle(scope,1);
      if(this.focused&&usable(this.focused,scope)){
        const rect=this.focused.getBoundingClientRect();
        this.x=rect.left+rect.width/2;this.y=rect.top+rect.height/2;
      }
      this.x=clamp(this.x,3,Math.max(3,innerWidth-4));
      this.y=clamp(this.y,3,Math.max(3,innerHeight-4));
      this.cursor.style.left=this.x+'px';this.cursor.style.top=this.y+'px';
      const target=this.target(scope);this.setHighlight(target);
      this.cursor.classList.toggle('xr-pad-action',!!target);
      if(activate&&(input.press(0)||input.touchClick)){
        if(target)clickTarget(target);
        else if(canvasClick)canvasClick(this.x,this.y);
      }
    }
    hide(){this.cursor.hidden=true;this.clearHighlight();this.focused=null;this.scope=null;}
    suspend(){this.rearm=true;this.lastContact=null;this.hide();}
    destroy(){
      this.disconnect();removeEventListener('blur',this.onBlur);removeEventListener('pagehide',this.onPageHide);document.removeEventListener('visibilitychange',this.onBlur);
      navigator.hid?.removeEventListener('disconnect',this.touch.onHidDisconnect);
      this.cursor.remove();this.hidButton.remove();if(!this.scene)this.status.remove();
    }
    disconnect(){
      if(this.index===null)return;
      this.index=null;this.padId=null;this.prev.clear();this.rearm=true;this.lastContact=null;this.hide();this.status.hidden=true;this.touch.stop();
    }
  }

  function runDocument(){
    const nav=new Navigation();let last=0;
    function frame(t){
      requestAnimationFrame(frame);
      const dt=last?Math.min(.05,Math.max(0,(t-last)/1000)):0;last=t;
      if(document.hidden||!document.hasFocus()){nav.suspend();return;}
      const input=nav.sample(getPad());if(!input)return;
      const dialog=document.querySelector('dialog[open]');
      if(input.press(1)){
        if(dialog)dialog.close();
        else location.assign(document.querySelector('a.back')?.href||'../index.html');
        nav.hide();return;
      }
      if(dialog){
        if(input.press(4))dialog.querySelector('.prev')?.click();
        if(input.press(5))dialog.querySelector('.next-image')?.click();
      }
      nav.control(input,dt,{scope:dialog||document.body,scrollRoot:dialog||document.scrollingElement});
    }
    requestAnimationFrame(frame);
  }
  window.XRPadNav={Navigation,getPad,clickTarget,decodeSonyTouch};
  if(document.documentElement.hasAttribute('data-gamepad-document')){
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',runDocument,{once:true});
    else runDocument();
  }
})();
