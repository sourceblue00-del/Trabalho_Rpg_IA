'use strict';
// ═══════════════════════════════════════════════════════════
//  FICHA.JS — Lógica da ficha de personagem (Ordem Paranormal)
// ═══════════════════════════════════════════════════════════

// ─────────────────────────────────────────────
//  ESTADO DO PERSONAGEM
// ─────────────────────────────────────────────
let char = {
    name: 'Novo Agente', player: '', class: 'combatente',
    origin: '', nex: 5,
    attrs: { agi:1, str:1, int:1, pre:1, vig:1 },
    skills: {},          // {id: {training:0, outros:0}}
    currentPV: 0, currentPE: 0, currentSAN: 0,
    defBonus: 0, speed: 9, protection: '', resistances: '',
    prestigio: 0, portrait: '',
    attacks: [], abilities: [], techniques: [], dominio: null,
    rituals: [], inventory: [],
    desc: { notes:'', appearance:'', personality:'', history:'', objective:'' }
};
SKILLS_DATA.forEach(s => { char.skills[s.id] = { training:0, outros:0 }; });

// ─────────────────────────────────────────────
//  CÁLCULOS
// ─────────────────────────────────────────────
const nexLevel = () => NEX_VALUES.indexOf(char.nex);
const cls      = ()  => CLASSES_DATA[char.class];
const attr     = (k) => char.attrs[k] || 0;

function maxPV()  {
    const c = cls(), lv = nexLevel(), v = attr(c.pvAttr);
    return c.pvBase + v + lv * (c.pvGain + v);
}
function maxPE()  {
    const c = cls(), lv = nexLevel(), p = attr(c.peAttr);
    return c.peBase + p + lv * (c.peGain + p);
}
function maxSAN() { const c = cls(); return c.sanBase + nexLevel() * c.sanGain; }
function peRound(){ return nexLevel() + 1; }
function equippedArmorBonus() {
    if (!char.inventory) return 0;
    return char.inventory.reduce((sum, it) => {
        if (it.equipado && it.defBonus) return sum + (parseInt(it.defBonus) || 0);
        return sum;
    }, 0);
}
function defense(){
    let base = 10 + attr('agi') + (parseInt(char.defBonus) || 0) + equippedArmorBonus();
    const ori = ALL_ORIGINS.find(o => o.name === char.origin);
    if (ori && ori.defBonus) base += ori.defBonus;
    return base;
}
function bloqueio(){
    const sk = char.skills['fortitude'];
    if (!sk || sk.training === 0) return '—';
    return TRAINING_BONUS[sk.training] + (sk.outros || 0);
}
function esquiva(){
    const sk = char.skills['reflexos'];
    if (!sk || sk.training === 0) return '—';
    return defense() + TRAINING_BONUS[sk.training] + (sk.outros || 0);
}
function skillBonus(id){ const s = char.skills[id]; return TRAINING_BONUS[s.training] + (s.outros || 0); }
function skillDice(id){
    const skill = SKILLS_DATA.find(s => s.id === id);
    const v = attr(skill.attr);
    return v === 0 ? '2d20↓' : `${v}d20`;
}
function expectedTrained(){ return cls().trainedCount(attr('int')); }
function countTrained(){ return Object.values(char.skills).filter(s => s.training > 0).length; }

// ─────────────────────────────────────────────
//  ATTRIBUTE PIPS (HUD bar visualization)
// ─────────────────────────────────────────────
function renderAttrPips() {
    const MAX = 5;
    ATTR_ORDER.forEach(k => {
        const container = document.getElementById(`pips-${k}`);
        if (!container) return;
        const v = attr(k);
        const color = ATTR_COLOR[k];
        container.innerHTML = '';
        for (let i = 1; i <= MAX; i++) {
            const pip = document.createElement('div');
            pip.className = 'attr-pip';
            if (i <= v) {
                pip.style.background = color;
                pip.style.boxShadow = `0 0 5px ${color}99`;
            }
            container.appendChild(pip);
        }
    });
}

// ─────────────────────────────────────────────
//  UI UPDATE — STATS
// ─────────────────────────────────────────────
function updateStats() {
    char.defBonus = parseInt(document.getElementById('def-bonus-input')?.value) || 0;
    char.speed    = parseInt(document.getElementById('speed-input')?.value) || 9;
    char.resistances = document.getElementById('resistances-input')?.value || '';

    // Proteção dinâmica a partir de armaduras equipadas
    const equippedArmors = (char.inventory||[]).filter(it => it.equipado && it.tipo);
    char.protection = equippedArmors.map(a => a.name).join(', ');
    const protEl = document.getElementById('protection-display');
    if (protEl) {
        if (equippedArmors.length) {
            protEl.innerHTML = equippedArmors.map((a, _) => {
                const idx = char.inventory.indexOf(a);
                const t = (window.ARMOR_TYPES||[]).find(x => x.id === a.tipo);
                return `<span class="prot-tag">
                    <span>${t?t.icon:'🛡️'}</span>
                    <strong>${sanitize(a.name)}</strong>
                    ${a.defBonus?`<em>+${a.defBonus} Def</em>`:''}
                    <button class="prot-tag-rem" onclick="toggleEquip(${idx})" title="Desequipar">✕</button>
                </span>`;
            }).join('');
        } else {
            protEl.innerHTML = '<span style="color:var(--muted);font-size:.7rem">Nenhuma armadura equipada</span>';
        }
    }

    const mPV = maxPV(), mPE = maxPE(), mSAN = maxSAN();
    char.currentPV  = Math.min(char.currentPV,  mPV);
    char.currentPE  = Math.min(char.currentPE,  mPE);
    char.currentSAN = Math.min(char.currentSAN, mSAN);

    setEl('pv-display',  `${char.currentPV} / ${mPV}`);
    setEl('pe-display',  `${char.currentPE} / ${mPE}`);
    setEl('san-display', `${char.currentSAN} / ${mSAN}`);
    fillBar('pv-fill',  char.currentPV,  mPV);
    fillBar('pe-fill',  char.currentPE,  mPE);
    fillBar('san-fill', char.currentSAN, mSAN);

    setEl('pe-round-val', peRound());
    setEl('def-val',  defense());
    setEl('blq-val',  bloqueio());
    setEl('esq-val',  esquiva());
    const _ab = equippedArmorBonus();
    setEl('def-formula', _ab > 0
        ? `10+AGI(${attr('agi')})+bôn.(${char.defBonus})+arm.(${_ab})`
        : `= 10 + AGI(${attr('agi')}) + bôn.(${char.defBonus})`);

    // Carga inventário
    const cargaUsada = (char.inventory||[])
        .filter(it => parseInt(it.categoria) >= 1)
        .reduce((s, it) => s + (it.espacos||1), 0);
    const cargaMax = 5 + (attr('str') * 3);
    setEl('carga-usada-val', cargaUsada);
    setEl('carga-max-val', cargaMax);

    // Contagem por categoria
    for (let c = 1; c <= 4; c++) {
        const count = (char.inventory||[]).filter(it => parseInt(it.categoria) === c).length;
        setEl(`cnt-cat${c}`, count);
    }

    // Proficiencies
    const profs = cls().proficiencies || [];
    const pfEl = document.getElementById('prof-tags');
    if (pfEl) pfEl.innerHTML = profs.map(p=>`<span class="prof-tag">${p}</span>`).join('');

    renderSkillsSummary();
    renderNexProgress();
    ATTR_ORDER.forEach(k => {
        setEl(`val-${k}`, attr(k));
    });
    renderAttrPips();

    autoSave();
}

function fillBar(id, val, max) {
    const el = document.getElementById(id);
    if (el) el.style.width = (max > 0 ? (val/max)*100 : 0) + '%';
}
function setEl(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
}

// ─────────────────────────────────────────────
//  UI UPDATE — SKILLS TABLE (renderiza no modal)
// ─────────────────────────────────────────────
function updateSkillsTable() {
    const tb = document.getElementById('skills-body');
    if (!tb) return;
    const ori = ALL_ORIGINS.find(o => o.name === char.origin) || { skills:[] };
    tb.innerHTML = '';
    SKILLS_DATA.forEach(skill => {
        const sk = char.skills[skill.id];
        const disabled = skill.trainedOnly && sk.training === 0;
        const isOriginSkill = ori.skills.includes(skill.id);
        const bonus = skillBonus(skill.id);
        const tr = document.createElement('tr');
        tr.className =
            (disabled ? 'sk-disabled' : '') +
            (sk.training > 0 ? ' sk-trained' : '') +
            (isOriginSkill ? ' sk-origin' : '');
        tr.innerHTML = `
            <td class="sk-name">${skill.name}${skill.carga?'<sup class="mark-carga">♦</sup>':''}${skill.trainedOnly?'<sup class="mark-trained">★</sup>':''}</td>
            <td class="tc"><span class="attr-pip attr-pip-${skill.attr}">${ATTR_ABBR[skill.attr]}</span></td>
            <td class="tc sk-dice">${skillDice(skill.id)}</td>
            <td>
                <select class="train-sel" data-id="${skill.id}" onchange="onTrainChange(this)">
                    ${TRAINING_NAMES.map((n,i)=>`<option value="${i}"${sk.training===i?' selected':''}>${n}</option>`).join('')}
                </select>
            </td>
            <td class="bonus-cell tc">+${TRAINING_BONUS[sk.training]}</td>
            <td class="tc"><input type="number" class="outros-inp" data-id="${skill.id}" value="${sk.outros||0}" onchange="onOutrosChange(this)" title="Bônus extra"></td>
            <td class="total-cell${sk.training>0?' total-trained':''}"">${bonus>=0?'+':''}${bonus}</td>
            <td class="tc"><button class="roll-btn" onclick="rollSkill('${skill.id}')"${disabled?' disabled':''}>🎲</button></td>`;
        tb.appendChild(tr);
    });
    renderSkillsSummary();
}

function renderSkillsSummary() {
    const n = countTrained(), exp = expectedTrained();
    setEl('trained-count', `${n} / ${exp}`);
}

// ─────────────────────────────────────────────
//  NEX PROGRESSION CARD
// ─────────────────────────────────────────────
function renderNexProgress() {
    const el = document.getElementById('nex-progress-card');
    if (!el) return;
    const c = cls();
    const nex = char.nex;
    const nexIdx = NEX_VALUES.indexOf(nex);

    // — Perícias
    const sk_now = countTrained();
    const sk_exp = expectedTrained();
    const sk_cls = (sk_now <= sk_exp) ? (sk_now === sk_exp ? 'ok' : 'miss') : 'warn';
    const sk_lbl = sk_now > sk_exp ? `⚠️ ${sk_now}/${sk_exp}` : `${sk_now}/${sk_exp}`;

    // — Habilidades de classe esperadas (1 por nível de NEX)
    const hb_exp = (c.nexTable || []).filter(e => e.nex <= nex).length;
    const hb_now = (char.abilities || []).length;
    const hb_cls = hb_now >= hb_exp ? 'ok' : (hb_now > 0 ? 'warn' : 'miss');

    // — Bônus de atributo acumulados
    const attrPattern = /\+1 Atributo|\+2 Pontos/i;
    const attr_exp = (c.nexTable || []).filter(e => e.nex <= nex && attrPattern.test(e.gains)).length;
    const attr_cls = attr_exp > 0 ? 'ok' : 'dim';

    // — Domínio (transformado)
    let domHtml = '';
    if (char.class === 'transformado') {
        const hasDom = !!(char.dominio && char.dominio.name);
        domHtml = `<span class="nex-prog-pill ${hasDom ? 'ok' : 'warn'}">🌀 Domínio ${hasDom ? '✓ Definido' : '⚠️ Não definido'}</span>`;
    }

    // — Rituais (ocultista)
    let rituaisHtml = '';
    if (char.class === 'ocultista') {
        const maxCirc = nex >= 50 ? 4 : nex >= 30 ? 3 : nex >= 15 ? 2 : 1;
        const ritNow  = (char.rituals || []).length;
        rituaisHtml = `<span class="nex-prog-pill ok">🕮 Até ${maxCirc}° Círculo</span>`;
        rituaisHtml += `<span class="nex-prog-pill ${ritNow > 0 ? 'ok' : 'dim'}">✨ ${ritNow} ritual${ritNow !== 1 ? 'is' : ''}</span>`;
    }

    // — Técnicas inatas (feiticeiro)
    let feiticHtml = '';
    if (char.class === 'feiticeiro') {
        const tecNow = (char.techniques || []).length;
        feiticHtml = `<span class="nex-prog-pill ${tecNow > 0 ? 'ok' : 'dim'}">🔮 ${tecNow} técnica${tecNow !== 1 ? 's' : ''} inata${tecNow !== 1 ? 's' : ''}</span>`;
    }

    // — Próximo NEX
    const nextRow = (c.nexTable || []).find(e => e.nex > nex);
    const nextHtml = nextRow
        ? `<span class="nex-prog-next">▶ Próximo (NEX ${nextRow.nex}%): ${nextRow.gains}</span>`
        : `<span class="nex-prog-next" style="color:var(--accent)">NEX máximo atingido!</span>`;

    el.innerHTML = `
        <span class="nex-prog-pill ${sk_cls}">📖 Perícias ${sk_lbl}</span>
        <span class="nex-prog-pill ${hb_cls}">⚡ Habilidades ${hb_now}/${hb_exp}</span>
        <span class="nex-prog-pill ${attr_cls}">💪 +${attr_exp} Attr</span>
        ${domHtml}
        ${rituaisHtml}
        ${feiticHtml}
        ${nextHtml}
    `;
}


// ─────────────────────────────────────────────
//  ORIGIN INFO BOX
// ─────────────────────────────────────────────
function updateOriginBox() {
    const box = document.getElementById('origin-info-box');
    if (!box) return;
    const ori = ALL_ORIGINS.find(o => o.name === char.origin);
    if (!ori || !ori.power) { box.style.display = 'none'; return; }
    box.style.display = 'block';
    let nexSection = '';
    if (ori.nexHints && ori.nexHints.length) {
        const currentHints = ori.nexHints.filter(h => h.nex <= char.nex);
        const nextHint = ori.nexHints.find(h => h.nex > char.nex);
        nexSection = `<details style="margin-top:6px"><summary style="font-size:.72rem;color:var(--accent);cursor:pointer;user-select:none">📈 Progressão NEX</summary><div style="margin-top:4px">`;
        if (currentHints.length) {
            nexSection += currentHints.map(h =>
                `<div style="border-left:2px solid var(--accent);padding:2px 6px;margin-bottom:3px;font-size:.73rem">
                    <strong style="color:var(--accent)">${h.nex}%</strong> — ${sanitize(h.gains)}
                </div>`
            ).join('');
        }
        if (nextHint) {
            nexSection += `<div style="border-left:2px solid var(--muted);padding:2px 6px;margin-bottom:3px;font-size:.73rem;opacity:.6">
                <strong style="color:var(--muted)">Próximo: NEX ${nextHint.nex}%</strong> — ${sanitize(nextHint.gains)}
            </div>`;
        }
        nexSection += `</div></details>`;
    }
    box.innerHTML = `<span class="origin-src">[${ori.source}] ${ori.name}</span>
        <p class="origin-power">${sanitize(ori.power)}</p>
        ${ori.skills.length ? `<p class="origin-skills">Perícias: <strong>${ori.skills.map(id=>SKILLS_DATA.find(s=>s.id===id)?.name||id).join(', ')}</strong></p>` : ''}
        ${nexSection}`;
}

// ─────────────────────────────────────────────
//  PATENTE
// ─────────────────────────────────────────────
function parseLimites(str) {
    const out = {1:0, 2:0, 3:0, 4:0};
    if (!str) return out;
    // format: "Cat I: 3 — Cat II: 2 — Cat III: 1"
    const remap = {'I':1,'II':2,'III':3,'IV':4};
    str.split(/—|—|-/).forEach(part => {
        const m = part.match(/Cat\s*([IVi]+)\s*[:=]\s*(\d+)/i);
        if (m) {
            const n = remap[m[1].toUpperCase()];
            if (n) out[n] = parseInt(m[2]);
        }
    });
    return out;
}
function updatePatente() {
    char.prestigio = parseInt(document.getElementById('prestigio-input')?.value) || 0;
    let pt = PATENTES[0];
    PATENTES.forEach(p => { if (char.prestigio >= p.min) pt = p; });
    setEl('patente-name',    pt.name);
    setEl('patente-credito', pt.credito);
    setEl('patente-limites', pt.limites);
    const lims = parseLimites(pt.limites);
    for (let c = 1; c <= 4; c++) setEl(`lim-cat${c}`, lims[c] || 0);
    autoSave();
}

// ─────────────────────────────────────────────
//  EVENTOS
// ─────────────────────────────────────────────
function changeAttr(k, delta) {
    const nv = attr(k) + delta;
    if (nv < 0 || nv > 5) return;
    char.attrs[k] = nv;
    renderAttrPips();
    updateStats();
    updateSkillsTable();
}
function changeStat(stat, delta) {
    const mx = { pv: maxPV, pe: maxPE, san: maxSAN };
    const key = `current${stat.toUpperCase()}`;
    char[key] = Math.min(mx[stat](), Math.max(0, char[key] + delta));
    updateStats();
}
function onClassChange() {
    char.class = document.getElementById('char-class').value;
    char.currentPV = maxPV(); char.currentPE = maxPE(); char.currentSAN = maxSAN();
    updateStats(); updateSkillsTable();
}
function onNexChange() {
    const prevNex = char.nex;
    const newNex  = parseInt(document.getElementById('char-nex').value);
    char.nex = newNex;
    char.currentPV = maxPV(); char.currentPE = maxPE(); char.currentSAN = maxSAN();
    updateStats();
    if (newNex > prevNex) {
        showNexLevelUp(prevNex, newNex);
        updateOriginBox(); // refresh nexHints display
    }
}
function showNexLevelUp(prevNex, newNex) {
    const c = CLASSES_DATA[char.class];
    const ori = ALL_ORIGINS.find(o => o.name === char.origin);
    const classRows = (c?.nexTable || []).filter(row => row.nex > prevNex && row.nex <= newNex);
    const oriRows   = (ori?.nexHints || []).filter(row => row.nex > prevNex && row.nex <= newNex);
    if (!classRows.length && !oriRows.length) return;

    const buildRows = (title, color, rows, nexLabel) =>
        rows.map(row =>
            `<div style="border-left:3px solid ${color};padding:5px 10px;margin-bottom:5px;background:var(--card);border-radius:0 4px 4px 0">
                <span style="color:${color};font-weight:700;font-size:.76rem">${nexLabel ? `${title} — ` : ''}NEX ${row.nex}%</span>
                ${title && nexLabel ? '' : `<span style="color:var(--muted);font-size:.72rem"> — ${title}</span>`}
                <p style="margin:2px 0 0;font-size:.79rem;color:var(--text)">${sanitize(row.gains)}</p>
            </div>`
        ).join('');

    let body = '';
    if (classRows.length) {
        body += `<p style="font-size:.72rem;text-transform:uppercase;letter-spacing:.5px;color:var(--accent);margin:0 0 5px">${c?.label || 'Classe'}</p>`;
        body += buildRows('', 'var(--accent)', classRows, false);
        if (c?.attrBonus) body += `<p style="font-size:.74rem;color:var(--muted);margin:4px 0 8px">🎯 Atributos da classe: <strong style="color:var(--accent)">${c.attrBonus.join(', ')}</strong></p>`;
    }
    if (oriRows.length) {
        body += `<p style="font-size:.72rem;text-transform:uppercase;letter-spacing:.5px;color:#f39c12;margin:8px 0 5px">Origem — ${ori.name}</p>`;
        body += buildRows('', '#f39c12', oriRows, false);
    }

    openBaseModal(`📈 NEX ${prevNex}% → ${newNex}% — Você subiu!`, `<div>${body}</div>`, null);
    document.getElementById('modal-save-btn').style.display = 'none';
}
function onOriginChange() {
    char.origin = document.getElementById('char-origin').value;
    updateOriginBox();
    updateSkillsTable();
    updateStats();
}
function onHeaderChange() {
    char.name   = document.getElementById('char-name').value;
    char.player = document.getElementById('player-name').value;
    autoSave();
}
function onTrainChange(el) {
    char.skills[el.dataset.id].training = parseInt(el.value);
    updateSkillsTable(); updateStats();
}
function onOutrosChange(el) {
    char.skills[el.dataset.id].outros = parseInt(el.value) || 0;
    updateSkillsTable(); autoSave();
}
function onDescChange() {
    ['notes','appearance','personality','history','objective'].forEach(k => {
        const el = document.getElementById(`desc-${k}`);
        if (el) char.desc[k] = el.value;
    });
    autoSave();
}

// ─────────────────────────────────────────────
//  TABS
// ─────────────────────────────────────────────
function switchTab(id, btn) {
    document.querySelectorAll('.rpanel-pane').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.rpanel-tab').forEach(b => b.classList.remove('active'));
    document.getElementById('tab-' + id)?.classList.add('active');
    if (btn) btn.classList.add('active');
}
function switchRTab(id, btn) { switchTab(id, btn); }
window.switchTab  = switchTab;
window.switchRTab = switchRTab;
let currentAbilityCat = 'all';
function switchAbilityCat(cat, btn) {
    currentAbilityCat = cat;
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderAbilities();
}

// ─────────────────────────────────────────────
//  DICE ROLLER
// ─────────────────────────────────────────────
function rollSkill(id) {
    const skill = SKILLS_DATA.find(s => s.id === id);
    const v = attr(skill.attr);
    const n = v === 0 ? 2 : v;
    const rolls = Array.from({length:n}, () => Math.floor(Math.random()*20)+1);
    const best  = v === 0 ? Math.min(...rolls) : Math.max(...rolls);
    const bonus = skillBonus(id);
    const total = best + bonus;
    const tag   = v === 0 ? ' (pior)' : '';
    toast(`🎲 <strong>${skill.name}</strong>: [${rolls.join(', ')}]${tag} = ${best} + ${bonus} = <b class="roll-result">${total}</b>`);
}
function rollDice(expr) {
    // Parses "2d6+3" or "1d4" etc.
    const m = expr.match(/^(\d+)d(\d+)([+-]\d+)?$/i);
    if (!m) return { total: parseInt(expr)||0, detail: expr };
    const n = parseInt(m[1]), d = parseInt(m[2]), mod = parseInt(m[3]||'0');
    const rolls = Array.from({length:n}, ()=>Math.floor(Math.random()*d)+1);
    return { total: rolls.reduce((a,b)=>a+b,0)+mod, detail:`[${rolls.join('+')}]${mod?`+${mod}`:''}` };
}
function rollAttack(idx) {
    const atk = char.attacks[idx];
    if (!atk) return;
    const dmgRoll = rollDice(atk.damage || '1d4');
    const critNum = parseInt(atk.critico) || 20;
    const atkRoll = Math.floor(Math.random()*20)+1;
    const isCrit  = atkRoll >= critNum;
    const finalDmg = isCrit ? dmgRoll.total*(atk.multiplicador||2) : dmgRoll.total;
    let msg = `⚔️ <strong>${sanitize(atk.name)}</strong>: ${isCrit?'<b class="crit">CRÍTICO!</b> ':''}<span>Ataque ${atkRoll}${atk.atk_bonus>0?` +${atk.atk_bonus}`:''}${isCrit?` × ${atk.multiplicador||2}`:''}</span> | Dano ${dmgRoll.detail} = <b class="roll-result">${finalDmg}</b>`;
    if (atk.dano_extra && atk.dano_extra.length) {
        atk.dano_extra.forEach(e => {
            const er = rollDice(e.dado || '1d4');
            msg += ` + <em>${sanitize(e.tipo)||'extra'}</em> ${er.detail}=<b>${isCrit?er.total*(atk.multiplicador||2):er.total}</b>`;
        });
    }
    toast(msg);
    if (window.showRollPopup) showRollPopup(finalDmg, `Ataque: ${atkRoll}${isCrit?' 💥 CRÍTICO':''}`, sanitize(atk.name));
}

// ─────────────────────────────────────────────
//  RENDER — ATTACKS
// ─────────────────────────────────────────────
function renderAttacks() {
    const el = document.getElementById('attacks-list');
    if (!el) return;
    if (!char.attacks.length) { el.innerHTML = empty('⚔️','Nenhum ataque. Clique em + Adicionar.'); return; }
    el.innerHTML = char.attacks.map((a, i) => `
        <div class="item-card">
            <div class="item-card-header">
                <span class="item-name">⚔️ ${sanitize(a.name)}</span>
                <div class="item-actions">
                    <button class="ic-btn" onclick="rollAttack(${i})" title="Rolar">🎲</button>
                    <button class="ic-btn" onclick="openAttackModal(${i})" title="Editar">✏️</button>
                    <button class="ic-btn danger" onclick="removeItem('attacks',${i})">🗑️</button>
                </div>
            </div>
            <div class="item-detail">
                <span class="detail-tag">${sanitize(a.damage||'—')}</span>
                <span class="detail-tag">Crit ${a.critico||20}/×${a.multiplicador||2}</span>
                <span class="detail-tag">${sanitize(a.damage_type||'—')}</span>
                ${a.pericia?`<span class="detail-tag">${sanitize(a.pericia)}</span>`:''}
                ${a.alcance?`<span class="detail-tag">${sanitize(a.alcance)}</span>`:''}
                ${a.atk_bonus?`<span class="detail-tag">+${a.atk_bonus} bônus</span>`:''}
            </div>
            ${a.notes?`<p class="item-notes">${sanitize(a.notes)}</p>`:''}
            ${a.dano_extra && a.dano_extra.length ? `<p class="item-notes">Dano extra: ${a.dano_extra.map(e=>`${sanitize(e.dado)} ${sanitize(e.tipo)}`).join(' | ')}</p>` : ''}
        </div>`).join('');
}

// ─────────────────────────────────────────────
//  RENDER — ABILITIES
// ─────────────────────────────────────────────
function abilityTypeMeta(a, arr) {
    const t = arr === 'techniques' ? 'TecnicaInata' : (a.type || 'Classe');
    const map = {
        'TecnicaInata':    { icon:'🔮', label:'Inata',      color:'#f39c12' },
        'ExpansaoDominio': { icon:'🌀', label:'Domínio',    color:'#9b59b6' },
        'PoderParanormal': { icon:'👁️',  label:'Paranormal', color:'#00cfff' },
        'Classe':          { icon:'⚡',  label:'Classe',     color:'#3b82f6' },
        'Costume':         { icon:'✨',  label:'Custom',     color:'#6b7280' }
    };
    return map[t] || map['Classe'];
}

function renderAbilities() {
    const el = document.getElementById('abilities-list');
    if (!el) return;
    const cat = currentAbilityCat;
    const parts = [];

    // Expansão de Domínio (objeto único)
    if (char.dominio && (cat === 'all' || cat === 'dominio')) {
        // Detecta se esta expansão está ativa e o tipo de base de rodadas
        const isAtivo = _dominioAtivo && _dominioAtivo.name === char.dominio.name;
        // baseRodadas: Incompleta=1, Completa/SemBarreiras/outros=3
        const baseRodadas = (char.dominio.name || '').toLowerCase().includes('incompleta') ? 1 : 3;
        const ativarBtn = isAtivo
            ? `<button class="btn btn-sm btn-ghost" style="background:rgba(155,89,182,.25);color:#bc8cff;border-color:rgba(155,89,182,.5)" onclick="desativarDominio()">⏹ Desativar</button>`
            : `<button class="btn btn-sm btn-accent" style="background:rgba(155,89,182,.35);border-color:#9b59b6" onclick="ativarDominio()">▶ Ativar</button>`;
        parts.push(`<div class="item-card" style="border-left:3px solid #9b59b6${isAtivo?' box-shadow:0 0 10px rgba(155,89,182,.3)':''}">
            <div class="item-card-header">
                <span class="item-name">🌀 ${sanitize(char.dominio.name)}</span>
                <div class="item-actions">
                    ${ativarBtn}
                    <button class="ic-btn" onclick="openExpansaoModal()">✏️</button>
                    <button class="ic-btn danger" onclick="char.dominio=null;renderAbilities();autoSave()">🗑️</button>
                </div>
            </div>
            <div class="item-detail collapse-toggle" onclick="toggleCollapse(this)">
                <span class="detail-tag" style="background:#9b59b622;color:#bc8cff;border-color:#9b59b644">🌀 Domínio</span>
                ${char.dominio.pe_cost?`<span class="detail-tag pe-tag">${char.dominio.pe_cost} PE</span>`:''}
                ${isAtivo ? `<span class="detail-tag" style="background:rgba(155,89,182,.2);color:#bc8cff;border-color:rgba(155,89,182,.4);animation:domPulse 2s infinite">🔴 Ativo</span>` : ''}
                <span class="collapse-arrow">▾</span>
            </div>
            <div class="item-desc-body"><p class="item-notes">${sanitize(char.dominio.desc||'')}</p></div>
        </div>`);
    }
    // Técnicas Inatas
    char.techniques.forEach((t, i) => {
        if (cat === 'all' || cat === 'tecnica') parts.push(abilityCard(t, i, 'techniques'));
    });
    // Habilidades de classe + personalizadas
    char.abilities.forEach((a, i) => {
        if (cat === 'all' || cat === 'classe') parts.push(abilityCard(a, i, 'abilities'));
    });

    if (!parts.length) {
        const emptyData = {
            all:     ['✨','Nenhuma habilidade ou poder. Clique em + Adicionar.'],
            tecnica: ['🔮','Nenhuma técnica inata. Clique em + Do Sistema para ver o catálogo.'],
            dominio: ['🌀','Expansão de Domínio ainda não definida.'],
            classe:  ['⚡','Nenhuma habilidade de classe. Clique em + Do Sistema.']
        };
        const [icon, msg] = emptyData[cat] || emptyData.all;
        el.innerHTML = empty(icon, msg);
        if (cat === 'dominio') el.innerHTML += `<button class="btn btn-accent" style="margin:8px auto;display:block" onclick="openExpansaoModal()">Definir Expansão de Domínio</button>`;
        return;
    }
    el.innerHTML = parts.join('');
}

function abilityCard(a, i, arr) {
    const tm       = abilityTypeMeta(a, arr);
    const peBadge  = a.pe > 0 ? `<span class="detail-tag pe-tag">${a.pe} PE</span>` : '';
    const typeBadge = `<span class="detail-tag" style="background:${tm.color}22;color:${tm.color};border-color:${tm.color}55">${tm.icon} ${tm.label}</span>`;
    const personagem = a.personagem ? `<span class="detail-tag" style="color:var(--muted);font-style:italic">👤 ${sanitize(a.personagem)}</span>` : '';
    return `<div class="item-card">
        <div class="item-card-header">
            <span class="item-name">${tm.icon} ${sanitize(a.name)}</span>
            <div class="item-actions">
                <button class="ic-btn danger" onclick="removeItem('${arr}',${i})">🗑️</button>
            </div>
        </div>
        <div class="item-detail collapse-toggle" onclick="toggleCollapse(this)">
            ${typeBadge}
            ${peBadge}
            ${a.action?`<span class="detail-tag">${sanitize(a.action)}</span>`:''}
            ${a.source?`<span class="detail-tag src-tag">${sanitize(a.source)}</span>`:''}
            ${personagem}
            <span class="collapse-arrow">▾</span>
        </div>
        <div class="item-desc-body">
            <p class="item-notes">${sanitize(a.desc)}</p>
        </div>
    </div>`;
}

// ─────────────────────────────────────────────
//  RENDER — RITUALS
// ─────────────────────────────────────────────
function renderRituals() {
    const el = document.getElementById('rituals-list');
    if (!el) return;
    if (!char.rituals.length) { el.innerHTML = empty('🔮','Nenhum ritual. Clique em + Adicionar.'); return; }
    el.innerHTML = char.rituals.map((r,i) => {
        const pe = CIRCLE_PE[parseInt(r.circulo)||0] || 1;
        return `<div class="item-card">
            <div class="item-card-header">
                <span class="item-name">🔮 ${sanitize(r.name)}</span>
                <div class="item-actions">
                    <button class="ic-btn" onclick="openRitualModal(${i})">✏️</button>
                    <button class="ic-btn danger" onclick="removeItem('rituals',${i})">🗑️</button>
                </div>
            </div>
            <div class="item-detail">
                <span class="detail-tag elem-tag">${sanitize(r.elemento||'—')}</span>
                <span class="detail-tag">${CIRCLES[r.circulo]||'1° Círculo'}</span>
                <span class="detail-tag pe-tag">${pe} PE</span>
                ${r.execucao?`<span class="detail-tag">${sanitize(r.execucao)}</span>`:''}
                ${r.alcance?`<span class="detail-tag">${sanitize(r.alcance)}</span>`:''}
                ${r.resistencia&&r.resistencia!=='Nenhuma'?`<span class="detail-tag">${sanitize(r.resistencia)}</span>`:''}
            </div>
            ${r.desc?`<p class="item-notes collapse-toggle" onclick="toggleCollapse(this)">${sanitize(r.desc)} <span class="collapse-arrow">▾</span></p>`:''}
        </div>`;
    }).join('');
}

// ─────────────────────────────────────────────
//  RENDER — INVENTORY
// ─────────────────────────────────────────────
function renderInventory() {
    const el = document.getElementById('inventory-list');
    if (!el) return;
    if (!char.inventory.length) { el.innerHTML = empty('📦','Nenhum item. Clique em + Adicionar.'); return; }
    el.innerHTML = char.inventory.map((item,i) => _buildInvItemHTML(item, i)).join('');
}

function _buildInvItemHTML(item, i) {
    const armorType = (window.ARMOR_TYPES||[]).find(t => t.id === (item.tipo||''));
    const isArmor   = armorType && armorType.id !== '';
    const cats      = ['Cat 0','Cat I','Cat II','Cat III','Cat IV'];

    if (isArmor) {
        const defLabel = item.defBonus > 0 ? `+${item.defBonus} Defesa` : armorType.label;
        return `<div class="armor-card${item.equipado?' is-equipped':''}">
            <div class="armor-card-top">
                <span class="armor-card-icon">${armorType.icon}</span>
                <div class="armor-card-info">
                    <span class="armor-card-name">${sanitize(item.name)}</span>
                    <span class="armor-card-type">${armorType.label} · ${cats[parseInt(item.categoria)||0]} · ${item.espacos||1} esp.</span>
                </div>
                <span class="armor-card-badge">${defLabel}</span>
            </div>
            <div class="armor-toggle-row">
                <label class="armor-toggle-lbl${item.equipado?' on':''}">
                    <input type="checkbox" ${item.equipado?'checked':''} onchange="toggleEquip(${i})">
                    ${item.equipado ? 'Equipado — somando à Defesa' : 'Desequipado'}
                </label>
                <div class="armor-card-actions">
                    <button class="ic-btn" onclick="openItemModal(${i})">✏️</button>
                    <button class="ic-btn danger" onclick="removeItem('inventory',${i})">🗑️</button>
                </div>
            </div>
            ${item.desc?`<div style="padding:4px 10px 7px;font-size:.72rem;color:var(--muted);line-height:1.45">${sanitize(item.desc)}</div>`:''}
        </div>`;
    }

    return `<div class="item-card${item.equipado?' equipped-card':''}">
        <div class="item-card-header">
            <label class="equip-label">
                <input type="checkbox" ${item.equipado?'checked':''} onchange="toggleEquip(${i})">
                <span class="item-name">${sanitize(item.name)}</span>
            </label>
            <div class="item-actions">
                <button class="ic-btn" onclick="openItemModal(${i})">✏️</button>
                <button class="ic-btn danger" onclick="removeItem('inventory',${i})">🗑️</button>
            </div>
        </div>
        <div class="item-detail">
            <span class="detail-tag">${cats[parseInt(item.categoria)||0]}</span>
            <span class="detail-tag">${item.espacos||1} espaço${(item.espacos||1)>1?'s':''}</span>
        </div>
        ${item.desc?`<p class="item-notes">${sanitize(item.desc)}</p>`:''}
    </div>`;
}

// ─────────────────────────────────────────────
//  MODAL SYSTEM
// ─────────────────────────────────────────────
let modalSaveCallback = null;
function openBaseModal(title, bodyHTML, saveCallback) {
    modalSaveCallback = saveCallback;
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHTML;
    const saveBtn = document.getElementById('modal-save-btn');
    if (saveBtn) saveBtn.style.display = '';   // sempre restaura antes de abrir
    document.getElementById('modal-overlay').classList.add('active');
}
function closeModal() {
    document.getElementById('modal-overlay').classList.remove('active');
    modalSaveCallback = null;
}
function closeModalOutside(e) { if (e.target === document.getElementById('modal-overlay')) closeModal(); }
function saveModal() { if (modalSaveCallback) modalSaveCallback(); }

// ─────────────────────────────────────────────
//  MODAL — ATTACKS
// ─────────────────────────────────────────────
function openAttackModal(idx) {
    const a = idx !== undefined ? char.attacks[idx] : null;
    openBaseModal(a ? 'Editar Ataque' : 'Novo Ataque', buildAttackForm(a), () => {
        const val = (id) => document.getElementById(id)?.value || '';
        const intVal = (id) => parseInt(document.getElementById(id)?.value) || 0;
        const newAtk = {
            name: val('atk-name'), damage: val('atk-damage'),
            critico: intVal('atk-critico') || 20, multiplicador: intVal('atk-multi') || 2,
            atk_bonus: intVal('atk-bonus'), damage_type: val('atk-type'),
            alcance: val('atk-alcance'), pericia: val('atk-pericia'),
            dmg_attr: val('atk-attr'), notes: val('atk-notes'),
            dano_extra: collectDanoExtra()
        };
        if (!newAtk.name) { toast('⚠️ Nome obrigatório.'); return; }
        if (idx !== undefined) char.attacks[idx] = newAtk; else char.attacks.push(newAtk);
        renderAttacks(); autoSave(); closeModal();
    });
}
function buildAttackForm(a) {
    const v = (x) => a ? (x||'') : '';
    const n = (x, def) => a ? (x!==undefined?x:def) : def;
    const typeOpts = DAMAGE_TYPES.map(t=>`<option${(a?.damage_type||'')==t?' selected':''}>${t}</option>`).join('');
    const skillOpts = ATTACK_SKILLS.map(s=>`<option${(a?.pericia||'')==s?' selected':''}>${s}</option>`).join('');
    const attrOpts  = DAMAGE_ATTRS.map(s=>`<option${(a?.dmg_attr||'')==s?' selected':''}>${s}</option>`).join('');
    const extras = (a?.dano_extra||[]).map((e,i)=>danoExtraRow(e.dado,e.tipo,i)).join('');
    return `
    <div class="mf-row">
        <div class="mf-col"><label>Nome*</label><input id="atk-name" type="text" value="${sanitize(v(a?.name))}"></div>
    </div>
    <div class="mf-row">
        <div class="mf-col"><label>Dano</label><input id="atk-damage" type="text" value="${sanitize(v(a?.damage)||'1d4')}" placeholder="ex: 1d8+2"></div>
        <div class="mf-col"><label>Crítico</label><input id="atk-critico" type="number" value="${n(a?.critico,20)}" min="2" max="20"></div>
        <div class="mf-col"><label>Multiplicador</label><input id="atk-multi" type="number" value="${n(a?.multiplicador,2)}" min="2"></div>
    </div>
    <div class="mf-row">
        <div class="mf-col"><label>Ataque Bônus</label><input id="atk-bonus" type="number" value="${n(a?.atk_bonus,0)}"></div>
        <div class="mf-col"><label>Tipo de Dano</label><select id="atk-type"><option value="">—</option>${typeOpts}</select></div>
    </div>
    <div class="mf-row">
        <div class="mf-col"><label>Alcance</label><input id="atk-alcance" type="text" value="${sanitize(v(a?.alcance))||'Corpo a corpo'}" ></div>
        <div class="mf-col"><label>Perícia</label><select id="atk-pericia"><option value="">—</option>${skillOpts}</select></div>
        <div class="mf-col"><label>Attr. Dano</label><select id="atk-attr"><option value="">—</option>${attrOpts}</select></div>
    </div>
    <div>
        <label>Dano Extra <button type="button" class="btn btn-sm" onclick="addDanoExtraRow()" style="float:right">+ Adicionar</button></label>
        <div id="dano-extra-list">${extras}</div>
    </div>
    <div class="mf-row"><div class="mf-col"><label>Notas</label><textarea id="atk-notes" rows="2">${sanitize(v(a?.notes))}</textarea></div></div>`;
}
function danoExtraRow(dado, tipo, i) {
    return `<div class="dano-extra-row" id="extra-row-${i}">
        <input type="text" class="extra-dado" value="${sanitize(dado||'1d4')}" placeholder="dado">
        <input type="text" class="extra-tipo" value="${sanitize(tipo||'')}" placeholder="tipo">
        <button type="button" class="ic-btn danger" onclick="document.getElementById('extra-row-${i}').remove()">✕</button>
    </div>`;
}
let _extraIdx = 100;
function addDanoExtraRow() {
    const list = document.getElementById('dano-extra-list');
    if (!list) return;
    const i = _extraIdx++;
    list.insertAdjacentHTML('beforeend', danoExtraRow('','',i));
}
function collectDanoExtra() {
    const rows = document.querySelectorAll('.dano-extra-row');
    return Array.from(rows).map(r => ({
        dado: r.querySelector('.extra-dado')?.value || '1d4',
        tipo: r.querySelector('.extra-tipo')?.value || ''
    })).filter(e => e.dado);
}

// ─────────────────────────────────────────────
//  MODAL — ABILITY BROWSER
// ─────────────────────────────────────────────
function openAbilityBrowserModal() {
    const cat = currentAbilityCat;
    if (cat === 'tecnica') { openTechniqueBrowserModal(); return; }
    if (cat === 'dominio') { openDominioBrowserModal(); return; }

    // Build browser modal
    const clsList = [...new Set(CLASS_ABILITIES.filter(a=>a.type==='Classe').map(a=>a.cls))];
    const charClass = char.class;
    const filterBtns = clsList.map(c => {
        const info = CLASSES_DATA[c];
        const isCharClass = c === charClass;
        return `<button class="filter-btn${isCharClass?' active':' active'}" data-cls="${c}" onclick="filterAbilities(this)" style="${isCharClass?`border-color:${info?.color||'var(--accbdr)'};color:${info?.color||'var(--accent)'}`:''}">${info?.label||c}</button>`;
    }).join('');
    const abilityList = CLASS_ABILITIES.filter(a => a.type === 'Classe').map((a,i) => `
        <div class="ab-item" data-cls="${a.cls}">
            <div class="ab-hdr" onclick="this.nextElementSibling.classList.toggle('open')">
                <span class="ab-name">${sanitize(a.name)}</span>
                <div style="display:flex;gap:4px;align-items:center">
                    ${a.pe?`<span class="detail-tag pe-tag">${a.pe} PE</span>`:''}
                    <span class="detail-tag">${sanitize(a.action)}</span>
                    <span class="detail-tag src-tag">${sanitize(a.source)}</span>
                    <button class="btn btn-accent btn-sm" onclick="event.stopPropagation();addAbilityFromBrowser(${CLASS_ABILITIES.indexOf(a)})">+</button>
                    <span class="ab-arrow">▸</span>
                </div>
            </div>
            <div class="ab-desc">${sanitize(a.desc)}</div>
        </div>`).join('');

    openBaseModal('Adicionar Habilidades',
        `<div>
            <p style="font-size:.72rem;color:var(--muted);margin-bottom:6px">Classe atual: <strong style="color:var(--accent)">${CLASSES_DATA[charClass]?.label||charClass}</strong></p>
            <div class="filter-bar">${filterBtns}</div>
            <input type="text" id="ab-search" placeholder="🔍 Buscar habilidade..." oninput="filterAbilitiesBySearch(this.value)" style="width:100%;padding:6px 10px;background:var(--bg);border:1px solid var(--border);color:var(--text);border-radius:4px;margin-bottom:8px">
            <div id="ab-list" style="max-height:400px;overflow-y:auto">${abilityList}</div>
        </div>`, null);
    document.getElementById('modal-save-btn').style.display = 'none';
    // Realça a classe do personagem: esconde as outras por padrão
    document.querySelectorAll('.ab-item').forEach(el => {
        el.style.display = el.dataset.cls === charClass ? '' : 'none';
    });
    // Reflete nos botões de filtro
    document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.cls === charClass);
    });
}
function filterAbilities(btn) {
    const cls = btn.dataset.cls;
    btn.classList.toggle('active');
    const active = Array.from(document.querySelectorAll('.filter-btn.active')).map(b=>b.dataset.cls);
    document.querySelectorAll('.ab-item').forEach(el => {
        el.style.display = active.includes(el.dataset.cls) ? '' : 'none';
    });
}
function filterAbilitiesBySearch(q) {
    const lq = q.toLowerCase();
    document.querySelectorAll('.ab-item').forEach(el => {
        const name = el.querySelector('.ab-name')?.textContent.toLowerCase() || '';
        const desc = el.querySelector('.ab-desc')?.textContent.toLowerCase() || '';
        el.style.display = (name.includes(lq) || desc.includes(lq)) ? '' : 'none';
    });
}
function addAbilityFromBrowser(dataIdx) {
    const a = CLASS_ABILITIES[dataIdx];
    if (!a) return;
    char.abilities.push({ name: a.name, pe: a.pe, action: a.action, desc: a.desc, source: a.source, type: a.type });
    renderAbilities(); autoSave();
    toast(`✅ ${sanitize(a.name)} adicionado!`);
}
function openTechniqueBrowserModal() {
    const techList = (typeof TECHNIQUES_CATALOG !== 'undefined' ? TECHNIQUES_CATALOG : []).map((t, i) => `
        <div class="ab-item">
            <div class="ab-hdr" onclick="this.nextElementSibling.classList.toggle('open')">
                <span class="ab-name">${sanitize(t.name)}</span>
                <div style="display:flex;gap:4px;align-items:center">
                    ${t.pe?`<span class="detail-tag pe-tag">${t.pe} PE</span>`:''}
                    <span class="detail-tag">${sanitize(t.action)}</span>
                    <span class="detail-tag src-tag">${sanitize(t.source||'FM')}</span>
                    <button class="btn btn-accent btn-sm" onclick="event.stopPropagation();addTechniqueFromBrowser(${i})">+</button>
                    <span class="ab-arrow">▸</span>
                </div>
            </div>
            <div class="ab-desc">
                ${t.personagem ? `<em style="color:var(--muted);font-size:.75rem">Usuário: ${sanitize(t.personagem)}</em><br>` : ''}
                ${sanitize(t.desc)}
            </div>
        </div>`).join('');

    openBaseModal('Técnicas Inatas — Catálogo',
        `<div>
            <input type="text" id="tech-search" placeholder="🔍 Buscar técnica..." oninput="filterTechniquesBySearch(this.value)" style="width:100%;padding:6px 10px;background:var(--bg);border:1px solid var(--border);color:var(--text);border-radius:4px;margin-bottom:8px">
            <div id="tech-list" style="max-height:420px;overflow-y:auto">${techList}</div>
        </div>`, null);
    document.getElementById('modal-save-btn').style.display = 'none';
}
function filterTechniquesBySearch(q) {
    const lq = q.toLowerCase();
    document.querySelectorAll('#tech-list .ab-item').forEach(el => {
        const name = el.querySelector('.ab-name')?.textContent.toLowerCase() || '';
        const desc = el.querySelector('.ab-desc')?.textContent.toLowerCase() || '';
        el.style.display = (name.includes(lq) || desc.includes(lq)) ? '' : 'none';
    });
}
function addTechniqueFromBrowser(idx) {
    const t = (typeof TECHNIQUES_CATALOG !== 'undefined' ? TECHNIQUES_CATALOG : [])[idx];
    if (!t) return;
    char.techniques.push({ name: t.name, pe: t.pe, action: t.action, desc: t.desc, source: t.source || 'FM', type: 'TecnicaInata', personagem: t.personagem || '' });
    renderAbilities(); autoSave();
    toast(`✅ ${sanitize(t.name)} adicionada!`);
}
window.filterAbilities = filterAbilities;
window.filterAbilitiesBySearch = filterAbilitiesBySearch;
window.addAbilityFromBrowser = addAbilityFromBrowser;
window.openTechniqueBrowserModal = openTechniqueBrowserModal;
window.filterTechniquesBySearch = filterTechniquesBySearch;
window.addTechniqueFromBrowser = addTechniqueFromBrowser;

function openDominioBrowserModal() {
    const entries = CLASS_ABILITIES.filter(a => a.type === 'ExpansaoDominio');
    const listHTML = entries.length
        ? entries.map((a, i) => `
        <div class="ab-item">
            <div class="ab-hdr" onclick="this.nextElementSibling.classList.toggle('open')">
                <span class="ab-name">🌀 ${sanitize(a.name)}</span>
                <div style="display:flex;gap:4px;align-items:center">
                    ${a.pe ? `<span class="detail-tag pe-tag">${a.pe} PE</span>` : ''}
                    <span class="detail-tag">${sanitize(a.action)}</span>
                    <span class="detail-tag src-tag">${sanitize(a.source||'FM')}</span>
                    <button class="btn btn-accent btn-sm" onclick="event.stopPropagation();addDominioFromBrowser(${i})">+ Usar</button>
                    <span class="ab-arrow">▸</span>
                </div>
            </div>
            <div class="ab-desc">${sanitize(a.desc)}</div>
        </div>`).join('')
        : '<p style="color:var(--muted);font-size:.8rem">Nenhuma Expansão de Domínio catalogada.</p>';
    openBaseModal('🌀 Expansão de Domínio — Catálogo',
        `<div>
            <p style="font-size:.72rem;color:var(--muted);margin-bottom:8px">Selecione uma Expansão do sistema. Você poderá personalizar o nome depois.</p>
            <div id="dom-browser-list" style="max-height:380px;overflow-y:auto">${listHTML}</div>
            <div style="border-top:1px solid var(--border);margin-top:10px;padding-top:8px">
                <button class="btn btn-ghost" style="width:100%" onclick="closeModal();setTimeout(openExpansaoModal,140)">✏️ Definir Domínio totalmente customizado</button>
            </div>
        </div>`, null);
    document.getElementById('modal-save-btn').style.display = 'none';
}
function addDominioFromBrowser(idx) {
    const entries = CLASS_ABILITIES.filter(a => a.type === 'ExpansaoDominio');
    const a = entries[idx];
    if (!a) return;
    // Pre-fill the customization form so user can name their unique domain
    closeModal();
    setTimeout(() => {
        const prev = char.dominio;
        char.dominio = { name: a.name, pe_cost: a.pe || 0, desc: a.desc };
        openExpansaoModal();
        // Patch the cancel button to restore previous state if user cancels
        const cancelBtn = document.querySelector('#modal-overlay .modal-ftr .btn:not(#modal-save-btn)');
        if (cancelBtn && !cancelBtn._patched) {
            cancelBtn._patched = true;
            cancelBtn.addEventListener('click', () => { char.dominio = prev; }, { once: true });
        }
    }, 140);
}
window.openDominioBrowserModal = openDominioBrowserModal;
window.addDominioFromBrowser = addDominioFromBrowser;

// ─────────────────────────────────────────────
//  MODAL — CUSTOM ABILITY / TÉCNICA INATA
// ─────────────────────────────────────────────
function openCustomAbilityModal(idx, catOverride) {
    const arr = catOverride === 'tecnica' ? char.techniques : char.abilities;
    const a = idx !== undefined ? arr[idx] : null;
    const isNew = idx === undefined && !catOverride;
    const defaultType = arr === char.techniques ? 'TecnicaInata' : (a?.type || 'Classe');
    const title = a ? `Editar ${a.type === 'TecnicaInata' ? 'Técnica Inata' : 'Habilidade'}` : 'Nova Habilidade / Técnica';
    const typeRow = isNew ? `
        <div class="mf-row"><div class="mf-col"><label>Tipo</label><select id="cust-type">
            <option value="Classe">⚡ Habilidade de Classe</option>
            <option value="TecnicaInata">🔮 Técnica Inata</option>
            <option value="PoderParanormal">👁️ Poder Paranormal</option>
            <option value="Costume">✨ Personalizada</option>
        </select></div></div>` : '';
    openBaseModal(title, `
        ${typeRow}
        <div class="mf-row"><div class="mf-col"><label>Nome*</label><input id="cust-name" type="text" value="${sanitize(a?.name||'')}"></div></div>
        <div class="mf-row">
            <div class="mf-col"><label>Custo PE</label><input id="cust-pe" type="number" value="${a?.pe||0}" min="0"></div>
            <div class="mf-col"><label>Ação</label><select id="cust-action">
                ${['Livre','Padrão','Movimento','Completa','Reação','Passiva','Variável'].map(o=>`<option${(a?.action||'')==o?' selected':''}>${o}</option>`).join('')}
            </select></div>
        </div>
        <div class="mf-row"><div class="mf-col"><label>Descrição</label><textarea id="cust-desc" rows="4" placeholder="Descreva os efeitos...">${sanitize(a?.desc||'')}</textarea></div></div>`,
    () => {
        const name = document.getElementById('cust-name')?.value;
        if (!name) { toast('⚠️ Nome obrigatório.'); return; }
        const pickedType = isNew ? (document.getElementById('cust-type')?.value || 'Classe') : defaultType;
        const targetArr  = pickedType === 'TecnicaInata' ? char.techniques : char.abilities;
        const source = pickedType === 'TecnicaInata' ? 'Inata' : pickedType === 'PoderParanormal' ? 'Paranormal' : 'Custom';
        const obj = {
            name, pe: parseInt(document.getElementById('cust-pe')?.value)||0,
            action: document.getElementById('cust-action')?.value,
            desc: document.getElementById('cust-desc')?.value,
            source, type: pickedType
        };
        if (idx !== undefined) arr[idx] = obj; else targetArr.push(obj);
        renderAbilities(); autoSave(); closeModal();
    });
    document.getElementById('modal-save-btn').style.display = '';
}

// ─────────────────────────────────────────────
//  MODAL — PROGRESSÃO NEX
// ─────────────────────────────────────────────
function openNexTableModal() {
    const c = CLASSES_DATA[char.class];
    if (!c || !c.nexTable) { toast('ℹ️ Nenhuma tabela NEX para esta classe.'); return; }
    const rows = c.nexTable.map(row =>
        `<tr><td style="width:50px;color:var(--accent);font-weight:600;padding:3px 6px">${row.nex}%</td><td style="font-size:.77rem;padding:3px 0">${sanitize(row.gains)}</td></tr>`
    ).join('');
    const bonusStr = c.attrBonus ? `<p style="font-size:.74rem;margin-bottom:8px">Atributos de classe: <strong style="color:var(--accent)">${c.attrBonus.join(' + ')}</strong></p>` : '';
    openBaseModal(`📊 Progressão — ${c.label}`,
        `<div>${bonusStr}<table style="width:100%;border-collapse:collapse">
            <thead><tr style="border-bottom:1px solid var(--border)"><th style="text-align:left;padding:4px 0;font-size:.72rem;color:var(--muted)">NEX</th><th style="text-align:left;padding:4px 0;font-size:.72rem;color:var(--muted)">Ganhos</th></tr></thead>
            <tbody>${rows}</tbody></table></div>`, null);
    document.getElementById('modal-save-btn').style.display = 'none';
}
window.openNexTableModal = openNexTableModal;

// ─────────────────────────────────────────────
//  MODAL — EXPANSÃO DE DOMÍNIO
// ─────────────────────────────────────────────
function openExpansaoModal() {
    const d = char.dominio;
    openBaseModal(d ? 'Editar Expansão de Domínio' : 'Definir Expansão de Domínio', `
        <div class="mf-row"><div class="mf-col"><label>Nome do Domínio*</label><input id="dom-name" type="text" value="${sanitize(d?.name||'')}" placeholder="Ex: Esfera Mágica Infernal"></div></div>
        <div class="mf-row"><div class="mf-col"><label>Custo de PE</label><input id="dom-pe" type="number" value="${d?.pe_cost||0}" min="0"></div></div>
        <div class="mf-row"><div class="mf-col"><label>Descrição do Efeito</label><textarea id="dom-desc" rows="4" placeholder="Descreva o efeito do seu domínio interno...">${sanitize(d?.desc||'')}</textarea></div></div>
        <p style="color:var(--muted);font-size:.8rem;margin-top:4px">A Expansão de Domínio manifesta o Domínio Interno do feiticeiro, aprisionando o alvo. As técnicas do conjurador são aprimoradas e não podem ser esquivadas.</p>`,
    () => {
        const name = document.getElementById('dom-name')?.value;
        if (!name) { toast('⚠️ Nome obrigatório.'); return; }
        char.dominio = {
            name, pe_cost: parseInt(document.getElementById('dom-pe')?.value)||0,
            desc: document.getElementById('dom-desc')?.value
        };
        renderAbilities(); autoSave(); closeModal();
    });
}

// ─────────────────────────────────────────────
//  MODAL — RITUALS
// ─────────────────────────────────────────────
function openRitualModal(idx) {
    const r = idx !== undefined ? char.rituals[idx] : null;
    const circleOpts = CIRCLES.map((c,i)=>`<option value="${i}"${r&&parseInt(r.circulo)===i?' selected':''}>${c} — ${CIRCLE_PE[i]} PE</option>`).join('');
    const elemOpts   = ['—',...ELEMENTS].map(e=>`<option${(r?.elemento||'')==e?' selected':''}>${e}</option>`).join('');
    openBaseModal(r ? 'Editar Ritual' : 'Novo Ritual', `
        <div class="mf-row"><div class="mf-col"><label>Nome*</label><input id="rit-name" type="text" value="${sanitize(r?.name||'')}"></div></div>
        <div class="mf-row">
            <div class="mf-col"><label>Círculo</label><select id="rit-circle">${circleOpts}</select></div>
            <div class="mf-col"><label>Elemento</label><select id="rit-elem">${elemOpts}</select></div>
        </div>
        <div class="mf-row">
            <div class="mf-col"><label>Execução</label><select id="rit-exec">
                ${['Padrão','Completa','Ritual'].map(o=>`<option${(r?.execucao||'')==o?' selected':''}>${o}</option>`).join('')}
            </select></div>
            <div class="mf-col"><label>Alcance</label><select id="rit-range">
                ${['Pessoal','Toque','Curto (9m)','Médio (30m)','Longo (90m)','Ilimitado'].map(o=>`<option${(r?.alcance||'')==o?' selected':''}>${o}</option>`).join('')}
            </select></div>
        </div>
        <div class="mf-row">
            <div class="mf-col"><label>Alvo/Área</label><input id="rit-target" type="text" value="${sanitize(r?.alvo||'')}"></div>
            <div class="mf-col"><label>Duração</label><select id="rit-dur">
                ${['Instantânea','Cena','Sustentada','Permanente'].map(o=>`<option${(r?.duracao||'')==o?' selected':''}>${o}</option>`).join('')}
            </select></div>
        </div>
        <div class="mf-row">
            <div class="mf-col"><label>Resistência</label><select id="rit-res">
                ${['Nenhuma','Fortitude','Reflexos','Vontade'].map(o=>`<option${(r?.resistencia||'')==o?' selected':''}>${o}</option>`).join('')}
            </select></div>
        </div>
        <div class="mf-row"><div class="mf-col"><label>Descrição</label><textarea id="rit-desc" rows="3">${sanitize(r?.desc||'')}</textarea></div></div>`,
    () => {
        const name = document.getElementById('rit-name')?.value;
        if (!name) { toast('⚠️ Nome obrigatório.'); return; }
        const obj = {
            name, circulo: parseInt(document.getElementById('rit-circle')?.value)||0,
            elemento: document.getElementById('rit-elem')?.value,
            execucao: document.getElementById('rit-exec')?.value,
            alcance:  document.getElementById('rit-range')?.value,
            alvo:     document.getElementById('rit-target')?.value,
            duracao:  document.getElementById('rit-dur')?.value,
            resistencia: document.getElementById('rit-res')?.value,
            desc:     document.getElementById('rit-desc')?.value
        };
        if (idx !== undefined) char.rituals[idx] = obj; else char.rituals.push(obj);
        renderRituals(); autoSave(); closeModal();
    });
}

// ─────────────────────────────────────────────
//  MODAL — INVENTORY
// ─────────────────────────────────────────────
function openItemModal(idx) {
    const it = idx !== undefined ? char.inventory[idx] : null;
    const catOpts = ['Cat 0','Cat I','Cat II','Cat III','Cat IV'].map((c,i)=>`<option value="${i}"${it&&parseInt(it.categoria)===i?' selected':''}>${c}</option>`).join('');
    const tipoOpts = (window.ARMOR_TYPES||[]).map(t=>`<option value="${t.id}"${(it?.tipo||'')==t.id?' selected':''}>${t.icon} ${t.label}${t.defBonus?' (+'+t.defBonus+' Def)':''}</option>`).join('');
    openBaseModal(it ? 'Editar Item' : 'Novo Item', `
        <div class="mf-row"><div class="mf-col"><label>Nome*</label><input id="item-name" type="text" value="${sanitize(it?.name||'')}"></div></div>
        <div class="mf-row">
            <div class="mf-col"><label>Tipo / Proteção</label><select id="item-tipo" onchange="_onItemTipoChange(this)">${tipoOpts}</select></div>
            <div class="mf-col"><label>Bônus Defesa</label><input id="item-defbonus" type="number" value="${it?.defBonus||0}" min="0" max="20"></div>
        </div>
        <div class="mf-row">
            <div class="mf-col"><label>Categoria</label><select id="item-cat">${catOpts}</select></div>
            <div class="mf-col"><label>Espaços</label><input id="item-espacos" type="number" value="${it?.espacos||1}" min="0"></div>
        </div>
        <div class="mf-row"><div class="mf-col"><label>Descrição</label><textarea id="item-desc" rows="2">${sanitize(it?.desc||'')}</textarea></div></div>`,
    () => {
        const name = document.getElementById('item-name')?.value;
        if (!name) { toast('⚠️ Nome obrigatório.'); return; }
        const obj = {
            name,
            tipo: document.getElementById('item-tipo')?.value || '',
            defBonus: parseInt(document.getElementById('item-defbonus')?.value)||0,
            categoria: parseInt(document.getElementById('item-cat')?.value)||0,
            espacos: parseInt(document.getElementById('item-espacos')?.value)||1,
            desc: document.getElementById('item-desc')?.value || '',
            equipado: it?.equipado||false
        };
        if (idx !== undefined) char.inventory[idx] = obj; else char.inventory.push(obj);
        renderInventory(); autoSave(); closeModal();
    });
}
function _onItemTipoChange(sel) {
    const t = (window.ARMOR_TYPES||[]).find(t => t.id === sel.value);
    if (t && t.defBonus > 0) {
        const inp = document.getElementById('item-defbonus');
        if (inp) inp.value = t.defBonus;
    }
}

// ─────────────────────────────────────────────
//  COLLAPSE TOGGLE
// ─────────────────────────────────────────────
function toggleCollapse(el) {
    const body = el.parentElement.querySelector('.item-desc-body');
    if (body) { body.classList.toggle('open'); }
    const arr = el.querySelector('.collapse-arrow');
    if (arr) arr.textContent = body?.classList.contains('open') ? '▴' : '▾';
}
window.toggleCollapse = toggleCollapse;

// ─────────────────────────────────────────────
//  CRUD HELPERS
// ─────────────────────────────────────────────
function removeItem(arr, idx) {
    char[arr].splice(idx, 1);
    if (arr === 'attacks')   renderAttacks();
    if (arr === 'abilities') renderAbilities();
    if (arr === 'techniques'){ currentAbilityCat='tecnica'; renderAbilities(); }
    if (arr === 'rituals')   renderRituals();
    if (arr === 'inventory') renderInventory();
    autoSave();
}
function toggleEquip(idx) {
    char.inventory[idx].equipado = !char.inventory[idx].equipado;
    renderInventory();
    updateStats();
    autoSave();
}

// ─────────────────────────────────────────────
//  PORTRAIT
// ─────────────────────────────────────────────
function changePortrait() {
    document.getElementById('portrait-file').click();
}
function onPortraitFile(input) {
    const f = input.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = e => {
        char.portrait = e.target.result;
        document.getElementById('portrait-img').src = e.target.result;
        autoSave();
    };
    reader.readAsDataURL(f);
    input.value = '';
}

// ─────────────────────────────────────────────
//  SAVE / LOAD
// ─────────────────────────────────────────────
let _saveTimer = null;
function autoSave() {
    clearTimeout(_saveTimer);
    _saveTimer = setTimeout(() => {
        try { localStorage.setItem('op_char_v2', JSON.stringify(char)); } catch(e) {}
    }, 400);
}
function loadFromStorage() {
    try {
        const raw = localStorage.getItem('op_char_v2');
        if (!raw) return false;
        const data = JSON.parse(raw);
        Object.assign(char, data);
        if (!char.attrs)     char.attrs = { agi:1,str:1,int:1,pre:1,vig:1 };
        if (!char.skills)    char.skills = {};
        if (!char.desc)      char.desc   = {};
        if (!char.attacks)   char.attacks = [];
        if (!char.abilities) char.abilities = [];
        if (!char.techniques)char.techniques = [];
        if (!char.rituals)   char.rituals = [];
        if (!char.inventory) char.inventory = [];
        if (!char.rituaisAtivos) char.rituaisAtivos = [];
        SKILLS_DATA.forEach(s => { if (!char.skills[s.id]) char.skills[s.id]={training:0,outros:0}; });
        return true;
    } catch(e) { return false; }
}
function exportChar() {
    const b = new Blob([JSON.stringify(char,null,2)], {type:'application/json'});
    const u = URL.createObjectURL(b);
    const a = document.createElement('a');
    a.href = u; a.download = (char.name||'personagem').replace(/[^\w]/g,'_')+'.json';
    a.click(); URL.revokeObjectURL(u);
    toast('💾 Ficha exportada com sucesso!');
}
function importChar(input) {
    const f = input.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = e => {
        try {
            Object.assign(char, JSON.parse(e.target.result));
            SKILLS_DATA.forEach(s => { if (!char.skills[s.id]) char.skills[s.id]={training:0,outros:0}; });
            syncUI();
            toast('📂 Ficha importada!');
        } catch { toast('❌ Erro ao importar: arquivo inválido.'); }
    };
    r.readAsText(f);
    input.value = '';
}

// ─────────────────────────────────────────────
//  SYNC UI ← STATE
// ─────────────────────────────────────────────
function syncUI() {
    const s = (id, v) => { const el=document.getElementById(id); if(el) el.value = v||''; };
    s('char-name',  char.name);
    s('player-name',char.player);
    s('char-class', char.class);
    s('char-origin',char.origin);
    s('char-nex',   char.nex);
    s('def-bonus-input', char.defBonus);
    s('speed-input',     char.speed);
    s('protection-input',char.protection);
    s('resistances-input',char.resistances);
    s('prestigio-input', char.prestigio);
    ['notes','appearance','personality','history','objective'].forEach(k => {
        s(`desc-${k}`, char.desc[k]);
    });
    if (char.portrait) {
        const img = document.getElementById('portrait-img');
        if (img) img.src = char.portrait;
    }
    renderAttrPips();
    updateStats();
    updateSkillsTable();
    updateOriginBox();
    updatePatente();
    renderAttacks();
    renderAbilities();
    renderRituals();
    renderInventory();
}

// ─────────────────────────────────────────────
//  TOAST
// ─────────────────────────────────────────────
function toast(msg) {
    const c = document.getElementById('toast-container');
    if (!c) return;
    const t = document.createElement('div');
    t.className = 'toast'; t.innerHTML = msg;
    c.appendChild(t);
    setTimeout(()=>t.classList.add('fade-out'),3200);
    setTimeout(()=>t.remove(),3500);
}

// ─────────────────────────────────────────────
//  UTILITIES
// ─────────────────────────────────────────────
function sanitize(s) {
    if (!s && s !== 0) return '';
    const d = document.createElement('div');
    d.textContent = String(s);
    return d.innerHTML;
}
function empty(icon, msg) {
    return `<div class="empty-state"><span>${icon}</span><p>${msg}</p></div>`;
}

// ─────────────────────────────────────────────
//  DOMÍNIO ATIVO
// ─────────────────────────────────────────────
let _dominioAtivo = null;

function ativarDominio() {
    if (!char.dominio) return;
    const d = char.dominio;
    const pe_cost = d.pe_cost || 0;
    const nomeDom = d.name || 'Domínio';
    const baseRodadas = nomeDom.toLowerCase().includes('incompleta') ? 1 : 3;
    const peAtual = char.currentPE || 0;
    const temPE = pe_cost === 0 || peAtual >= pe_cost;

    if (!temPE) {
        openBaseModal('🌀 Expansão de Domínio', `
          <div style="text-align:center;padding:16px 0">
            <div style="font-size:2.5rem;margin-bottom:10px">❌</div>
            <p style="font-size:1rem;font-weight:700;color:#ff6b6b;margin-bottom:10px">Você não tem P. Esforço suficiente para expandir seu domínio!</p>
            <p style="color:var(--muted);font-size:.88rem">Necessário: <b style="color:#ff6b6b">${pe_cost} PE</b> &nbsp;·&nbsp; Atual: <b style="color:var(--accent)">${peAtual} PE</b></p>
            <p style="color:var(--muted);font-size:.75rem;margin-top:10px">Recupere PE antes de tentar expandir.</p>
          </div>`, null);
        document.getElementById('modal-save-btn').style.display = 'none';
        return;
    }

    openBaseModal('🌀 Expandir Domínio', `
      <div>
        <p style="font-size:.95rem;margin-bottom:10px">Você pode expandir seu domínio. <b>Realmente quer fazer isso?</b></p>
        <div style="background:rgba(155,89,182,.12);border:1px solid rgba(155,89,182,.4);border-radius:6px;padding:10px 14px;margin-bottom:14px">
          <div style="font-weight:700;color:#bc8cff;font-size:.95rem;margin-bottom:4px">🌀 ${sanitize(nomeDom)}</div>
          ${pe_cost ? `<div style="font-size:.82rem;color:#f0c060">Custo: <b>${pe_cost} PE</b> (você tem ${peAtual} PE)</div>` : ''}
          <div style="font-size:.82rem;color:var(--muted);margin-top:4px">Duração: <b style="color:#bc8cff">${baseRodadas} + Nível de Aptidão em Domínio</b> rodadas</div>
        </div>
        <label style="font-size:.82rem;color:var(--muted);display:block;margin-bottom:4px">Nível de Aptidão em Domínio (1–5):</label>
        <div style="display:flex;align-items:center;gap:10px">
          <input id="dom-apt-inp" type="number" min="1" max="5" value="1"
            style="width:64px;padding:5px 8px;background:var(--card2);border:1px solid var(--border);border-radius:4px;color:var(--fg);font-size:.95rem"
            oninput="document.getElementById('dom-dur-preview').textContent=(${baseRodadas}+(+this.value||1))+' rodadas'">
          <span style="font-size:.82rem;color:var(--muted)">→ duração: <b id="dom-dur-preview" style="color:#bc8cff">${baseRodadas + 1} rodadas</b></span>
        </div>
      </div>`,
    () => {
        const apt = Math.max(1, Math.min(5, parseInt(document.getElementById('dom-apt-inp')?.value) || 1));
        const total = baseRodadas + apt;
        if (pe_cost > 0) {
            char.currentPE = Math.max(0, (char.currentPE || 0) - pe_cost);
            updateStats(); autoSave();
        }
        _dominioAtivo = { name: nomeDom, pe_cost, maxRodadas: total, rodadasRestantes: total };
        const w = document.getElementById('dom-atv-widget');
        if (w) w.classList.remove('dom-atv-expired');
        renderDominioAtivo();
        renderAbilities();
        closeModal();
        toast(`🌀 <b>${sanitize(nomeDom)}</b> ativada — <b>${total}</b> rodadas${pe_cost ? ` · ${pe_cost} PE gastos` : ''}`);
        const btn = document.querySelector('.rpanel-tab[onclick*="combate"]');
        switchTab('combate', btn);
    });
}

function desativarDominio() {
    if (!_dominioAtivo) return;
    const nome = _dominioAtivo.name;
    _dominioAtivo = null;
    const w = document.getElementById('dom-atv-widget');
    if (w) w.classList.remove('active', 'dom-atv-expired');
    toast(`⏹ <b>${sanitize(nome)}</b> desativada.`);
    renderAbilities();
}

function renderDominioAtivo() {
    const w = document.getElementById('dom-atv-widget');
    if (!w) return;
    if (!_dominioAtivo) { w.classList.remove('active'); return; }
    w.classList.add('active');
    const { name, pe_cost, maxRodadas, rodadasRestantes } = _dominioAtivo;
    const pct = maxRodadas > 0 ? Math.max(0, rodadasRestantes / maxRodadas * 100) : 0;
    const bar = document.getElementById('dom-atv-bar');
    const nameEl = document.getElementById('dom-atv-name');
    const roundsEl = document.getElementById('dom-atv-rounds');
    const peEl = document.getElementById('dom-atv-pe');
    if (bar) bar.style.width = pct + '%';
    if (nameEl) nameEl.textContent = name;
    if (roundsEl) {
        if (rodadasRestantes <= 0) {
            roundsEl.textContent = '✕ Expansão encerrada';
            roundsEl.style.color = '#ff6b6b';
        } else {
            roundsEl.textContent = `${rodadasRestantes} rodada${rodadasRestantes !== 1 ? 's' : ''} restante${rodadasRestantes !== 1 ? 's' : ''}`;
            roundsEl.style.color = pct <= 33 ? '#ff6b6b' : '#bc8cff';
        }
    }
    if (peEl) peEl.textContent = pe_cost ? `${pe_cost} PE gastos` : '';
}

function dominioTickRound() {
    if (!_dominioAtivo) return;
    _dominioAtivo.rodadasRestantes -= 1;
    if (_dominioAtivo.rodadasRestantes <= 0) {
        _dominioAtivo.rodadasRestantes = 0;
        renderDominioAtivo();
        toast(`🌀 <b>${sanitize(_dominioAtivo.name)}</b> — <span style="color:#ff6b6b;font-weight:700">Expansão encerrada!</span>`, 5000);
        const w = document.getElementById('dom-atv-widget');
        if (w) w.classList.add('dom-atv-expired');
    } else {
        renderDominioAtivo();
    }
}

window._dominioAtivo    = null;   // referência sincronizada via getter/setter não é necessária — acessar via window apenas para leitura em HTML
window.ativarDominio    = ativarDominio;
window.desativarDominio = desativarDominio;
window.dominioTickRound = dominioTickRound;

// ─────────────────────────────────────────────
//  KEYBOARD SHORTCUTS
// ─────────────────────────────────────────────
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
    if (e.ctrlKey && e.key === 's') { e.preventDefault(); autoSave(); toast('💾 Salvo!'); }
});

// ─────────────────────────────────────────────
//  INIT
// ─────────────────────────────────────────────
function init() {
    // Populate NEX
    const nexSel = document.getElementById('char-nex');
    NEX_VALUES.forEach(n => { const o=document.createElement('option'); o.value=n; o.textContent=n+'%'; nexSel.appendChild(o); });

    // Populate Origins
    const oriSel = document.getElementById('char-origin');
    ALL_ORIGINS.forEach(o => { const opt=document.createElement('option'); opt.value=o.name; opt.textContent=o.source?`[${o.source}] ${o.name}`:o.name; oriSel.appendChild(opt); });

    // Populate Classes
    const clsSel = document.getElementById('char-class');
    Object.entries(CLASSES_DATA).forEach(([k,v]) => { const o=document.createElement('option'); o.value=k; o.textContent=v.label; clsSel.appendChild(o); });

    const loaded = loadFromStorage();
    if (!loaded) {
        char.currentPV = maxPV(); char.currentPE = maxPE(); char.currentSAN = maxSAN();
    }
    syncUI();
}

document.addEventListener('DOMContentLoaded', init);
