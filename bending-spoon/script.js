// Clean rebuilt implementation
class SpoonBendingAnimation {
    constructor() {
        this.svg = document.getElementById('spoon-svg');
        this.outlinePath = document.getElementById('spoon-outline');
        this.outlinePathInner = document.getElementById('spoon-outline-inner');
        this.isAnimating = false;
        this.targetIntensity = 0;
        this.currentIntensity = 0;
        this.damping = 0.16;
        // Geometry
        this.handleLength = 360;
        this.bowlCenterY = 105;
        this.bowlRadiusX = 46;
        this.bowlRadiusY = 68;
        this.neckHeight = 40;
        this.handleWidthTop = 34;
        this.handleWidthBottom = 18;
        this.samples = 40;
        this.ellipseSamples = 20;
        // Dynamics & shaping
        this.maxLateral = 55;
        this.curvePower = 1.35;
        this.bowlShiftFactor = 0.55;
        this.bowlDownMax = 38;
        this.downwardExp = 1.1;
        this.strokeReactFactor = 0.8;
        this.widthExponent = 1.1;
        this.lateralPower = 1.25;
        this.bowlLateralExp = 1.3;
        this.neckBlendThreshold = 0.18;
        this.neckBlendFactor = 0.6;
    // Metallic appearance
    this.metallicEnabled = true;
    this.shineIntensity = 0.85;
    this._lastLightUpdate = 0;
    this._lastMouseX = null;
    // Extended material controls
    this.reflectionStrength = 0.7;
    this.brushedAmount = 0.4;
    this.bevelStrength = 0.5;
    this.quality = 'high';
    this.autoIdle = true;
    this._idleTimer = null;
    this._isIdle = false;
        // Transient effects
        this._afterGlowActive=false;
        this._afterGlowStart=0;
        this._afterGlowDuration=700; // ms
        this._ripples=[]; // {start,x,y,duration}
        // Profiles
        this.lateralProfile = null;
        this.downwardProfile = null;
    // Toggles (default invert enabled)
    this.invertDirection = true;
        this.freezeAnimation = false;
        this.showPoints = false;
        // Base ref
        this.baseRefX = 70;
        this.baseTopY = this.bowlCenterY + this.bowlRadiusY;
        this.baseBottomY = this.baseTopY + this.handleLength;
        this.init();
    }

    init() {
        document.addEventListener('mousemove', e => this.handleMouseMove(e));
        document.addEventListener('mouseleave', () => this.resetSpoon());
        document.addEventListener('touchmove', e => this.handleTouchMove(e));
        document.addEventListener('touchend', () => this.resetSpoon());
        const exportBtn = document.getElementById('export-btn');
        if (exportBtn) exportBtn.addEventListener('click', () => this.exportSVG());
        this.updateOutline(0);
        this.render();
        this.setupControls();
    }

    setupControls() {
        // Support multiple floating panels
        const panels = Array.from(document.querySelectorAll('.floating-panel'));
        if (!panels.length) return;
        const fieldElems = document.querySelectorAll('.floating-panel .field');
        this._numericBindings = {};
        fieldElems.forEach(f => {
            const prop = f.dataset.prop;
            if (!prop) return;
            const label = f.dataset.label || prop;
            const min = f.dataset.min;
            const max = f.dataset.max;
            const step = f.dataset.step;
            const current = this[prop];
            f.innerHTML = '';
            const labelEl = document.createElement('label');
            labelEl.textContent = label;
            f.appendChild(labelEl);
            const number = document.createElement('input');
            number.type = 'number'; number.min = min; number.max = max; number.step = step; number.value = current;
            const range = document.createElement('input');
            range.type = 'range'; range.min = min; range.max = max; range.step = step; range.value = current;
            f.appendChild(number); f.appendChild(range);
            const applyVal = v => {
                let val = parseFloat(v); if (isNaN(val)) return;
                if (prop === 'samples' || prop === 'ellipseSamples') val = Math.round(val);
                this[prop] = val; number.value = val; range.value = val; this.forceImmediateRedraw();
                if(['shineIntensity','reflectionStrength','brushedAmount','bevelStrength'].includes(prop)){
                    // Immediate visual update without full geometry rebuild
                    this.updateMetallicLighting(this._lastMouseX);
                }
            };
            number.addEventListener('input', () => applyVal(number.value));
            range.addEventListener('input', () => applyVal(range.value));
            this._numericBindings[prop] = applyVal;
        });
    document.querySelectorAll('.floating-panel .section-toggle').forEach(btn => btn.addEventListener('click',()=>btn.closest('.section').classList.toggle('collapsed')));
    document.querySelector('#toggle-invert')?.addEventListener('change',e=>{ this.invertDirection = e.target.checked; this.forceImmediateRedraw(); });
    document.querySelector('#toggle-freeze')?.addEventListener('change',e=>{ this.freezeAnimation = e.target.checked; });
    document.querySelector('#toggle-points')?.addEventListener('change',e=>{ this.showPoints = e.target.checked; this.renderDebugPoints(); });
    // Material & quality toggles
    document.querySelector('#toggle-metallic')?.addEventListener('change',e=>{ this.metallicEnabled = e.target.checked; if(!this.metallicEnabled){ document.getElementById('spoon-rim-highlight')?.setAttribute('opacity','0'); } else { this.forceImmediateRedraw(); }});
    const qualitySelect = document.querySelector('#quality-select');
    if(qualitySelect){ qualitySelect.value=this.quality; qualitySelect.addEventListener('change',()=>{ this.quality=qualitySelect.value; this.applyQualityProfile(); }); }
    document.querySelector('#toggle-auto-idle')?.addEventListener('change',e=>{ this.autoIdle = e.target.checked; if(!this.autoIdle) this._isIdle=false; });
        const parseProfile = text => { const parts = text.split(/[\s,]+/).map(s=>s.trim()).filter(Boolean); if(!parts.length) return null; const arr=parts.map(p=>{const v=parseFloat(p);return isNaN(v)?0:Math.min(1,Math.max(0,v));}); return arr.length>1?arr:null; };
    const latTA = document.querySelector('#lateralProfile');
    const downTA = document.querySelector('#downwardProfile');
    document.querySelector('#apply-lateral-profile')?.addEventListener('click',()=>{ this.lateralProfile=parseProfile(latTA.value); this.forceImmediateRedraw(); });
    document.querySelector('#apply-downward-profile')?.addEventListener('click',()=>{ this.downwardProfile=parseProfile(downTA.value); this.forceImmediateRedraw(); });
    document.querySelector('#clear-profiles')?.addEventListener('click',()=>{ this.lateralProfile=null; this.downwardProfile=null; latTA.value=''; downTA.value=''; this.forceImmediateRedraw(); });
        // Presets
    const presetList = document.querySelector('#preset-list');
    const presetName = document.querySelector('#preset-name');
        const loadPresets = () => { let data={}; try{ data=JSON.parse(localStorage.getItem('spoon-presets')||'{}'); }catch{} if(presetList){ presetList.innerHTML=''; Object.keys(data).forEach(k=>{ const o=document.createElement('option'); o.value=k;o.textContent=k;presetList.appendChild(o); }); } return data; };
        const savePresets = d => localStorage.setItem('spoon-presets', JSON.stringify(d));
        let presets = loadPresets();
        const collect = () => ({ curvePower:this.curvePower,maxLateral:this.maxLateral,bowlShiftFactor:this.bowlShiftFactor,bowlDownMax:this.bowlDownMax,downwardExp:this.downwardExp,strokeReactFactor:this.strokeReactFactor,damping:this.damping,bowlCenterY:this.bowlCenterY,bowlRadiusX:this.bowlRadiusX,bowlRadiusY:this.bowlRadiusY,neckHeight:this.neckHeight,handleLength:this.handleLength,handleWidthTop:this.handleWidthTop,handleWidthBottom:this.handleWidthBottom,widthExponent:this.widthExponent,samples:this.samples,ellipseSamples:this.ellipseSamples,baseRefX:this.baseRefX,lateralPower:this.lateralPower,bowlLateralExp:this.bowlLateralExp,neckBlendThreshold:this.neckBlendThreshold,neckBlendFactor:this.neckBlendFactor,lateralProfile:this.lateralProfile,downwardProfile:this.downwardProfile,invertDirection:this.invertDirection});
    // Extend collect with material fields
    const oldCollect = collect;
    const collectWrapper = () => { const base=oldCollect(); return { ...base, metallicEnabled:this.metallicEnabled, shineIntensity:this.shineIntensity, reflectionStrength:this.reflectionStrength, brushedAmount:this.brushedAmount, bevelStrength:this.bevelStrength, quality:this.quality, autoIdle:this.autoIdle }; };
    const applyState = s => { Object.entries(s).forEach(([k,v])=>{ if(k in this) this[k]=v; }); Object.keys(this._numericBindings).forEach(k=>{ if(k in this) this._numericBindings[k](this[k]); }); const invToggle=document.querySelector('#toggle-invert'); if(invToggle) invToggle.checked=!!this.invertDirection; if(s.lateralProfile&&latTA) latTA.value=s.lateralProfile.join(','); if(!s.lateralProfile&&latTA) latTA.value=''; if(s.downwardProfile&&downTA) downTA.value=s.downwardProfile.join(','); if(!s.downwardProfile&&downTA) downTA.value=''; this.forceImmediateRedraw(); };
    document.querySelector('#save-preset')?.addEventListener('click',()=>{ const n=(presetName.value||'').trim(); if(!n) return; presets[n]=collectWrapper(); savePresets(presets); loadPresets(); });
    document.querySelector('#load-preset')?.addEventListener('click',()=>{ const sel=presetList.value; if(!sel||!presets[sel]) return; applyState(presets[sel]); });
    document.querySelector('#delete-preset')?.addEventListener('click',()=>{ const sel=presetList.value; if(!sel||!presets[sel]) return; delete presets[sel]; savePresets(presets); presets=loadPresets(); });
    document.querySelector('#export-settings')?.addEventListener('click',()=>{ const blob=new Blob([JSON.stringify(collectWrapper(),null,2)],{type:'application/json'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='spoon-pro-settings.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),1500); });
    document.querySelector('#import-settings')?.addEventListener('change',e=>{ const file=e.target.files[0]; if(!file) return; const r=new FileReader(); r.onload=()=>{ try{ applyState(JSON.parse(r.result)); }catch{} }; r.readAsText(file); });
    document.querySelector('#reset-geometry')?.addEventListener('click',()=>{ const d={ bowlCenterY:105,bowlRadiusX:46,bowlRadiusY:68,neckHeight:40,handleLength:360,handleWidthTop:34,handleWidthBottom:18,widthExponent:1.1,samples:40,ellipseSamples:20,baseRefX:70 }; Object.entries(d).forEach(([k,v])=>this._numericBindings[k]?.(v)); this.forceImmediateRedraw(); });
    document.querySelector('#reset-dynamics')?.addEventListener('click',()=>{ const d={ curvePower:1.35,maxLateral:55,bowlShiftFactor:0.55,bowlDownMax:38,downwardExp:1.1,strokeReactFactor:0.8,damping:0.16,lateralPower:1.25,bowlLateralExp:1.3,neckBlendThreshold:0.18,neckBlendFactor:0.6 }; Object.entries(d).forEach(([k,v])=>this._numericBindings[k]?.(v)); this.invertDirection=true; const invToggle=document.querySelector('#toggle-invert'); if(invToggle) invToggle.checked=true; this.forceImmediateRedraw(); });
    document.querySelector('#reset-all')?.addEventListener('click',()=>{ this.lateralProfile=null; this.downwardProfile=null; if(latTA) latTA.value=''; if(downTA) downTA.value=''; document.querySelector('#reset-geometry').click(); document.querySelector('#reset-dynamics').click(); localStorage.removeItem('spoon-presets'); presets={}; loadPresets(); this.forceImmediateRedraw(); });

    // Panel collapse persistence
    const collapseKey = 'spoon-panel-collapsed';
    let collapsedState={};
    try{ collapsedState=JSON.parse(localStorage.getItem(collapseKey)||'{}'); }catch{}
    panels.forEach(p=>{ if(collapsedState[p.dataset.panel]) p.classList.add('collapsed'); });
    panels.forEach(p=>{
        const btn=p.querySelector('.fp-collapse');
        if(!btn) return;
        btn.addEventListener('click',()=>{
            p.classList.toggle('collapsed');
            btn.textContent = p.classList.contains('collapsed')? '+' : '−';
            collapsedState[p.dataset.panel]=p.classList.contains('collapsed');
            localStorage.setItem(collapseKey, JSON.stringify(collapsedState));
        });
        btn.textContent = p.classList.contains('collapsed')? '+' : '−';
    });

    // Panel hide/show with dock persistence
    const hideKey='spoon-panel-hidden';
    let hiddenState={};
    try{ hiddenState=JSON.parse(localStorage.getItem(hideKey)||'{}'); }catch{}
    const dock=document.getElementById('panel-dock');
    const rebuildDock=()=>{
        if(!dock) return; dock.innerHTML='';
        Object.keys(hiddenState).filter(k=>hiddenState[k]).forEach(id=>{
            const btn=document.createElement('button');
            btn.textContent=id.replace(/-/g,' ');
            btn.addEventListener('click',()=>{
                const panel=panels.find(p=>p.dataset.panel===id);
                if(panel){ panel.classList.remove('hidden'); hiddenState[id]=false; localStorage.setItem(hideKey,JSON.stringify(hiddenState)); rebuildDock(); }
            });
            dock.appendChild(btn);
        });
        dock.style.display = dock.children.length? 'flex':'none';
    };
    panels.forEach(p=>{
        const hideBtn=p.querySelector('.fp-hide');
        if(!hideBtn) return;
        if(hiddenState[p.dataset.panel]) p.classList.add('hidden');
        hideBtn.addEventListener('click',()=>{
            p.classList.add('hidden');
            hiddenState[p.dataset.panel]=true;
            localStorage.setItem(hideKey,JSON.stringify(hiddenState));
            rebuildDock();
        });
    });
    rebuildDock();
        this.forceImmediateRedraw();
    }

    applyQualityProfile(){
        // Geometry tier adjustments
        if(this.quality==='low'){
            this.ellipseSamples = 14;
            this.samples = 26;
        } else if(this.quality==='medium'){
            this.ellipseSamples = Math.max(this.ellipseSamples, 26);
            this.samples = Math.max(this.samples, 50);
        } else { // high
            this.ellipseSamples = Math.max(this.ellipseSamples, 40);
            this.samples = Math.max(this.samples, 70);
        }
        // Feature gating flags
        this._q_enableReflection = this.quality !== 'low';
        this._q_enableTightSpec = this.quality === 'high';
        this._q_enableBevel = this.quality !== 'low';
        this._q_idleShimmerScale = this.quality === 'high' ? 1 : (this.quality==='medium'?0.6:0.0);
        this.forceImmediateRedraw();
    }

    forceImmediateRedraw(){ this.updateOutline(this.currentIntensity===0?0:Math.sign(this.currentIntensity)*Math.pow(Math.abs(this.currentIntensity),0.9)); this.applySegmentTransforms(); this.renderDebugPoints(); }

    updateMetallicLighting(mouseX){
        if(!this.metallicEnabled||!this.svg) return;
        const rect=this.svg.getBoundingClientRect();
        const cx = mouseX!=null? mouseX : (rect.left+rect.width/2);
        const normX = Math.min(1,Math.max(0,(cx-rect.left)/rect.width));
        // Idle shimmer slight oscillation
        let shimmerOffset=0;
        if(this.autoIdle && this._isIdle && this._q_idleShimmerScale>0){
            const t=(performance.now()%4000)/4000;
            shimmerOffset=Math.sin(t*2*Math.PI)*0.08*this._q_idleShimmerScale;
        }
        const hotspotCircle=document.getElementById('hotspot-circle');
        if(hotspotCircle){
            const targetCX=20+(normX+shimmerOffset)*100;
            const bend=this.currentIntensity;
            const baseCY=140-18*Math.abs(bend);
            hotspotCircle.setAttribute('cx',targetCX.toFixed(2));
            hotspotCircle.setAttribute('cy',baseCY.toFixed(2));
            hotspotCircle.setAttribute('r',(110+25*Math.abs(bend)).toFixed(2));
        }
        const rim=document.getElementById('spoon-rim-highlight');
        if(rim){
            const base=0.15+0.55*Math.abs(this.currentIntensity)*this.shineIntensity;
            const idleBoost=this._isIdle?0.05:0;
            rim.setAttribute('opacity',(base+idleBoost).toFixed(3));
            if(this.outlinePath && this.outlinePath.getAttribute('d')) rim.setAttribute('d', this.outlinePath.getAttribute('d'));
        }
        const baseGrad=this.svg.querySelector('#metal-base');
        if(baseGrad){
            const angle=-20+40*(normX+shimmerOffset*0.5); const rad=angle*Math.PI/180; const c=Math.cos(rad), s=Math.sin(rad);
            baseGrad.setAttribute('gradientTransform',`matrix(${c.toFixed(4)} ${s.toFixed(4)} ${(-s).toFixed(4)} ${c.toFixed(4)} 0 0)`);
        }
        const hotspotGrad=this.svg.querySelector('#metal-hotspot');
        if(hotspotGrad){
            const central=hotspotGrad.querySelector('stop[offset="0%"]');
            if(central){ const sv=0.6+0.4*this.shineIntensity+0.2*Math.abs(this.currentIntensity)+(this._isIdle?0.05:0); central.setAttribute('stop-opacity',sv.toFixed(3)); }
        }
        // Dual spec lights reposition
        const l1=this.svg.querySelector('#dualSpecLight1');
        const l2=this.svg.querySelector('#dualSpecLight2');
        if(l1){
            const spread=20+30*Math.abs(this.currentIntensity);
            const centerX=70+(normX-0.5)*28;
            l1.setAttribute('x',(centerX-spread*0.25).toFixed(2));
            const lift= Math.abs(this.currentIntensity)*12;
            l1.setAttribute('y',(120-lift).toFixed(2));
        }
        if(l2){
            if(this._q_enableTightSpec){
                const spread=20+30*Math.abs(this.currentIntensity);
                const centerX=70+(normX-0.5)*28;
                l2.setAttribute('x',(centerX+spread*0.25).toFixed(2));
                const lift= Math.abs(this.currentIntensity)*9.6;
                l2.setAttribute('y',(118-lift).toFixed(2));
                l2.parentElement?.setAttribute('style','display:inline');
            } else {
                // Hide tight lobe effect by moving it off or disabling
                l2.parentElement?.setAttribute('style','display:none');
            }
        }
        // Reflection strips animation
        const reflRect=document.getElementById('reflection-strips-rect');
        const reflGroup=document.getElementById('reflection-strips-group');
        if(reflRect && reflGroup){
            const strength = this.reflectionStrength * (0.3 + 0.7*Math.abs(this.currentIntensity));
            reflGroup.setAttribute('opacity', this._q_enableReflection?strength.toFixed(3):'0');
            // vertical shift relative to bend
            const offsetY = -40 + 80*(normX-0.5);
            reflRect.setAttribute('transform',`translate(0 ${offsetY.toFixed(2)})`);
        }
        // Bevel / inner shadow intensities
        const bevel=document.getElementById('spoon-bevel');
        if(bevel){
            const o = this.bevelStrength * (0.25 + 0.75*Math.abs(this.currentIntensity));
            bevel.setAttribute('stroke-opacity', this._q_enableBevel?o.toFixed(3):'0');
        }
        const innerShadow=document.getElementById('spoon-inner-shadow');
        if(innerShadow){
            const o = this.bevelStrength * 0.4 * (1-0.5*Math.abs(this.currentIntensity));
            innerShadow.setAttribute('opacity', this._q_enableBevel?o.toFixed(3):'0');
        }
        // Brushed amount influences k3 mixing in dual-spec (specBrushed composite)
        const dualSpec=this.svg.querySelector('#dual-spec feComposite[in="specCombined"]');
        if(dualSpec){
            // We originally used k3=0.4; scale between 0.15..0.6 with brushedAmount
            const k3=(0.15 + 0.45*this.brushedAmount).toFixed(3);
            dualSpec.setAttribute('k3',k3);
        }
    }

    renderDebugPoints(){ const g=document.getElementById('debug-points'); if(!g) return; if(!this.showPoints){ g.innerHTML=''; return;} const bowlSamples=this.ellipseSamples; const pts=[]; for(let i=0;i<=bowlSamples;i++){ const a=Math.PI+(i/bowlSamples)*Math.PI; const cy=Math.sin(a); const verticalNorm=(cy+1)/2; const horizontalNorm=i/bowlSamples; const distHorizFromCenter=Math.abs(horizontalNorm-0.5)*2; const distVertFromTop=1-verticalNorm; const away=Math.min(1,Math.sqrt(distHorizFromCenter*distHorizFromCenter*0.55+distVertFromTop*distVertFromTop)); let downProf=Math.pow(away,this.downwardExp); if(this.downwardProfile&&this.downwardProfile.length>1){ const arr=this.downwardProfile; const pos=away*(arr.length-1); const i0=Math.floor(pos); const i1=Math.min(arr.length-1,i0+1); const f=pos-i0; downProf=arr[i0]+(arr[i1]-arr[i0])*f;} const bowlWeight=0.35+0.65*Math.pow(verticalNorm,this.bowlLateralExp); const shiftX=this.currentIntensity*this.maxLateral*this.bowlShiftFactor*bowlWeight; const shiftY=Math.abs(this.currentIntensity)*this.bowlDownMax*downProf; const x=this.baseRefX+Math.cos(a)*this.bowlRadiusX+shiftX; const y=this.bowlCenterY+Math.sin(a)*this.bowlRadiusY+shiftY; pts.push({x,y,type:'bowl'});} for(let i=0;i<=this.samples;i++){ const t=i/this.samples; const inv=1-t; let weight; if(this.lateralProfile&&this.lateralProfile.length>1){ const arr=this.lateralProfile; const pos=t*(arr.length-1); const i0=Math.floor(pos); const i1=Math.min(arr.length-1,i0+1); const f=pos-i0; weight=arr[i0]+(arr[i1]-arr[i0])*f;} else weight=Math.pow(inv,this.lateralPower); const bendSign=(this.invertDirection?-1:1); const offsetX=bendSign*this.currentIntensity*this.maxLateral*weight; const y=this.baseTopY+t*this.handleLength; pts.push({x:this.baseRefX+offsetX,y,type:'handle'});} g.innerHTML=pts.map(p=>`<circle cx="${p.x.toFixed(2)}" cy="${p.y.toFixed(2)}" r="2" fill="${p.type==='bowl'?'#49c9ff':'#ff9f43'}" />`).join(''); }

    updateOutline(intensity){ let bend=Math.sign(intensity)*Math.pow(Math.abs(intensity),this.curvePower); if(this.invertDirection) bend=-bend; this.baseTopY=this.bowlCenterY+this.bowlRadiusY; this.baseBottomY=this.baseTopY+this.handleLength; const lateral=t=>{ let weight; if(this.lateralProfile&&this.lateralProfile.length>1){ const arr=this.lateralProfile; const pos=t*(arr.length-1); const i0=Math.floor(pos); const i1=Math.min(arr.length-1,i0+1); const f=pos-i0; weight=arr[i0]+(arr[i1]-arr[i0])*f;} else { const inv=1-t; weight=Math.pow(inv,this.lateralPower);} return bend*this.maxLateral*weight; }; const bowlSamples=this.ellipseSamples; const ellipsePts=[]; for(let i=0;i<=bowlSamples;i++){ const a=Math.PI+(i/bowlSamples)*Math.PI; const cy=Math.sin(a); const verticalNorm=(cy+1)/2; const horizontalNorm=i/bowlSamples; const distHorizFromCenter=Math.abs(horizontalNorm-0.5)*2; const distVertFromTop=1-verticalNorm; const away=Math.min(1,Math.sqrt(distHorizFromCenter*distHorizFromCenter*0.55+distVertFromTop*distVertFromTop)); let downwardProfile=Math.pow(away,this.downwardExp); if(this.downwardProfile&&this.downwardProfile.length>1){ const arr=this.downwardProfile; const pos=away*(arr.length-1); const i0=Math.floor(pos); const i1=Math.min(arr.length-1,i0+1); const f=pos-i0; downwardProfile=arr[i0]+(arr[i1]-arr[i0])*f;} const bowlWeight=0.35+0.65*Math.pow(verticalNorm,this.bowlLateralExp); const shiftX=bend*this.maxLateral*this.bowlShiftFactor*bowlWeight; const shiftY=Math.abs(bend)*this.bowlDownMax*downwardProfile; const x=this.baseRefX+Math.cos(a)*this.bowlRadiusX+shiftX; const y=this.bowlCenterY+Math.sin(a)*this.bowlRadiusY+shiftY; ellipsePts.push({x,y}); } const leftSide=[]; const rightSide=[]; for(let i=0;i<=this.samples;i++){ const t=i/this.samples; let y=this.baseTopY+t*this.handleLength; const width=this.handleWidthTop+(this.handleWidthBottom-this.handleWidthTop)*Math.pow(t,this.widthExponent); const xOffset=lateral(t); if(t<this.neckBlendThreshold){ const blend=1-t/this.neckBlendThreshold; const bowlDownAtRim=Math.abs(bend)*this.bowlDownMax; y+=bowlDownAtRim*this.neckBlendFactor*blend;} leftSide.push({x:this.baseRefX-width*0.5+xOffset,y}); rightSide.push({x: this.baseRefX+width*0.5+xOffset, y}); } const path=[]; path.push(`M ${ellipsePts[0].x.toFixed(2)} ${ellipsePts[0].y.toFixed(2)}`); for(let i=1;i<ellipsePts.length-1;i++){ const p=ellipsePts[i]; const next=ellipsePts[i+1]; const mx=(p.x+next.x)/2; const my=(p.y+next.y)/2; path.push(`Q ${p.x.toFixed(2)} ${p.y.toFixed(2)} ${mx.toFixed(2)} ${my.toFixed(2)}`);} const last=ellipsePts[ellipsePts.length-1]; path.push(`L ${last.x.toFixed(2)} ${last.y.toFixed(2)}`); for(let i=0;i<rightSide.length-1;i++){ const p=rightSide[i]; const n=rightSide[i+1]; const mx=(p.x+n.x)/2; const my=(p.y+n.y)/2; path.push(`Q ${p.x.toFixed(2)} ${p.y.toFixed(2)} ${mx.toFixed(2)} ${my.toFixed(2)}`);} const lastRight=rightSide[rightSide.length-1]; path.push(`L ${lastRight.x.toFixed(2)} ${lastRight.y.toFixed(2)}`); const bottomLeft=leftSide[leftSide.length-1]; path.push(`L ${bottomLeft.x.toFixed(2)} ${bottomLeft.y.toFixed(2)}`); for(let i=leftSide.length-2;i>=1;i--){ const p=leftSide[i]; const prev=leftSide[i-1]; const mx=(p.x+prev.x)/2; const my=(p.y+prev.y)/2; path.push(`Q ${p.x.toFixed(2)} ${p.y.toFixed(2)} ${mx.toFixed(2)} ${my.toFixed(2)}`);} const topLeft=leftSide[0]; path.push(`L ${topLeft.x.toFixed(2)} ${topLeft.y.toFixed(2)}`); path.push('Z'); const d=path.join(' '); this.outlinePath.setAttribute('d',d); if(this.outlinePathInner) this.outlinePathInner.setAttribute('d',d); const rim=document.getElementById('spoon-rim-highlight'); if(rim) rim.setAttribute('d',d); const clipPath=document.getElementById('spoon-clip-path'); if(clipPath) clipPath.setAttribute('d',d); const bevel=document.getElementById('spoon-bevel'); if(bevel) bevel.setAttribute('d',d); const innerShadow=document.getElementById('spoon-inner-shadow'); if(innerShadow) innerShadow.setAttribute('d',d); }

    handleMouseMove(e){ if(this.isAnimating) return; this._lastMouseX=e.clientX; const w=window.innerWidth; const rel=(e.clientX-w/2)/(w/2); this.bendSpoon(rel); }
    handleTouchMove(e){ if(this.isAnimating) return; const t=e.touches[0]; const w=window.innerWidth; const rel=(t.clientX-w/2)/(w/2); this.bendSpoon(rel); }
    bendSpoon(intensity){ this.targetIntensity=Math.max(-1,Math.min(1,intensity)); }
    applySegmentTransforms(){
        const curved=Math.sign(this.currentIntensity)*Math.pow(Math.abs(this.currentIntensity),0.9);
        this.updateOutline(curved);
        const abs=Math.abs(curved);
        const strokeWidth=2.2+abs*this.strokeReactFactor;
        // Batch attributes
        if(!this._attrBatch) this._attrBatch=[];
        this._attrBatch.push([this.outlinePath,'stroke-width',strokeWidth.toFixed(2)]);
        const shade=Math.round(210-abs*90);
        this._attrBatch.push([this.outlinePath,'stroke',`rgb(${shade},${shade},${shade})`]);
        if(this.outlinePathInner){
            this._attrBatch.push([this.outlinePathInner,'stroke-width',(1+abs*0.3).toFixed(2)]);
            this._attrBatch.push([this.outlinePathInner,'stroke-opacity',(0.18+abs*0.25).toFixed(3)]);
        }
        this.flushAttrBatch();
    }
    flushAttrBatch(){ if(!this._attrBatch||!this._attrBatch.length) return; for(const [el,attr,val] of this._attrBatch){ el.setAttribute(attr,val);} this._attrBatch.length=0; }
    render(){
        requestAnimationFrame(()=>this.render());
        if(!this._fpsSamples) this._fpsSamples=[];
        const frameNow=performance.now();
        if(this._lastFrameTime){ const dt=frameNow-this._lastFrameTime; this._fpsSamples.push(dt); if(this._fpsSamples.length>40) this._fpsSamples.shift(); }
        this._lastFrameTime=frameNow;
        // Update idle state timer
        if(this.autoIdle){
            if(this._lastMouseX==null){ if(!this._idleStart) this._idleStart=frameNow; } else { this._idleStart=frameNow; }
            this._isIdle = (frameNow - (this._idleStart||frameNow))>2500;
        } else this._isIdle=false;
        if(this.freezeAnimation){
            this.currentIntensity=this.targetIntensity;
        } else {
            this.currentIntensity+= (this.targetIntensity-this.currentIntensity)*this.damping;
            if(Math.abs(this.currentIntensity)<0.0005) this.currentIntensity=0;
        }
        this.applySegmentTransforms();
        // Adaptive lighting interval
        let interval=30; // base
        if(this._fpsSamples.length>10){
            const avg = this._fpsSamples.reduce((a,b)=>a+b,0)/this._fpsSamples.length; // ms per frame
            const fps = 1000/avg;
            if(fps<40) interval=55; else if(fps>70) interval=18;
        }
        if(this._isIdle) interval*=1.4;
        const now=frameNow;
        if(now-this._lastLightUpdate>interval){
            this.updateMetallicLighting(this._lastMouseX);
            this._lastLightUpdate=now;
        }
        this.updateTransientEffects(frameNow);
    }
    updateTransientEffects(now){
        // After-glow rim modulation
        if(this._afterGlowActive){
            const rim=document.getElementById('spoon-rim-highlight');
            const elapsed=now-this._afterGlowStart;
            if(elapsed>this._afterGlowDuration){ this._afterGlowActive=false; }
            else if(rim){
                const t=elapsed/this._afterGlowDuration; // 0..1
                const pulse=Math.exp(-3*t)*Math.sin(t*Math.PI*4)*0.3; // quick ringing
                const add=(1-t)*0.18 + pulse; // fade + ring
                const base=parseFloat(rim.getAttribute('opacity')||'0');
                rim.setAttribute('opacity',Math.max(0,base+add).toFixed(3));
            }
        }
        // Ripples inside hotspot mask
        if(this._ripples.length){
            const mask=document.getElementById('hotspot-mask');
            if(mask){
                mask.querySelectorAll('circle[data-ripple="1"]').forEach(c=>c.remove());
                this._ripples=this._ripples.filter(r=> now-r.start < r.duration);
                this._ripples.forEach(r=>{
                    const t=(now-r.start)/r.duration; const ease=1-Math.pow(1-t,3);
                    const radius=25+140*ease;
                    const opacity=(1-t)*0.4;
                    const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
                    c.setAttribute('cx',r.x.toFixed(2));
                    c.setAttribute('cy',r.y.toFixed(2));
                    c.setAttribute('r',radius.toFixed(2));
                    c.setAttribute('fill',`rgba(255,255,255,${opacity.toFixed(3)})`);
                    c.setAttribute('data-ripple','1');
                    mask.appendChild(c);
                });
            }
        }
    }
    exportSVG(){ if(!this.svg) return; const clone=this.svg.cloneNode(true); clone.querySelectorAll('.dash-anim').forEach(n=>n.classList.remove('dash-anim')); const serialized=new XMLSerializer().serializeToString(clone); const blob=new Blob([serialized],{type:'image/svg+xml;charset=utf-8'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.download=`spoon-outline-${new Date().toISOString().replace(/[:.]/g,'-')}.svg`; a.href=url; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),3000); }
    resetSpoon(){ this.targetIntensity=0; }
    dramaticBend(direction='random'){ if(this.isAnimating) return; this.isAnimating=true; const dir= direction==='random' ? (Math.random()>0.5?1:-1) : (direction==='right'?1:-1); const extreme=1.1*dir; const rebound=-0.3*dir; this.targetIntensity=extreme; this.outlinePath.classList.add('dash-anim'); if(this.outlinePathInner) this.outlinePathInner.classList.add('dash-anim'); setTimeout(()=>{ this.targetIntensity=rebound; },220); setTimeout(()=>{ this.targetIntensity=0; },420); setTimeout(()=>{ this.isAnimating=false; this.outlinePath.classList.remove('dash-anim'); if(this.outlinePathInner) this.outlinePathInner.classList.remove('dash-anim'); this.triggerAfterGlow(); },650); }
    triggerAfterGlow(){ this._afterGlowActive=true; this._afterGlowStart=performance.now(); }
    spawnRipple(clientX,clientY){ if(!this.svg) return; const r=this.svg.getBoundingClientRect(); const x=clientX-r.left; const y=clientY-r.top; // only top region (bowl) roughly first 210px height
        if(y> (this.bowlCenterY+this.bowlRadiusY+40)) return; this._ripples.push({start:performance.now(),x,y,duration:750}); }
}

document.addEventListener('DOMContentLoaded',()=>{ const anim=new SpoonBendingAnimation(); const spoonEl=document.querySelector('.spoon'); if(spoonEl) spoonEl.addEventListener('click',e=>{ anim.dramaticBend(); anim.spawnRipple(e.clientX,e.clientY); }); document.addEventListener('keydown',e=>{ switch(e.key){ case 'ArrowLeft': anim.dramaticBend('left'); break; case 'ArrowRight': anim.dramaticBend('right'); break; case ' ': e.preventDefault(); anim.dramaticBend('random'); break; } }); document.getElementById('spoon-svg')?.addEventListener('click',e=>{ anim.spawnRipple(e.clientX,e.clientY); }); });
window.addEventListener('load',()=>{ const spoon=document.getElementById('spoon'); if(!spoon) return; spoon.style.opacity='0'; spoon.style.transform='scale(0.5) rotate(180deg)'; setTimeout(()=>{ spoon.style.transition='all 1s cubic-bezier(0.68,-0.55,0.265,1.55)'; spoon.style.opacity='1'; spoon.style.transform='translateY(40px)'; requestAnimationFrame(()=>{ requestAnimationFrame(()=>{ spoon.style.transition='opacity 0.9s ease-out, transform 0.9s cubic-bezier(0.68,-0.55,0.265,1.55)'; spoon.style.opacity='1'; spoon.style.transform='translateY(0px)'; }); }); },100); setTimeout(()=>{ spoon.style.transition='transform 0.1s ease-out'; },1100); });
// End clean file
