// ---- CONFIG ----
const XLSX_CONFIG = {
  sheetName: 'Sheet1',  // change if your sheet has a different name
  headerRowIndex: 0,    // 0-based row index for headers
  startColIndex: 0      // 0-based starting column
};

// ---------- Utils ----------
const $ = s => document.querySelector(s);
const isURL = v => /^https?:\/\//i.test(v || '');

// Robust CSV parser (handles quotes, commas, CRLF)
function parseCSV(text){
  const rows=[], row=[], len=text.length;
  let i=0, cur='', inQuotes=false;
  const pushCell=()=>{ row.push(cur); cur=''; };
  const pushRow=()=>{ if(row.length||cur!==''){ pushCell(); rows.push(row.slice()); row.length=0; } };
  while(i<len){
    const c=text[i];
    if(inQuotes){
      if(c==='"'){ if(text[i+1]==='"'){ cur+='"'; i++; } else { inQuotes=false; } }
      else { cur+=c; }
    } else {
      if(c==='"'){ inQuotes=true; }
      else if(c===','){ pushCell(); }
      else if(c==='\n'){ pushRow(); }
      else if(c!=='\r'){ cur+=c; }
    }
    i++;
  }
  pushRow();
  return rows.filter(r=>r.length&&!(r.length===1&&r[0]===''));
}

// ---------- State ----------
let headers = [];
let data    = [];
let view    = [];
let sortCol = 0, sortDir = 1;

// ---------- Loaders ----------
async function loadCSVUrl(url){
  const res = await fetch(url, {cache:'no-store'});
  if(!res.ok) throw new Error(`CSV not found (${res.status})`);
  const arr = parseCSV((await res.text()).trim());
  headers = arr.shift() || [];
  data = arr;
  applySearch($('#search').value || '');
}

async function loadXLSXUrl(url){
  if(typeof XLSX === 'undefined') throw new Error('SheetJS library not loaded');
  const res = await fetch(url, {cache:'no-store'});
  if(!res.ok) throw new Error(`XLSX not found (${res.status})`);
  const buf = await res.arrayBuffer();
  const wb  = XLSX.read(buf, {type:'array'});
  const name = wb.SheetNames.includes(XLSX_CONFIG.sheetName) ? XLSX_CONFIG.sheetName : wb.SheetNames[0];
  const ws  = wb.Sheets[name];
  const arr = XLSX.utils.sheet_to_json(ws, {header:1, raw:false});
  const H   = Math.max(0, XLSX_CONFIG.headerRowIndex|0);
  const S   = Math.max(0, XLSX_CONFIG.startColIndex|0);
  headers   = (arr[H]||[]).slice(S).map(v=>(v??'').toString().trim());
  data      = arr.slice(H+1)
    .filter(r=>(r||[]).some(c=>(c??'').toString().trim()!==''))
    .map(r=>headers.map((_,i)=>(r[S+i]??'').toString()));
  applySearch($('#search').value || '');
}

async function autoLoad(){
  try{ await loadXLSXUrl('data.xlsx'); return; }catch(e){ console.info('XLSX:', e.message); }
  try{ await loadCSVUrl('data.csv');   return; }catch(e){ console.info('CSV:',  e.message); }
  const tbody = $('#table tbody');
  tbody.innerHTML = '<tr><td style="padding:16px;color:#f87171">Could not load <code>data.xlsx</code> or <code>data.csv</code>. Place one of these files next to index.html.</td></tr>';
}

// ---------- Render ----------
function render(){
  if(headers.length){
    view.sort((a,b)=>{
      const A=(a[sortCol]||'').toString().toLowerCase();
      const B=(b[sortCol]||'').toString().toLowerCase();
      const nA=parseFloat(A.replace(/[^\d.-]/g,'')), nB=parseFloat(B.replace(/[^\d.-]/g,''));
      if(!isNaN(nA)&&!isNaN(nB)&&(/\d/.test(A)||/\d/.test(B))) return (nA-nB)*sortDir;
      return (A>B?1:A<B?-1:0)*sortDir;
    });
  }

  const thead=$('#table thead'); thead.innerHTML='';
  const trh=document.createElement('tr');
  headers.forEach((h,i)=>{
    const th=document.createElement('th');
    th.textContent=(h||`Col ${i+1}`)+(i===sortCol?(sortDir>0?' ↑':' ↓'):'');
    th.title='Sort by '+(h||`Col ${i+1}`);
    th.onclick=()=>{ sortCol===i?sortDir*=-1:(sortCol=i,sortDir=1); render(); };
    trh.appendChild(th);
  });
  thead.appendChild(trh);

  const tbody=$('#table tbody'); tbody.innerHTML='';
  view.forEach(r=>{
    const tr=document.createElement('tr');
    r.forEach(cell=>{
      const td=document.createElement('td');
      if(isURL(cell)){
        const a=document.createElement('a'); a.href=cell; a.textContent='Open'; a.target='_blank'; a.rel='noopener'; a.className='link';
        td.appendChild(a);
      } else {
        td.textContent=cell;
      }
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
}

function applySearch(q){
  const ql=(q||'').toLowerCase();
  view=data.filter(r=>!ql||r.some(c=>(c||'').toString().toLowerCase().includes(ql)));
  render();
}

// ---------- Events ----------
window.addEventListener('DOMContentLoaded', async ()=>{
  await autoLoad();
  $('#search').addEventListener('input', e=>applySearch(e.target.value));
});
