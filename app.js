(function(){

  /* ---------------- build 4-level tree: grupo -> classe -> subclasse -> [fármacos] ---------------- */
  function buildTree(data){
    const tree = {};
    data.forEach(d=>{
      tree[d.grupo] = tree[d.grupo] || {};
      tree[d.grupo][d.classe] = tree[d.grupo][d.classe] || {};
      tree[d.grupo][d.classe][d.subclasse] = tree[d.grupo][d.classe][d.subclasse] || [];
      tree[d.grupo][d.classe][d.subclasse].push(d);
    });
    return tree;
  }
  const TREE = buildTree(FARMACOS);
  function leafCount(node){
    if(Array.isArray(node)) return node.length;
    return Object.values(node).reduce((s,v)=>s+leafCount(v),0);
  }
  function shortLabel(str){ return str.split('—')[0].trim(); }
  function descLabel(str){
    const parts = str.split('—');
    if(parts.length<2) return str.trim();
    return parts[1].replace(/\s*\([^)]*\)\s*$/, '').trim();
  }

  /* ---------------- TABS ---------------- */
  document.querySelectorAll('.fm-tab').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('.fm-tab').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const view = btn.dataset.view;
      document.getElementById('view-map').style.display = view==='map' ? 'block':'none';
      document.getElementById('view-search').style.display = view==='search' ? 'block':'none';
    });
  });

  /* ================= MAPA MENTAL (mind map horizontal, expand/collapse) ================= */
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.getElementById('map-svg');
  const ROW_H = 34;
  const COL_W = 340;
  const MARGIN_L = 50;
  const MARGIN_T = 30;
  const COLOR = {grupo:'#1F4E45', classe:'#2F6F62', subclasse:'#6C9184', farmaco:'#C97B2E'};
  const GRAY = 'rgba(138,156,156,0.5)';

  const expanded = new Set(); // keyPaths expandidos (ramo escolhido)
  const leafVisited = new Set(); // fármacos já abertos no painel

  function activeColor(node){
    if(node.type==='farmaco') return leafVisited.has(node.keyPath) ? COLOR.farmaco : GRAY;
    return expanded.has(node.keyPath) ? COLOR[node.type] : GRAY;
  }

  function buildDisplayTree(){
    const root = {label:'FarmacoMap', type:'root', keyPath:'root', children:[]};
    Object.keys(TREE).sort((a,b)=>a.localeCompare(b,'pt')).forEach(g=>{
      root.children.push(buildGrupoNode(g));
    });
    return root;
  }
  function buildGrupoNode(g){
    const keyPath = 'g:'+g;
    const node = {label:g, type:'grupo', keyPath, count:leafCount(TREE[g])};
    if(expanded.has(keyPath)){
      node.children = Object.keys(TREE[g]).sort((a,b)=>a.localeCompare(b,'pt')).map(c=>buildClasseNode(g,c));
    }
    return node;
  }
  function buildClasseNode(g,c){
    const keyPath = 'c:'+g+'|||'+c;
    const node = {label:c, type:'classe', keyPath, count:leafCount(TREE[g][c])};
    if(expanded.has(keyPath)){
      node.children = Object.keys(TREE[g][c]).sort((a,b)=>a.localeCompare(b,'pt')).map(sc=>buildSubclasseNode(g,c,sc));
    }
    return node;
  }
  function buildSubclasseNode(g,c,sc){
    const keyPath = 's:'+g+'|||'+c+'|||'+sc;
    const drugs = TREE[g][c][sc];
    const node = {label:sc, type:'subclasse', keyPath, count:drugs.length};
    if(expanded.has(keyPath)){
      node.children = drugs.slice().sort((a,b)=>a.farmaco.localeCompare(b.farmaco,'pt')).map(d=>({
        label:d.farmaco, type:'farmaco', keyPath:'f:'+d.farmaco, data:d, children:null
      }));
    }
    return node;
  }

  function layout(node, depth, yCursor){
    node.x = MARGIN_L + depth*COL_W;
    if(node.children && node.children.length){
      let cursor = yCursor;
      node.children.forEach(child=>{
        const res = layout(child, depth+1, cursor);
        cursor = res.nextY;
      });
      const first = node.children[0], last = node.children[node.children.length-1];
      node.y = (first.y + last.y)/2;
      return {y:node.y, nextY:cursor};
    } else {
      node.y = yCursor + ROW_H/2;
      return {y:node.y, nextY:yCursor + ROW_H};
    }
  }

  function truncate(str,n){ return str.length>n ? str.slice(0,n-1)+'…' : str; }

  function el(tag, attrs, parent){
    const e = document.createElementNS(NS, tag);
    for(const k in attrs) e.setAttribute(k, attrs[k]);
    if(parent) parent.appendChild(e);
    return e;
  }

  function drawConnector(x1,y1,x2,y2,color){
    const midX = (x1+x2)/2;
    const d = `M ${x1} ${y1} C ${midX} ${y1} ${midX} ${y2} ${x2} ${y2}`;
    el('path', {class:'link-path', d, stroke:color}, svg);
  }

  function toggle(keyPath){
    if(expanded.has(keyPath)) expanded.delete(keyPath);
    else expanded.add(keyPath);
    render();
  }

  function drawNode(node, parent, delayIndex){
    const g = el('g', {class:'node-group'}, svg);
    g.style.animationDelay = (delayIndex*0.008)+'s';

    const nodeColor = activeColor(node);
    if(parent){
      drawConnector(parent.x+34, parent.y, node.x, node.y, nodeColor);
    }

    const isLeaf = node.type==='farmaco';
    const r = node.type==='grupo' ? 8 : node.type==='classe' ? 6.5 : node.type==='subclasse' ? 5.5 : 4.5;
    const circle = el('circle', {class:'node-circle', cx:node.x, cy:node.y, r, fill:nodeColor}, g);

    const labelClass = node.type+'-label';
    const label = el('text', {class:'node-label '+labelClass, x:node.x+14, y:node.y+4}, g);
    const labelText = (node.type==='farmaco'||node.type==='grupo') ? node.label : descLabel(node.label);
    label.textContent = truncate(labelText, node.type==='grupo'?34:node.type==='classe'?42:node.type==='subclasse'?48:30);

    const clickTarget = isLeaf ? ()=>openDrawer(node.data) : ()=>toggle(node.keyPath);
    circle.addEventListener('click', clickTarget);
    label.addEventListener('click', clickTarget);

    if(!isLeaf){
      const bbox = approxTextWidth(label.textContent, node.type);
      const badgeX = node.x + 14 + bbox + 10;
      const badgeG = el('g', {class:'toggle-badge'}, g);
      el('rect', {x:badgeX, y:node.y-9, width:34, height:18, rx:9}, badgeG);
      const isOpen = !!node.children;
      const t = el('text', {x:badgeX+17, y:node.y+4}, badgeG);
      t.textContent = isOpen ? '−' : ('+'+node.count);
      badgeG.addEventListener('click', clickTarget);
    }

    if(node.children){
      node.children.forEach((child,i)=> drawNode(child, node, delayIndex+i+1));
    }
  }

  function approxTextWidth(str, type){
    const perChar = type==='grupo' ? 8 : 7.2;
    const cap = type==='grupo'?34:type==='classe'?42:type==='subclasse'?48:30;
    return Math.min(str.length, cap) * perChar;
  }

  let zoom = 1;
  const ZOOM_MIN = 0.4, ZOOM_MAX = 2.2, ZOOM_STEP = 0.15;
  const mapScroll = document.getElementById('map-scroll');
  const zoomWrapper = document.getElementById('zoom-wrapper');
  let baseW = 900, baseH = 480;

  function applyZoom(){
    svg.style.transform = `scale(${zoom})`;
    zoomWrapper.style.width = (baseW*zoom)+'px';
    zoomWrapper.style.height = (baseH*zoom)+'px';
    document.getElementById('btn-zoom-reset').textContent = Math.round(zoom*100)+'%';
  }
  function setZoom(z){
    zoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, z));
    applyZoom();
  }
  document.getElementById('btn-zoom-in').addEventListener('click', ()=> setZoom(zoom+ZOOM_STEP));
  document.getElementById('btn-zoom-out').addEventListener('click', ()=> setZoom(zoom-ZOOM_STEP));
  document.getElementById('btn-zoom-reset').addEventListener('click', ()=> setZoom(1));
  mapScroll.addEventListener('wheel', (e)=>{
    if(!e.ctrlKey) return;
    e.preventDefault();
    setZoom(zoom - e.deltaY*0.001);
  }, {passive:false});

  function render(){
    const scrollLeft = mapScroll.scrollLeft, scrollTop = mapScroll.scrollTop;
    svg.innerHTML = '';
    const root = buildDisplayTree();
    const res = layout(root, 1, MARGIN_T);
    root.x = MARGIN_L; root.y = res.y;
    const totalHeight = res.nextY + MARGIN_T;
    const totalWidth = MARGIN_L + 5*COL_W + 260;
    baseW = totalWidth; baseH = Math.max(totalHeight, 480);
    svg.setAttribute('width', baseW);
    svg.setAttribute('height', baseH);

    // root node
    const rootG = el('g', {class:'node-group'}, svg);
    el('circle', {class:'root-circle', cx:root.x, cy:root.y, r:20}, rootG);
    const rootLabelOut = el('text', {class:'node-label grupo-label', x:root.x+30, y:root.y+5}, svg);
    rootLabelOut.textContent = 'FarmacoMap';

    root.children.forEach((child,i)=> drawNode(child, root, i));

    applyZoom();
    mapScroll.scrollLeft = scrollLeft; mapScroll.scrollTop = scrollTop;
  }

  document.getElementById('btn-collapse').addEventListener('click', ()=>{
    expanded.clear(); render();
  });

  render();

  /* drawer */
  const drawer = document.getElementById('drawer');
  const drawerContent = document.getElementById('drawer-content');
  function openDrawer(d){
    let html = `<div class="drawer-eyebrow">${d.grupo}</div>`;
    html += `<h2>${d.farmaco}</h2>`;
    html += fieldsHtml(d);
    drawerContent.innerHTML = html;
    drawer.classList.add('open');
    if(!leafVisited.has('f:'+d.farmaco)){
      leafVisited.add('f:'+d.farmaco);
      render();
    }
  }
  document.getElementById('drawer-close').addEventListener('click', ()=> drawer.classList.remove('open'));

  function fieldsHtml(d){
    let html = '';
    html += `<div class="drawer-field"><div class="fl">Classe (ATC)</div><div class="fv">${d.classe}</div></div>`;
    html += `<div class="drawer-field"><div class="fl">Subclasse (ATC)</div><div class="fv">${d.subclasse}</div></div>`;
    html += `<div class="drawer-field"><div class="fl">Uso clínico</div><div class="fv">${d.uso_clinico}</div></div>`;
    html += `<div class="drawer-field"><div class="fl">Mecanismo de ação</div><div class="fv">${d.mecanismo_acao}</div></div>`;
    if(d.apresentacoes && d.apresentacoes.length){
      html += `<div class="drawer-field"><div class="fl">Apresentações</div><div class="chip-list">${d.apresentacoes.map(a=>`<span class="chip">${a}</span>`).join('')}</div></div>`;
    }
    if(d.observacao){
      html += `<div class="drawer-field"><span class="badge retencao">${d.observacao}</span></div>`;
    }
    return html;
  }

  /* ================= BUSCA ================= */
  const selGrupo = document.getElementById('f-grupo');
  const selClasse = document.getElementById('f-classe');
  const selSubclasse = document.getElementById('f-subclasse');
  const inputText = document.getElementById('f-text');
  const cardGrid = document.getElementById('card-grid');
  const resultCount = document.getElementById('result-count');

  Object.keys(TREE).sort((a,b)=>a.localeCompare(b,'pt')).forEach(g=>{
    const opt = document.createElement('option');
    opt.value = g; opt.textContent = g;
    selGrupo.appendChild(opt);
  });

  function updateClasseOptions(){
    const g = selGrupo.value;
    selClasse.innerHTML = '<option value="">Todas as classes</option>';
    if(!g){ selClasse.disabled = true; updateSubclasseOptions(); return; }
    selClasse.disabled = false;
    Object.keys(TREE[g]).sort((a,b)=>a.localeCompare(b,'pt')).forEach(c=>{
      const opt = document.createElement('option');
      opt.value = c; opt.textContent = c;
      selClasse.appendChild(opt);
    });
    updateSubclasseOptions();
  }
  function updateSubclasseOptions(){
    const g = selGrupo.value, c = selClasse.value;
    selSubclasse.innerHTML = '<option value="">Todas as subclasses</option>';
    if(!g || !c){ selSubclasse.disabled = true; return; }
    selSubclasse.disabled = false;
    Object.keys(TREE[g][c]).sort((a,b)=>a.localeCompare(b,'pt')).forEach(sc=>{
      const opt = document.createElement('option');
      opt.value = sc; opt.textContent = sc;
      selSubclasse.appendChild(opt);
    });
  }
  function filterAndRenderCards(){
    const g = selGrupo.value, c = selClasse.value, sc = selSubclasse.value;
    const text = inputText.value.trim().toLowerCase();
    let results = FARMACOS.filter(d=>{
      if(g && d.grupo!==g) return false;
      if(c && d.classe!==c) return false;
      if(sc && d.subclasse!==sc) return false;
      if(text && !d.farmaco.toLowerCase().includes(text)) return false;
      return true;
    });
    results.sort((a,b)=>a.farmaco.localeCompare(b.farmaco,'pt'));
    resultCount.textContent = results.length + (results.length===1 ? ' fármaco encontrado' : ' fármacos encontrados');
    if(results.length===0){
      cardGrid.innerHTML = '<div class="empty-state">Nenhum fármaco corresponde a esse filtro.</div>';
      return;
    }
    cardGrid.innerHTML = results.map(d=>`
      <div class="drug-card" data-name="${d.farmaco}">
        <div class="dc-name">${d.farmaco}</div>
        <div class="dc-class">${shortLabel(d.classe)} &middot; ${descLabel(d.classe)}</div>
        <div class="dc-subclass">${descLabel(d.subclasse)}</div>
        <div class="dc-uso">${d.uso_clinico}</div>
      </div>
    `).join('');
    cardGrid.querySelectorAll('.drug-card').forEach(card=>{
      card.addEventListener('click', ()=>{
        const d = FARMACOS.find(x=>x.farmaco===card.dataset.name);
        document.querySelector('.fm-tab[data-view="map"]').click();
        openDrawer(d);
      });
    });
  }
  selGrupo.addEventListener('change', ()=>{ updateClasseOptions(); filterAndRenderCards(); });
  selClasse.addEventListener('change', ()=>{ updateSubclasseOptions(); filterAndRenderCards(); });
  selSubclasse.addEventListener('change', filterAndRenderCards);
  inputText.addEventListener('input', filterAndRenderCards);
  document.getElementById('f-clear').addEventListener('click', ()=>{
    selGrupo.value=''; updateClasseOptions(); inputText.value=''; filterAndRenderCards();
  });
  updateClasseOptions();
  filterAndRenderCards();

})();
