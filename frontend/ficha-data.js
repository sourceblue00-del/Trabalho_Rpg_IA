'use strict';
// ═══════════════════════════════════════════════════════════
//  FICHA-DATA.JS — Constantes e dados do sistema OP/FM/MF
// ═══════════════════════════════════════════════════════════

const NEX_VALUES = [5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95,99];

const CLASSES_DATA = {
    combatente: {
        label: 'Combatente', short: 'CMB',
        pvBase: 20, peBase: 2, sanBase: 3,
        pvGain: 4,  peGain: 2, sanGain: 3,
        pvAttr: 'vig', peAttr: 'pre',
        trainedCount: (int) => 3 + Math.max(0, int),
        proficiencies: ['Armas Simples', 'Armas Táticas', 'Proteções Leves'],
        attrBonus: ['+1 FOR', '+1 VIG'],
        nexTable: [
            { nex:5,  gains:'Habilidades Base de Combatente, proficiências' },
            { nex:10, gains:'Habilidade de Combatente' },
            { nex:15, gains:'Habilidade de Combatente' },
            { nex:20, gains:'+1 Atributo, Habilidade de Combatente' },
            { nex:25, gains:'Habilidade de Combatente' },
            { nex:30, gains:'Habilidade de Combatente (Proteção Pesada disponível)' },
            { nex:35, gains:'Habilidade de Combatente' },
            { nex:40, gains:'+1 Atributo, Habilidade de Combatente' },
            { nex:45, gains:'Habilidade de Combatente' },
            { nex:50, gains:'Habilidade de Combatente' },
            { nex:55, gains:'Habilidade de Combatente' },
            { nex:60, gains:'+1 Atributo, Habilidade de Combatente (Segurar o Gatilho disponível)' },
            { nex:65, gains:'Habilidade de Combatente' },
            { nex:70, gains:'Habilidade de Combatente' },
            { nex:75, gains:'Habilidade de Combatente' },
            { nex:80, gains:'+1 Atributo, Habilidade de Combatente' },
            { nex:85, gains:'Habilidade de Combatente' },
            { nex:90, gains:'Habilidade de Combatente' },
            { nex:95, gains:'Habilidade de Combatente' },
            { nex:99, gains:'+1 Atributo, Habilidade de Combatente' }
        ],
        color: '#e74c3c'
    },
    especialista: {
        label: 'Especialista', short: 'ESP',
        pvBase: 16, peBase: 3, sanBase: 4,
        pvGain: 3,  peGain: 3, sanGain: 4,
        pvAttr: 'vig', peAttr: 'pre',
        trainedCount: (int) => 7 + Math.max(0, int),
        proficiencies: ['Armas Simples', 'Proteções Leves'],
        attrBonus: ['+1 AGI', '+1 INT'],
        nexTable: [
            { nex:5,  gains:'Habilidades Base de Especialista, +7 perícias treinadas' },
            { nex:10, gains:'Habilidade de Especialista' },
            { nex:15, gains:'Habilidade de Especialista' },
            { nex:20, gains:'+1 Atributo, Habilidade de Especialista' },
            { nex:25, gains:'Habilidade de Especialista' },
            { nex:30, gains:'Habilidade de Especialista' },
            { nex:35, gains:'Habilidade de Especialista' },
            { nex:40, gains:'+1 Atributo, Habilidade de Especialista' },
            { nex:45, gains:'Habilidade de Especialista' },
            { nex:50, gains:'Habilidade de Especialista' },
            { nex:55, gains:'Habilidade de Especialista' },
            { nex:60, gains:'+1 Atributo, Habilidade de Especialista' },
            { nex:65, gains:'Habilidade de Especialista' },
            { nex:70, gains:'Habilidade de Especialista' },
            { nex:75, gains:'Habilidade de Especialista' },
            { nex:80, gains:'+1 Atributo, Habilidade de Especialista' },
            { nex:85, gains:'Habilidade de Especialista' },
            { nex:90, gains:'Habilidade de Especialista' },
            { nex:95, gains:'Habilidade de Especialista' },
            { nex:99, gains:'+1 Atributo, Habilidade de Especialista' }
        ],
        color: '#3498db'
    },
    ocultista: {
        label: 'Ocultista', short: 'OCL',
        pvBase: 12, peBase: 4, sanBase: 5,
        pvGain: 2,  peGain: 4, sanGain: 5,
        pvAttr: 'vig', peAttr: 'pre',
        trainedCount: (int) => 5 + Math.max(0, int),
        proficiencies: ['Armas Simples'],
        mandatorySkills: ['ocultismo','vontade'],
        attrBonus: ['+1 INT', '+1 PRE'],
        nexTable: [
            { nex:5,  gains:'Rituais de 1° Círculo (3 rituais), Habilidades Base de Ocultista' },
            { nex:10, gains:'Habilidade de Ocultista' },
            { nex:15, gains:'Ritual de 2° Círculo disponível, Habilidade de Ocultista' },
            { nex:20, gains:'+1 Atributo, Habilidade de Ocultista' },
            { nex:25, gains:'Habilidade de Ocultista' },
            { nex:30, gains:'Ritual de 3° Círculo disponível, Habilidade de Ocultista' },
            { nex:35, gains:'Habilidade de Ocultista' },
            { nex:40, gains:'+1 Atributo, Habilidade de Ocultista' },
            { nex:45, gains:'Habilidade de Ocultista' },
            { nex:50, gains:'Ritual de 4° Círculo disponível, Habilidade de Ocultista' },
            { nex:55, gains:'Habilidade de Ocultista' },
            { nex:60, gains:'+1 Atributo, Habilidade de Ocultista (Fluxo de Poder disponível)' },
            { nex:65, gains:'Habilidade de Ocultista' },
            { nex:70, gains:'Habilidade de Ocultista' },
            { nex:75, gains:'Habilidade de Ocultista' },
            { nex:80, gains:'+1 Atributo, Habilidade de Ocultista' },
            { nex:85, gains:'Habilidade de Ocultista' },
            { nex:90, gains:'Habilidade de Ocultista' },
            { nex:95, gains:'Habilidade de Ocultista' },
            { nex:99, gains:'+1 Atributo, Habilidade de Ocultista' }
        ],
        color: '#9b59b6'
    },
    transformado: {
        label: 'Transformado (MF)', short: 'TRF',
        pvBase: 18, peBase: 3, sanBase: 3,
        pvGain: 3,  peGain: 3, sanGain: 3,
        pvAttr: 'vig', peAttr: 'pre',
        trainedCount: (int) => 5 + Math.max(0, int),
        proficiencies: ['Armas Simples'],
        attrBonus: ['+1 VIG', '+1 FOR'],
        nexTable: [
            { nex:5,  gains:'Transformação inicial, Característica de Transformação, Habilidades Base' },
            { nex:10, gains:'Habilidade de Transformado' },
            { nex:15, gains:'Habilidade de Transformado' },
            { nex:20, gains:'+1 Atributo, Habilidade de Transformado' },
            { nex:25, gains:'Habilidade de Transformado' },
            { nex:30, gains:'Habilidade de Transformado' },
            { nex:35, gains:'Nova Característica de Transformação, Habilidade de Transformado' },
            { nex:40, gains:'+1 Atributo, Habilidade de Transformado' },
            { nex:45, gains:'Habilidade de Transformado' },
            { nex:50, gains:'Habilidade de Transformado' },
            { nex:55, gains:'Habilidade de Transformado' },
            { nex:60, gains:'+1 Atributo, Habilidade de Transformado' },
            { nex:65, gains:'Habilidade de Transformado' },
            { nex:70, gains:'Habilidade de Transformado' },
            { nex:75, gains:'Nova Característica de Transformação, Habilidade de Transformado' },
            { nex:80, gains:'+1 Atributo, Habilidade de Transformado' },
            { nex:85, gains:'Habilidade de Transformado' },
            { nex:90, gains:'Habilidade de Transformado' },
            { nex:95, gains:'Habilidade de Transformado' },
            { nex:99, gains:'+1 Atributo, Habilidade de Transformado' }
        ],
        color: '#27ae60'
    },
    feiticeiro: {
        label: 'Feiticeiro (FM)', short: 'FTC',
        pvBase: 14, peBase: 4, sanBase: 4,
        pvGain: 2,  peGain: 4, sanGain: 4,
        pvAttr: 'vig', peAttr: 'pre',
        trainedCount: (int) => 4 + Math.max(0, int),
        proficiencies: ['Armas Simples'],
        attrBonus: ['+1 INT', '+1 PRE'],
        nexTable: [
            { nex:5,  gains:'Técnica Inata (Funcionamento Básico), 2 Feitiços, 2 Mudanças de Fundamento, Conjuração Aprimorada' },
            { nex:10, gains:'Habilidade de Especialização' },
            { nex:15, gains:'Habilidade de Especialização' },
            { nex:20, gains:'+2 Pontos de Atributo, Adiantar Evolução, Habilidade de Especialização' },
            { nex:25, gains:'Habilidade de Especialização' },
            { nex:30, gains:'Habilidade de Especialização' },
            { nex:35, gains:'Habilidade de Especialização' },
            { nex:40, gains:'+2 Pontos de Atributo, Habilidade de Especialização' },
            { nex:45, gains:'Habilidade de Especialização' },
            { nex:50, gains:'Foco Amaldiçoado, Habilidade de Especialização' },
            { nex:55, gains:'Habilidade de Especialização' },
            { nex:60, gains:'+2 Pontos de Atributo, Mudança de Fundamento adicional, Habilidade de Especialização' },
            { nex:65, gains:'Habilidade de Especialização' },
            { nex:70, gains:'Habilidade de Especialização' },
            { nex:75, gains:'Habilidade de Especialização' },
            { nex:80, gains:'+2 Pontos de Atributo, Habilidade de Especialização' },
            { nex:85, gains:'Habilidade de Especialização' },
            { nex:90, gains:'Habilidade de Especialização' },
            { nex:95, gains:'Habilidade de Especialização' },
            { nex:99, gains:'+2 Pontos de Atributo, O Honrado (Mestre dos Fundamentos)' }
        ],
        color: '#f39c12'
    }
};

// ─────────────────────────────────────────────
//  PERÍCIAS
// ─────────────────────────────────────────────
const SKILLS_DATA = [
    { id:'acrobacia',    name:'Acrobacia',     attr:'agi', trainedOnly:false, carga:true  },
    { id:'adestramento', name:'Adestramento',  attr:'pre', trainedOnly:true,  carga:false },
    { id:'artes',        name:'Artes',         attr:'pre', trainedOnly:true,  carga:false },
    { id:'atletismo',    name:'Atletismo',     attr:'str', trainedOnly:false, carga:false },
    { id:'atualidades',  name:'Atualidades',   attr:'int', trainedOnly:false, carga:false },
    { id:'ciencias',     name:'Ciências',      attr:'int', trainedOnly:true,  carga:false },
    { id:'crime',        name:'Crime',         attr:'agi', trainedOnly:true,  carga:true  },
    { id:'diplomacia',   name:'Diplomacia',    attr:'pre', trainedOnly:false, carga:false },
    { id:'enganacao',    name:'Enganação',     attr:'pre', trainedOnly:false, carga:false },
    { id:'fortitude',    name:'Fortitude',     attr:'vig', trainedOnly:false, carga:false },
    { id:'furtividade',  name:'Furtividade',   attr:'agi', trainedOnly:false, carga:true  },
    { id:'iniciativa',   name:'Iniciativa',    attr:'agi', trainedOnly:false, carga:false },
    { id:'intimidacao',  name:'Intimidação',   attr:'pre', trainedOnly:false, carga:false },
    { id:'intuicao',     name:'Intuição',      attr:'int', trainedOnly:false, carga:false },
    { id:'investigacao', name:'Investigação',  attr:'int', trainedOnly:false, carga:false },
    { id:'luta',         name:'Luta',          attr:'str', trainedOnly:false, carga:false },
    { id:'medicina',     name:'Medicina',      attr:'int', trainedOnly:true,  carga:false },
    { id:'ocultismo',    name:'Ocultismo',     attr:'int', trainedOnly:true,  carga:false },
    { id:'percepcao',    name:'Percepção',     attr:'pre', trainedOnly:false, carga:false },
    { id:'pilotagem',    name:'Pilotagem',     attr:'agi', trainedOnly:true,  carga:false },
    { id:'pontaria',     name:'Pontaria',      attr:'agi', trainedOnly:false, carga:false },
    { id:'profissao',    name:'Profissão',     attr:'int', trainedOnly:true,  carga:false },
    { id:'reflexos',     name:'Reflexos',      attr:'agi', trainedOnly:false, carga:false },
    { id:'religiao',     name:'Religião',      attr:'pre', trainedOnly:true,  carga:false },
    { id:'sobrevivencia',name:'Sobrevivência', attr:'int', trainedOnly:false, carga:false },
    { id:'tatica',       name:'Tática',        attr:'int', trainedOnly:true,  carga:false },
    { id:'tecnologia',   name:'Tecnologia',    attr:'int', trainedOnly:true,  carga:false },
    { id:'vontade',      name:'Vontade',       attr:'pre', trainedOnly:false, carga:false }
];

const TRAINING_BONUS = {0:0, 1:5, 2:10, 3:15};
const TRAINING_NAMES = ['Destreinado','Treinado','Veterano','Expert'];
const ATTR_ABBR   = { agi:'AGI', str:'FOR', int:'INT', pre:'PRE', vig:'VIG' };
const ATTR_LABEL  = { agi:'AGILIDADE', str:'FORÇA', int:'INTELECTO', pre:'PRESENÇA', vig:'VIGOR' };
const ATTR_COLOR  = { agi:'#22c55e', str:'#ef4444', int:'#3b82f6', pre:'#a855f7', vig:'#eab308' };
const ATTR_ORDER  = ['agi','str','int','pre','vig'];

// ─────────────────────────────────────────────
//  ORIGENS — OP (Ordem Paranormal base)
// ─────────────────────────────────────────────
const OP_ORIGINS = [
    { name:'Acadêmico',              skills:['ciencias','investigacao'],    defBonus:0, power:'Saber é Poder — Gaste 2 PE para +5 num teste de Intelecto (1×/cena).' },
    { name:'Agente de Saúde',        skills:['intuicao','medicina'],        defBonus:0, power:'Técnica Medicinal — Adiciona Intelecto no total de PV curados.' },
    { name:'Amnésico',               skills:[],                             defBonus:0, power:'Vislumbres do Passado — Teste de INT DT10 para reconhecer locais (1×/missão).' },
    { name:'Artista',                skills:['artes','diplomacia'],         defBonus:0, power:'Magnum Opus — Uma vez por missão, alguém te reconhece.' },
    { name:'Atleta',                 skills:['acrobacia','atletismo'],      defBonus:0, power:'110% — Gaste 2 PE para +5 num teste de AGI ou FOR (1×/cena).' },
    { name:'Criminoso',              skills:['crime','furtividade'],        defBonus:0, power:'O Crime Compensa — Ao final de missão, inclui 1 item extra na próxima.' },
    { name:'Cultista Arrependido',   skills:['enganacao','ocultismo'],      defBonus:0, power:'Traços do Outro Lado — Você possui um poder paranormal à sua escolha.' },
    { name:'Desgarrado',             skills:['fortitude','sobrevivencia'],  defBonus:0, power:'Calejado — +5 pontos de vida.' },
    { name:'Engenheiro',             skills:['profissao','tecnologia'],     defBonus:0, power:'Ferramentas Favoritas — Reduza categoria de um kit de perícia à escolha.' },
    { name:'Executivo',              skills:['diplomacia','profissao'],     defBonus:0, power:'Processo Otimizado — Gaste 2 PE para +5 em teste de perícia estendido.' },
    { name:'Investigador',           skills:['investigacao','percepcao'],   defBonus:0, power:'Faro para Pistas — Gaste 2 PE para +5 em busca de pistas (1×/cena).' },
    { name:'Lutador',                skills:['luta','reflexos'],            defBonus:0, power:'Mão Pesada — +1 em rolagens de dano corpo a corpo.' },
    { name:'Magnata',                skills:['diplomacia','pilotagem'],     defBonus:0, power:'Patrocinador — Limite de crédito sempre uma categoria acima.' },
    { name:'Mercenário',             skills:['iniciativa','intimidacao'],   defBonus:0, power:'Posição de Combate — Gaste 2 PE para ação de movimento extra no 1° turno.' },
    { name:'Militar',                skills:['pontaria','tatica'],          defBonus:0, power:'Para Bellum — +1 em rolagens de dano com armas de fogo.' },
    { name:'Operário',               skills:['fortitude','profissao'],      defBonus:0, power:'Ferramentas da Profissão — Prof. com 1 arma simples/tática + +2 dano.' },
    { name:'Policial',               skills:['percepcao','pontaria'],       defBonus:1, power:'Patrulha — +1 em Defesa.' },
    { name:'Religioso',              skills:['religiao','vontade'],         defBonus:0, power:'Acalentar — Use Religião em vez de Diplomacia. Recupera 1d6 SAN ao acalmar.' },
    { name:'Servidor Público',       skills:['intuicao','vontade'],         defBonus:0, power:'Espírito Cívico — Gaste 1 PE para +2 ao prestar ajuda.' },
    { name:'Teórico da Conspiração', skills:['investigacao','ocultismo'],   defBonus:0, power:'Eu Já Sabia — Gaste 3 PE para ignorar uma perda de SAN (1×/cena).' },
    { name:'T.I.',                   skills:['investigacao','tecnologia'],  defBonus:0, power:'Motor de Busca — Substitua um teste por Tecnologia com internet (2 PE).' },
    { name:'Trabalhador Rural',      skills:['adestramento','sobrevivencia'],defBonus:0,power:'Desbravador — Ignora penalidade de clima ruim e terreno natural.' },
    { name:'Trambiqueiro',           skills:['crime','enganacao'],          defBonus:0, power:'Impostor — Gaste 2 PE para substituir qualquer teste por Enganação (1×/cena).' },
    { name:'Universitário',          skills:['atualidades','investigacao'], defBonus:0, power:'Empenho — Gaste 2 PE para +1d6 em qualquer teste de perícia.' }
].map(o => ({ ...o, source:'OP' }));

// ─────────────────────────────────────────────
//  ORIGENS — MF (Marcas Fragmentadas)
// ─────────────────────────────────────────────
const MF_ORIGINS = [
    { name:'Adestrador',           skills:['adestramento','diplomacia'],  defBonus:0, power:'Um Amigo — Você tem um animal aliado à sua escolha.' },
    { name:'Adepto ao Paranormal', skills:['ocultismo','vontade'],        defBonus:0, power:'Mente Preparada — +5 no teste de Ocultismo para Custo do Paranormal.' },
    { name:'Apostador',            skills:['intuicao','enganacao'],       defBonus:0, power:'Tiro de Sorte — Gaste 2 PE para +5 numa rolagem (50% chance de falhar).' },
    { name:'Escritor Paranormal',  skills:['atualidades','ocultismo'],    defBonus:0, power:'Nas Entrelinhas — Gaste 2 PE; aliados ganham +2 contra criatura identificada.' },
    { name:'Faz-Tudo',             skills:['profissao','tecnologia'],     defBonus:0, power:'Pau para Toda Obra — +5 espaços de inventário.' },
    { name:'Influenciador',        skills:['atualidades','diplomacia'],   defBonus:0, power:'Algoritmo — Ação "Criar Conteúdo" em interlúdio com internet.' },
    { name:'Jornalista',           skills:['diplomacia','enganacao'],     defBonus:0, power:'Fofoca — 1×/sessão, ação de interlúdio para buscar informações do caso.' },
    { name:'Médico 24 Horas',      skills:['medicina','percepcao'],       defBonus:0, power:'Plantão — "Cuidados Prolongados" a partir do grau Treinado.' },
    { name:'Palestrinha',          skills:['diplomacia','enganacao'],     defBonus:0, power:'Mudança de Mindset — Aliados que leram junto ganham 2d6 em vez de 1d6.' },
    { name:'Pesquisador Paranormal',skills:['ocultismo','ciencias'],      defBonus:0, power:'Já Vi Pior — +5 em testes de Presença Perturbadora.' },
    { name:'Piloto',               skills:['pilotagem','iniciativa'],     defBonus:0, power:'Rápido e Furioso — +5 em pilotagem com veículos do tipo escolhido.' },
    { name:'Psicólogo',            skills:['diplomacia','intuicao'],      defBonus:0, power:'Sessão de Terapia — Sessão para até 1 pessoa por Intelecto em interlúdio.' },
    { name:'Químico',              skills:['ciencias','tecnologia'],      defBonus:0, power:'Você Sabe Demais — Cria venenos (DT até 15) em ação de interlúdio.' },
    { name:'Treinador',            skills:['atletismo','luta'],           defBonus:0, power:'Malhe Enquanto Dormem — Aliados que exercitaram juntos ganham 2d6 em vez de 1d6.' },
    { name:'Zelador',              skills:['atletismo','percepcao'],      defBonus:0, power:'Casa Suja Chão Sujo — Gaste 1 PE para +5 em Investigação de resíduos.' }
].map(o => ({ ...o, source:'MF' }));

// ─────────────────────────────────────────────
//  ORIGENS — FM (Feiticeiros e Maldições)
// ─────────────────────────────────────────────
const FM_ORIGINS = [
    {
        name:'Inato', skills:[], defBonus:0,
        power:'Talento Natural — Recebe 1 Talento e 1 Feitiço adicional com custo reduzido.',
        nexHints: [
            { nex:5,  gains:'Técnica Inata inicial (Funcionamento Básico) + 2 Feitiços nível 0. 1 Feitiço com custo reduzido (Marca Registrada).' },
            { nex:20, gains:'Feitiços nível 1 desbloqueados.' },
            { nex:30, gains:'Feitiços nível 2 desbloqueados.' },
            { nex:50, gains:'Feitiços nível 3 desbloqueados.' },
            { nex:70, gains:'Feitiços nível 4 desbloqueados.' }
        ]
    },
    {
        name:'Herdado', skills:[], defBonus:0,
        power:'Herança de Clã — Técnicas e capacidades herdadas da linhagem sanguínea.',
        nexHints: [
            { nex:5,  gains:'Técnica Inata do clã (Funcionamento Básico) + 2 Feitiços herdados. Bônus de atributo do clã.' },
            { nex:20, gains:'Feitiços nível 1 + habilidade de clã.' },
            { nex:35, gains:'Feitiços nível 2 + aprimoramento de linhagem.' },
            { nex:55, gains:'Feitiços nível 3 + traço de clã avançado.' },
            { nex:75, gains:'Feitiços nível 4 + técnica suprema do clã.' }
        ]
    },
    {
        name:'Derivado', skills:[], defBonus:0,
        power:'Energia Antinatural — Aptidão Amaldiçoada de Aura + recuperação de energia 1×/dia.',
        nexHints: [
            { nex:5,  gains:'Aptidão de Aura ativa + 2 Feitiços. Recuperação de PE 1×/dia.' },
            { nex:15, gains:'Aura de Combate: +1d4 dano elemental em ataques.' },
            { nex:30, gains:'Feitiços nível 2; aura expande para 3m.' },
            { nex:50, gains:'Feitiços nível 3; recuperação de energia 2×/dia.' },
            { nex:70, gains:'Feitiços nível 4; aura concede resistência a aliados.' }
        ]
    },
    {
        name:'Restringido', skills:[], defBonus:0,
        power:'Físico Abençoado — Deslocamento +3m, imune a doenças mundanas, resistência a venenos.',
        nexHints: [
            { nex:5,  gains:'Físico Abençoado: +3m deslocamento, imunidade a doenças; treina 4 perícias quaisquer.' },
            { nex:20, gains:'+2 Pontos de Atributo (Força, Destreza ou Constituição).' },
            { nex:35, gains:'Nova técnica marcial; limite de atributo pode superar 20.' },
            { nex:50, gains:'+2 Pontos de Atributo; marca física distintiva reforçada.' },
            { nex:70, gains:'Força absoluta: técnica marcial definitiva desbloqueada.' }
        ]
    },
    {
        name:'Feto Amaldiçoado Híbrido', skills:[], defBonus:0,
        power:'Físico Amaldiçoado — Recebe uma Característica de Anatomia.',
        nexHints: [
            { nex:5,  gains:'1 Característica de Anatomia inicial (ex: braço extra, olhos múltiplos).' },
            { nex:15, gains:'2ª Característica de Anatomia.' },
            { nex:30, gains:'Integração híbrida: PV máximo +10, bônus em resistência.' },
            { nex:50, gains:'3ª Característica de Anatomia; forma híbrida estabilizada.' },
            { nex:75, gains:'Anatomia suprema: transformação completa disponível.' }
        ]
    },
    {
        name:'Sem Técnica', skills:[], defBonus:0,
        power:'Empenho Implacável — +4 pontos de atributo extras para distribuir.',
        nexHints: [
            { nex:5,  gains:'+4 pontos de atributo extras. Compensação física excepcional.' },
            { nex:20, gains:'+2 Pontos de Atributo adicionais (limite de 3 por atributo).' },
            { nex:40, gains:'+2 Pontos de Atributo; pode superar limite de atributos físicos.' },
            { nex:60, gains:'+2 Pontos de Atributo; ataque corpo a corpo ignora parte da RD.' },
            { nex:99, gains:'Absoluto Limitado — poder equivalente a nível especial sem magia.' }
        ]
    },
    {
        name:'Corpo Amaldiçoado Mutante', skills:[], defBonus:0,
        power:'Mutação Abrupta — Inicia com 3 núcleos que pode alternar.',
        nexHints: [
            { nex:5,  gains:'3 núcleos iniciais (cada um com PV e PE próprios). Alternância como ação bônus.' },
            { nex:15, gains:'4º núcleo. Cada núcleo ganha +2 PE máximo.' },
            { nex:30, gains:'Fusão parcial: pode usar habilidades de 2 núcleos simultaneamente.' },
            { nex:55, gains:'5º núcleo; alternância vira ação livre.' },
            { nex:80, gains:'Núcleo dominante: forma permanente com capacidades de todos os núcleos.' }
        ]
    }
].map(o => ({ ...o, source:'FM' }));

const ALL_ORIGINS = [
    { name:'— sem origem —', source:'', skills:[], defBonus:0, power:'' },
    ...OP_ORIGINS,
    ...MF_ORIGINS,
    ...FM_ORIGINS
];

// ─────────────────────────────────────────────
//  HABILIDADES DE CLASSE
// ─────────────────────────────────────────────
const CLASS_ABILITIES = [
    // ══ COMBATENTE ══
    { name:'Ataque Especial',          cls:'combatente', source:'OP', type:'Classe',    pe:2, action:'Padrão',    desc:'Quando faz um ataque, gaste 2 PE para +5 no teste ou no dano. Com mais NEX, pode gastar 1 PE a mais para novo bônus de +5.' },
    { name:'Acuidade com Arma',        cls:'combatente', source:'OP', type:'Classe',    pe:0, action:'Passiva',   desc:'Use AGI em vez de FOR com armas leves corpo a corpo ou arremesso. Pré-req: AGI 2.' },
    { name:'Armamento Pesado',         cls:'combatente', source:'OP', type:'Classe',    pe:0, action:'Passiva',   desc:'Recebe proficiência com Armas Pesadas.' },
    { name:'Ataque de Oportunidade',   cls:'combatente', source:'OP', type:'Classe',    pe:1, action:'Reação',    desc:'Quando inimigo sai de espaço adjacente voluntariamente, gaste 1 reação e 1 PE para realizar um ataque.' },
    { name:'Combater com Duas Armas',  cls:'combatente', source:'OP', type:'Classe',    pe:0, action:'Padrão',    desc:'Com 2 armas (ao menos 1 leve), faz 2 ataques com –1d em todos os testes de ataque. Pré-req: AGI 3, Luta ou Pontaria treinado.' },
    { name:'Combate Defensivo',        cls:'combatente', source:'OP', type:'Classe',    pe:0, action:'Passiva',   desc:'Ao agredir, pode combater defensivamente: –1d nos ataques, +5 em Defesa. Pré-req: INT 2.' },
    { name:'Golpe Demolidor',          cls:'combatente', source:'OP', type:'Classe',    pe:1, action:'Padrão',    desc:'Ao quebrar ou atacar objeto, gaste 1 PE para +2 dados de dano. Pré-req: FOR 2, Luta treinado.' },
    { name:'Golpe Pesado',             cls:'combatente', source:'OP', type:'Classe',    pe:0, action:'Passiva',   desc:'O dano das suas armas corpo a corpo aumenta um passo.' },
    { name:'Proteção Pesada',          cls:'combatente', source:'OP', type:'Classe',    pe:0, action:'Passiva',   desc:'Recebe proficiência com Proteções Pesadas. (NEX 30%).' },
    { name:'Reflexos Defensivos',      cls:'combatente', source:'OP', type:'Classe',    pe:0, action:'Passiva',   desc:'+5 em Defesa e resistências contra inimigos em alcance curto. Pré-req: AGI 2.' },
    { name:'Saque Rápido',             cls:'combatente', source:'OP', type:'Classe',    pe:0, action:'Livre',     desc:'Sacar ou guardar itens é ação livre. Recarregar diminui categoria. Pré-req: Iniciativa treinado.' },
    { name:'Segurar o Gatilho',        cls:'combatente', source:'OP', type:'Classe',    pe:1, action:'Padrão',    desc:'Ao acertar com arma de fogo, faça outro ataque pagando PE = nº de ataques já feitos. (NEX 60%).' },
    { name:'Sentido Tático',           cls:'combatente', source:'OP', type:'Classe',    pe:2, action:'Movimento', desc:'Gaste ação de movimento e 2 PE para analisar ambiente (+5 Defesa/resist. até fim da cena). Pré-req: Percepção e Tática.' },
    { name:'Tanque de Guerra',         cls:'combatente', source:'OP', type:'Classe',    pe:0, action:'Passiva',   desc:'Com proteção pesada, +2 em Defesa e resistência a dano. Pré-req: Proteção Pesada.' },
    { name:'Tiro Certeiro',            cls:'combatente', source:'OP', type:'Classe',    pe:0, action:'Passiva',   desc:'Com arma de disparo, soma AGI no dano e ignora penalidade de alvo em combate corpo a corpo. Pré-req: Pontaria.' },
    { name:'Tiro de Cobertura',        cls:'combatente', source:'OP', type:'Classe',    pe:1, action:'Padrão',    desc:'Gaste 1 PE para forçar alvo a se proteger (Pontaria vs Vontade).' },
    { name:'Transcender',              cls:'combatente', source:'OP', type:'Classe',    pe:0, action:'Variável',  desc:'Escolha um poder paranormal. Você o recebe perdendo Sanidade. Pode escolher várias vezes.' },
    { name:'Treinamento em Perícia',   cls:'combatente', source:'OP', type:'Classe',    pe:0, action:'Passiva',   desc:'Torne-se treinado em 2 perícias. Avança para Veterano (NEX 35%) e Expert (NEX 70%). Pode repetir.' },
    // ══ ESPECIALISTA ══
    { name:'Eclético',                 cls:'especialista', source:'OP', type:'Classe',  pe:2, action:'Padrão',    desc:'Gaste 2 PE num teste de perícia para receber benefícios de ser treinado nela.' },
    { name:'Perito',                   cls:'especialista', source:'OP', type:'Classe',  pe:2, action:'Padrão',    desc:'Para 2 perícias treinadas: gaste PE para somar +1d6, +1d8, +1d10 ou +1d12 conforme NEX.' },
    { name:'Balística Avançada',       cls:'especialista', source:'OP', type:'Classe',  pe:0, action:'Passiva',   desc:'Proficiência com armas táticas de fogo e +2 no dano com elas.' },
    { name:'Conhecimento Aplicado',    cls:'especialista', source:'OP', type:'Classe',  pe:2, action:'Padrão',    desc:'Gaste 2 PE para usar Intelecto em qualquer teste de perícia (exceto Luta e Pontaria). Pré-req: INT 2.' },
    { name:'Hacker',                   cls:'especialista', source:'OP', type:'Classe',  pe:0, action:'Passiva',   desc:'+5 em Tecnologia para invadir sistemas; hackear vira ação completa. Pré-req: Tecnologia treinado.' },
    { name:'Mãos Rápidas',             cls:'especialista', source:'OP', type:'Classe',  pe:1, action:'Livre',     desc:'Gaste 1 PE para fazer teste de Crime como ação livre. Pré-req: AGI 3, Crime treinado.' },
    { name:'Mochila de Utilidades',    cls:'especialista', source:'OP', type:'Classe',  pe:0, action:'Passiva',   desc:'Um kit de perícia conta como categoria abaixo e ocupa 1 espaço a menos.' },
    { name:'Movimento Tático',         cls:'especialista', source:'OP', type:'Classe',  pe:1, action:'Movimento', desc:'Gaste 1 PE para ignorar terreno difícil e ganhar deslocamento de escalada. Pré-req: Atletismo.' },
    { name:'Na Trilha Certa',          cls:'especialista', source:'OP', type:'Classe',  pe:1, action:'Padrão',    desc:'Ao achar pistas em investigação, gaste 1 PE para +1d no próximo teste.' },
    { name:'Nerd',                     cls:'especialista', source:'OP', type:'Classe',  pe:2, action:'Padrão',    desc:'Gaste 2 PE para teste de Atualidades DT 20 e receber uma informação útil (1×/cena).' },
    { name:'Ninja Urbano',             cls:'especialista', source:'OP', type:'Classe',  pe:0, action:'Passiva',   desc:'Proficiência com armas táticas corpo a corpo e +2 no dano com elas.' },
    { name:'Perito em Explosivos',     cls:'especialista', source:'OP', type:'Classe',  pe:0, action:'Passiva',   desc:'Soma INT na DT dos seus explosivos; pode excluir aliados dos efeitos (INT alvos).' },
    { name:'Pensamento Ágil',          cls:'especialista', source:'OP', type:'Classe',  pe:2, action:'Padrão',    desc:'Gaste 2 PE para ação de investigação adicional (1×/rodada; usa INT).' },
    { name:'Primeira Impressão',       cls:'especialista', source:'OP', type:'Classe',  pe:0, action:'Passiva',   desc:'+2d no primeiro teste de Diplomacia, Enganação, Intimidação ou Intuição da cena.' },
    // ══ OCULTISTA ══
    { name:'Escolhido pelo Outro Lado',cls:'ocultista',    source:'OP', type:'Classe',  pe:0, action:'Variável',  desc:'Você lança rituais de 1° círculo. Começa com 3 rituais de 1° círculo conhecidos.' },
    { name:'Camuflar Ocultismo',       cls:'ocultista',    source:'OP', type:'Classe',  pe:2, action:'Livre',     desc:'Gaste +2 PE ao lançar ritual para fazê-lo sem gesticular ou falar.' },
    { name:'Envolto em Mistério',      cls:'ocultista',    source:'OP', type:'Classe',  pe:0, action:'Passiva',   desc:'+5 em Enganação e Intimidação contra quem não é treinado em Ocultismo.' },
    { name:'Especialista em Elemento', cls:'ocultista',    source:'OP', type:'Classe',  pe:0, action:'Passiva',   desc:'Escolha um Elemento. A DT para resistir seus rituais daquele elemento aumenta em +2.' },
    { name:'Ferramentas Paranormais',  cls:'ocultista',    source:'OP', type:'Classe',  pe:0, action:'Padrão',    desc:'Uma vez por cena, ative um equipamento paranormal sem custo de PE.' },
    { name:'Fluxo de Poder',           cls:'ocultista',    source:'OP', type:'Classe',  pe:0, action:'Livre',     desc:'Mantenha dois rituais sustentados ativos com apenas uma ação livre. (NEX 60%).' },
    { name:'Guiado pelo Paranormal',   cls:'ocultista',    source:'OP', type:'Classe',  pe:2, action:'Padrão',    desc:'Gaste 2 PE para realizar uma ação de investigação adicional (1×/cena).' },
    { name:'Identificação Paranormal', cls:'ocultista',    source:'OP', type:'Classe',  pe:0, action:'Passiva',   desc:'+10 em Ocultismo para identificar criaturas, objetos ou rituais.' },
    // ══ TRANSFORMADO (MF) ══
    { name:'Respirar é Obsoleto',      cls:'transformado', source:'MF', type:'Classe',  pe:0, action:'Passiva',   desc:'Você não precisa respirar.' },
    { name:'Cambiante',                cls:'transformado', source:'MF', type:'Classe',  pe:0, action:'Passiva',   desc:'+5 em Furtividade; pode fazer o teste sem estar previamente escondido.' },
    { name:'Olhos da Noite',           cls:'transformado', source:'MF', type:'Classe',  pe:0, action:'Passiva',   desc:'+5 em Percepção para enxergar. Visão no Escuro. Imune à condição Cego.' },
    { name:'Sentidos Quiméricos',      cls:'transformado', source:'MF', type:'Classe',  pe:0, action:'Passiva',   desc:'+5 em Percepção para ouvir. Imune à condição Surdo. Pré-req: Olhos da Noite.' },
    { name:'Passo Vertical',           cls:'transformado', source:'MF', type:'Classe',  pe:0, action:'Passiva',   desc:'Deslocamento de Escalada igual ao normal (mover assim conta como terreno difícil).' },
    { name:'Movimentação Aguçada',     cls:'transformado', source:'MF', type:'Classe',  pe:0, action:'Passiva',   desc:'Ignora terreno difícil.' },
    { name:'Faro Paranormal',          cls:'transformado', source:'MF', type:'Classe',  pe:0, action:'Padrão',    desc:'Rolle Ocultismo para detectar o Paranormal. Recebe +5 nesse teste.' },
    { name:'Físico Impossível',        cls:'transformado', source:'MF', type:'Classe',  pe:0, action:'Passiva',   desc:'RD 3 em dois tipos à escolha: Eletricidade, Fogo, Frio ou Químico.' },
    { name:'Face Amedrontadora',       cls:'transformado', source:'MF', type:'Classe',  pe:0, action:'Passiva',   desc:'+10 e +1d20 em Intimidação quando sua transformação é óbvia.' },
    { name:'Fluidos Tóxicos',          cls:'transformado', source:'MF', type:'Classe',  pe:1, action:'Reação',    desc:'Ao ser acertado em corpo a corpo, gaste 1 PE para causar 1d6 de dano químico no atacante.' },
    { name:'Toque Amaldiçoado',        cls:'transformado', source:'MF', type:'Classe',  pe:0, action:'Passiva',   desc:'Seus ataques corpo a corpo causam +1d4 de dano de um elemento à escolha.' },
    { name:'Toque Maldito',            cls:'transformado', source:'MF', type:'Classe',  pe:0, action:'Passiva',   desc:'Aumenta dano do Toque Amaldiçoado para 1d10. Pré-req: Toque Amaldiçoado + afinidade elemental.' },
    // ══ FEITICEIRO (FM) ══
    { name:'Técnica Aprimorada',       cls:'feiticeiro',   source:'FM', type:'Classe',  pe:0, action:'Passiva',   desc:'+5 em Ocultismo para fins de rituais e identificação paranormal. Ao lançar rituais, pode gastar 1 PE extra para elevar a DT em +2.' },
    { name:'Reserva de Energia',       cls:'feiticeiro',   source:'FM', type:'Classe',  pe:0, action:'Passiva',   desc:'Seu PE máximo aumenta em um valor igual ao seu Intelecto. Pré-req: NEX 15%.' },
    { name:'Fluxo Maldito',            cls:'feiticeiro',   source:'FM', type:'Classe',  pe:2, action:'Livre',     desc:'Gaste 2 PE: até o fim do turno, sua próxima ação referente a Técnica Inata ou ritual não provoca ataques de oportunidade.' },
    { name:'Barreira Simples',         cls:'feiticeiro',   source:'FM', type:'Classe',  pe:2, action:'Reação',    desc:'Ao receber dano físico, gaste 2 PE para reduzir o dano em 1d6 + VIG. Pode ser usada 1×/rodada.' },
    { name:'Manifestação Amaldiçoada', cls:'feiticeiro',   source:'FM', type:'Classe',  pe:3, action:'Padrão',    desc:'Ao acertar um ataque com sua Técnica Inata, gaste 3 PE para causar +2d de dano do elemento da técnica e impor a condição Abalado (Fortitude negaça).' },
    { name:'Controle de Energia',      cls:'feiticeiro',   source:'FM', type:'Classe',  pe:0, action:'Passiva',   desc:'Fora de combate, recupera +1 PE por turno. Em combate, ao gastar 4+ PE em um único efeito, recupera 1 PE ao final do turno seguinte.' },
    { name:'Aura de Combate',          cls:'feiticeiro',   source:'FM', type:'Classe',  pe:2, action:'Padrão',    desc:'Declare Aura de Combate: até o fim da cena, seus ataques com a Técnica Inata causam +1d4 de dano do elemento escolhido. Pré-req: NEX 30%.' },
    { name:'Refinamento de Técnica',   cls:'feiticeiro',   source:'FM', type:'Classe',  pe:0, action:'Passiva',   desc:'Ao atingir NEX 35%, escolha uma expansão para sua Técnica Inata (adicione efeito secundário a critério do mestre). Pré-req: NEX 35%.' },
    { name:'Domínio em Gestação',      cls:'feiticeiro',   source:'FM', type:'Classe',  pe:4, action:'Completa',  desc:'Você pode manifestar uma versão parcial do seu Domínio Interno: área de 9m centrada em você; aliados recebem +2 em resistências, inimigos –1d em ataques. Dura 3 rodadas. Pré-req: Expansão de Domínio definida. NEX 50%.' },
    { name:'Transcendência',           cls:'feiticeiro',   source:'FM', type:'Classe',  pe:0, action:'Passiva',   desc:'Ao chegar a 0 PV, role Vontade (DT 15): sucesso te mantém em pé com 1 PV e +4 PE recuperados. Falha: desmaiado normalmente. 1×/missão. NEX 70%.' },
    { name:'Expansão Maestral',        cls:'feiticeiro',   source:'FM', type:'Classe',  pe:0, action:'Passiva',   desc:'Você pode ativar expansões de domínio possuindo apenas uma mão livre (em vez de duas). Enquanto expandindo, ataques a distância não causam ataques de oportunidade contra você. Nível 12. Pré-req: Expansão de Domínio Completa.' },
    // ══ EXPANSÕES DE DOMÍNIO ══
    // BÔNUS AUTOMÁTICOS AO EXPANDIR (qualquer tipo, enquanto ativa): +2 em todos os níveis de aptidão exceto BAR e DOM (pode ultrapassar limite se já tiver apt 1+); +2 em Confronto de Domínio; movimento dobra dentro da própria expansão; custo dos Feitiços -DOM nível; todos os Feitiços ganham benefício de ritual (escolhido por categoria: Dano/Especial/Auxiliar/Cura). Ao tentar abrir: inimigos no alcance podem reagir com Golpe de Oportunidade (teste de concentração se atingido; falha = perde a ação, mas sem exaustão).
    // EFEITOS DE EXPANSÃO (definidos na criação do personagem, não mudam sem treinamento): apt.DOM 1–2 = 1 efeito; apt.DOM 3–4 = 2 efeitos; apt.DOM 5 = 3 efeitos. Tipos — Amplif. Técnica: +dano nos Feitiços [apt1→+1d+5 | apt2→+2d+5 | apt3→+3d+10 | apt4→+4d+10 | apt5→+5d+15], +CD resistências [+2/+4/+6/+8/+10], -RD inimigos [3/6/10/imune perde resistência+12/idem+15]. Amplif. Corporal: +dano corpo [apt1→+2níveis+5 | ... | apt5→+10níveis+15], +atributos físicos [+2/+4/+6/+8/+10 em 2 atrib, máx 30], +RD [+3/+6/+9/+12/+15 contra 3–5 tipos], +DEF [+3/+5/+7/+9/+12]. Efeito Ambiental: dano por turno [1d10+10 / 2d8+15 / 2d10+20 / 2d12+25 / 3d10+35], condições (TR no início do turno, duram 1 rodada), lentidão [-3/-6/-9/-12/-18m]. Efeito Especial: mecânica única negociada com Narrador (ex: Aposta Mortal). Acerto Garantido não conta no limite.
    { name:'Expansão de Domínio Incompleta', cls:'feiticeiro', source:'FM', type:'ExpansaoDominio', pe:15, action:'Ação Comum',
      desc:'[2 mãos livres + fala] Área aberta (sem barreiras): 4,5m × bônus de treinamento, adaptando-se ao ambiente. Dura (1 + nível de aptidão em Domínio) rodadas — ex: apt.DOM 1 = 2 rodadas; apt.DOM 3 = 4 rodadas. LIMITAÇÃO: efeitos de expansão ficam limitados ao nível 3 de aptidão — não crescem além sem a Completa. Exaustão pós-uso: bloqueada por 1 rodada. Pré-req: Apt. Domínio 1, Nível 8.' },
    { name:'Expansão de Domínio Completa',   cls:'feiticeiro', source:'FM', type:'ExpansaoDominio', pe:20, action:'Ação Comum',
      desc:'[2 mãos livres + fala] Esfera fechada de 9m que aprisiona alvos. Dura (3 + nível de aptidão em Domínio) rodadas — ex: apt.DOM 1 = 4 rodadas; apt.DOM 3 = 6 rodadas. Barreira invisível por dentro (não pode ser alvejada internamente — só ataques em área nível 3+ ou Feitiços destrutivos a afetam). Resistência do domo = dobro do PV das paredes de Técnicas de Barreira. Efeitos de expansão crescem até apt 5 sem limitação. Exaustão pós-uso: bloqueada por 2 rodadas. Pré-req: Técnicas de Barreira, Expansão Incompleta, BAR+DOM apt 3, Nível 10.' },
    { name:'Acerto Garantido',               cls:'feiticeiro', source:'FM', type:'ExpansaoDominio', pe:5,  action:'Passiva (add-on)',
      desc:'Add-on para Expansão Completa (+5 PE, custo total 25 PE). NÃO conta no limite de efeitos de expansão. Você escolhe antecipadamente 1 efeito garantido (ex: "Feitiços de nível 3+", "ataques desarmados", "causar Paralisia" — condições extremas como Desmembramento são proibidas). Aplicado no INÍCIO de cada turno contra todos os alvos elegíveis: jogadas de ataque sempre acertam; TR sempre falham. Condições do AG duram 1 rodada; após 2 rodadas com condição de Incapacitação, o alvo recupera 1 ação + metade do movimento. AG não-letal (voto/informação): em vez do efeito, ganha Abertura 0,2s — teste Feitiçaria vs Atenção para ignorar reações ao abrir (incluindo Golpes de Oportunidade). Exaustão pós-uso: bloqueada por 4 rodadas. Pré-req: Expansão Completa, Treinamento em Feitiçaria, BAR+DOM apt 4, Nível 14.' },
    { name:'Expansão de Domínio Sem Barreiras', cls:'feiticeiro', source:'FM', type:'ExpansaoDominio', pe:25, action:'Ação Comum',
      desc:'[2 mãos livres + fala] Mesmos efeitos da Completa + Acerto Garantido (25 PE total), mas SEM barreiras físicas. Dura (3 + nível de aptidão em Domínio) rodadas, igual à Completa. Em troca, o AG tem alcance superior: atravessa barreiras de outras expansões, podendo atingir alvos por fora delas. Exaustão pós-uso: bloqueada por 5 rodadas. Pré-req: Acerto Garantido, Mestre em Feitiçaria, BAR+DOM apt 5, Nível 20.' },
    // ══ UNIVERSAIS / ESPECIAIS ══
    { name:'Poder Paranormal',         cls:'todas',        source:'OP', type:'PoderParanormal',  pe:0, action:'Variável',   desc:'Poder concedido pelo Outro Lado. Descreva o poder e escolha um elemento: Sangue, Morte, Conhecimento, Energia ou Medo.' }
];

// ─────────────────────────────────────────────
//  COMBATE
// ─────────────────────────────────────────────
const DAMAGE_TYPES  = ['Balístico','Corte','Impacto','Perfuração','Fogo','Eletricidade','Frio','Químico','Mental','Paranormal'];
const ATTACK_SKILLS = ['Luta','Pontaria','Atletismo (arremesso)'];
const DAMAGE_ATTRS  = ['Força','Agilidade','Intelecto','Presença','Vigor','Nenhum'];

// ─────────────────────────────────────────────
//  TIPOS DE ARMADURA / PROTEÇÃO
// ─────────────────────────────────────────────
const ARMOR_TYPES = [
    { id: '',                label: 'Item Geral',          defBonus: 0,  icon: '📦' },
    { id: 'escudo',          label: 'Escudo',              defBonus: 2,  icon: '🛡️' },
    { id: 'armadura-leve',   label: 'Armadura Leve',       defBonus: 2,  icon: '🥋' },
    { id: 'armadura-media',  label: 'Armadura Média',      defBonus: 4,  icon: '⚙️' },
    { id: 'armadura-pesada', label: 'Armadura Pesada',     defBonus: 6,  icon: '🪖' },
    { id: 'amaldicado',      label: 'Item Amaldiçoado',    defBonus: 0,  icon: '🌀' },
];
const ELEMENTS      = ['Sangue','Morte','Conhecimento','Energia','Medo'];
const CIRCLES       = ['1° Círculo','2° Círculo','3° Círculo','4° Círculo'];
const CIRCLE_PE     = [1, 3, 6, 10];

// ─────────────────────────────────────────────
//  PATENTES
// ─────────────────────────────────────────────
const PATENTES = [
    { min:0,   name:'Recruta',              credito:'Baixo',     limites:'Cat I: 2' },
    { min:20,  name:'Operador',             credito:'Médio',     limites:'Cat I: 3 — Cat II: 1' },
    { min:50,  name:'Agente Especial',      credito:'Médio',     limites:'Cat I: 3 — Cat II: 2 — Cat III: 1' },
    { min:100, name:'Oficial de Operações', credito:'Alto',      limites:'Cat I: 3 — Cat II: 3 — Cat III: 2 — Cat IV: 1' },
    { min:200, name:'Agente de Elite',      credito:'Ilimitado', limites:'Cat I: 3 — Cat II: 3 — Cat III: 3 — Cat IV: 2' }
];

// ─────────────────────────────────────────────
//  CATÁLOGO DE TÉCNICAS INATAS (FM — Enciclopédia Amaldiçoada)
// ─────────────────────────────────────────────
const TECHNIQUES_CATALOG = [
    {
        name: 'Proporções',
        personagem: 'Kento Nanami',
        source: 'FM',
        pe: 0,
        action: 'Ação Bônus',
        desc: 'Divide o alvo em dez linhas, marcando um ponto fraco na proporção 7:3. Ataques no ponto fraco recebem −2 no acerto mas causam +1d8 de dano e +2 ao total. Níveis superiores aumentam o penalizador e dano, além de reduzirem a margem de crítico.'
    },
    {
        name: 'Boneco de Palha',
        personagem: 'Nobara Kugisaki',
        source: 'FM',
        pe: 0,
        action: 'Variável',
        desc: 'Usa pregos imbuídos de energia amaldiçoada como projéteis com o martelo e um boneco de palha. Disparar pregos causa 1d8 por prego (Luta/Pontaria). Ressonância: coloca vestígios do alvo na boneca e os danos que a boneca sofrer são refletidos no alvo (infinito de alcance).'
    },
    {
        name: 'Boogie Woogie',
        personagem: 'Aoi Todo',
        source: 'FM',
        pe: 0,
        action: 'Ação Bônus',
        desc: 'Ao bater palmas, troca instantaneamente a posição de dois alvos válidos (que tenham energia mínima) dentro de alcance. Pode incluir a si mesmo. Criaturas movidas ficam desprevenidas ao falhar em TR de Reflexos.'
    },
    {
        name: 'Chamas do Desastre',
        personagem: 'Jogo',
        source: 'FM',
        pe: 1,
        action: 'Ação Comum',
        desc: 'Cria e controla fogo e lava, fisicamente ou telepaticamente. Nível 0: criar chama e disparo ardente (1d10 queimante). Nível 1: aura de calor (2d6 aura), orbe de fogo (3d8). Nível 2: combustão imediata a distância (4d8 + incendiado), explosão flamejante em área.'
    },
    {
        name: 'Dez Sombras',
        personagem: 'Megumi Fushiguro',
        source: 'FM',
        pe: 2,
        action: 'Ação Comum',
        desc: 'Invoca shikigamis através de sombras nas mãos. Cada shikigami tem características próprias e pode ser exorcizado permanentemente. Inclui: Serpentes Divinas, Toad, Nue, Coelho, Tábua de Pedra, Max Elephant, Tigre Coroado e o lendário Mahoraga.'
    },
    {
        name: 'Fala Amaldiçoada',
        personagem: 'Toge Inumaki',
        source: 'FM',
        pe: 2,
        action: 'Ação Comum',
        desc: 'Reforça as palavras do usuário com energia amaldiçoada, obrigando o alvo a executar o comando. Comandos simples (parar, corra) até poderosos (exploda). Custo em PE e desgaste pessoal aumentam conforme o poder do comando. O usuário fala apenas em termos de oniguiri para preservar a voz.'
    },
    {
        name: 'Ilimitado',
        personagem: 'Satoru Gojo',
        source: 'FM',
        pe: 3,
        action: 'Passiva/Ação',
        desc: 'Traz para a realidade o conceito matemático do infinito, manipulando espaço. Passiva: Infinito (barreira automática que desacelera tudo). Ativo: Azul (atração), Vermelho (repulsão), Roxo (vazio destrutivo). Com os Seis Olhos, o custo de energia é quase zero.'
    },
    {
        name: 'Manipulação de Sangue',
        personagem: 'Clã Kamo / Choso',
        source: 'FM',
        pe: 1,
        action: 'Ação Comum',
        desc: 'Controla sangue — do próprio corpo ou de alvos marcados — para criar projéteis, lâminas e escudos. Convergência: concentra sangue em projéteis perfurantes de alta velocidade. Extensão: espalha sangue em área. Mais poderoso quando usada com o próprio sangue.'
    },
    {
        name: 'Formação de Gelo',
        personagem: 'Uraume',
        source: 'FM',
        pe: 1,
        action: 'Ação Comum',
        desc: 'Cria e controla gelo, congelando alvos e o ambiente. Pode criar paredes, lâminas e tempestades de gelo. Criaturas afetadas podem ser imobilizadas pela condição Congelado.'
    },
    {
        name: 'Santuário',
        personagem: 'Ryomen Sukuna',
        source: 'FM',
        pe: 2,
        action: 'Ação Comum',
        desc: 'Produz cortes invisíveis a partir da energia amaldiçoada. Dois tipos: Desmantelar (corte simples que ignora defesas) e Clivar (corte amplificado focado em criaturas, devastador contra amaldiçoados). A técnica circunda de mistérios; seus limites verdadeiros são desconhecidos.'
    },
    {
        name: 'Manipulação de Maldições',
        personagem: 'Suguru Geto',
        source: 'FM',
        pe: 2,
        action: 'Ação Completa',
        desc: 'Absorve espíritos amaldiçoados exorcizados para usá-los como armas. Pode armazenar um número limitado de maldições e invocá-las em combate. Maldições mais fortes consomem mais PE. Pode combinar maldições para criar efeitos únicos.'
    },
    {
        name: 'Transfiguração Inerte',
        personagem: 'Mahito',
        source: 'FM',
        pe: 2,
        action: 'Ação Comum',
        desc: 'Distorce e remolda a alma — e, por consequência, o corpo — de qualquer criatura tocada. Pode transformar, deformar ou matar ao manipular a forma da alma. Toque direto necessário. Imune a esta técnica quem tiver alma excepcionalmente firme.'
    }
];
