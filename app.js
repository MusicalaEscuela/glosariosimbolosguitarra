'use strict';

const $ = (q) => document.querySelector(q);

const el = {
  q: $('#q'),
  type: $('#type'),
  cat: $('#cat'),
  grid: $('#grid'),
  stats: $('#stats'),
};

// =====================================================
// DATA: Glosario (TAB + Partitura)
// type: "tab" | "notation" | "both"
// category: para agrupar en filtro
// example: strings cortos (no “partituras completas”, solo mini muestras)
// =====================================================
const GLOSSARY = [
  // ---------- TAB: básicos ----------
  {
    id: 'tab-fret-numbers',
    symbol: '0–24',
    name: 'Número de traste',
    type: 'tab',
    category: 'TAB · Lectura básica',
    meaning: 'El número indica qué traste pisas en esa cuerda. 0 = cuerda al aire.',
    how: 'Pon el dedo justo detrás del traste indicado y pulsa la cuerda.',
    example: `e|--0--1--3--|
B|-----------|
G|-----------|`,
    notes: 'En afinación estándar, 3 en la primera cuerda = Sol (G).'
  },
  {
    id: 'tab-strings',
    symbol: 'e B G D A E',
    name: 'Nombres de cuerdas',
    type: 'tab',
    category: 'TAB · Lectura básica',
    meaning: 'Las líneas representan cuerdas. La de arriba suele ser la 1ra cuerda (mi agudo).',
    how: 'Lee de izquierda a derecha (tiempo) y de arriba a abajo (cuerdas).',
    example: `e|--0--|
B|--1--|
G|--0--|
D|--2--|
A|--3--|
E|-----|`,
    notes: 'Esto es un acorde tipo Do (C) simplificado.'
  },
  {
    id: 'tab-rhythm-hints',
    symbol: '—  (espacios)',
    name: 'Ritmo implícito',
    type: 'tab',
    category: 'TAB · Lectura básica',
    meaning: 'TAB por sí sola no siempre indica duración. Los espacios sugieren ritmo, pero puede ser ambiguo.',
    how: 'Si hay partitura arriba o “stems”, sigue ese ritmo. Si no, escucha referencia.',
    example: `e|--0---0-0--|
B|--1---1-1--|`,
    notes: 'Muchos TAB “de internet” son creativos con el tiempo. Qué sorpresa.'
  },

  // ---------- TAB: articulaciones / técnicas ----------
  {
    id: 'tab-hammer-on',
    symbol: 'h',
    name: 'Hammer-on (ligado ascendente)',
    type: 'tab',
    category: 'TAB · Ligados',
    meaning: 'Sin repulsar la cuerda, “golpeas” un traste más alto para sonar otra nota.',
    how: 'Pulsa la primera nota y “cae” con firmeza el dedo en el traste siguiente.',
    example: `e|--5h7--|`,
    notes: 'Debe sonar claro sin segunda púa.'
  },
  {
    id: 'tab-pull-off',
    symbol: 'p',
    name: 'Pull-off (ligado descendente)',
    type: 'tab',
    category: 'TAB · Ligados',
    meaning: 'Sin repulsar, “arrastras” el dedo al soltar para que suene una nota más baja.',
    how: 'Pulsa la nota alta y al levantar el dedo, haz un mini “pellizco” hacia abajo/afuera.',
    example: `e|--7p5--|`,
    notes: 'Si solo levantas el dedo sin energía, queda fantasma.'
  },
  {
    id: 'tab-legato-chain',
    symbol: 'h / p (cadena)',
    name: 'Frase de legato',
    type: 'tab',
    category: 'TAB · Ligados',
    meaning: 'Combinación de hammer-ons y pull-offs para tocar varias notas con una sola pulsación.',
    how: 'Pulsa la primera, luego encadena h/p cuidando volumen parejo.',
    example: `e|--5h7p5h8p5--|`,
    notes: 'Control de mano izquierda, no magia.'
  },
  {
    id: 'tab-slide-up',
    symbol: '/ (slide up)',
    name: 'Slide ascendente',
    type: 'tab',
    category: 'TAB · Slides',
    meaning: 'Deslizas el dedo hacia un traste más alto manteniendo presión.',
    how: 'Pulsa la nota, desliza sin despegar y llega “justo” al traste destino.',
    example: `e|--5/7--|`,
    notes: 'El sonido intermedio importa: es un glissando.'
  },
  {
    id: 'tab-slide-down',
    symbol: '\\ (slide down)',
    name: 'Slide descendente',
    type: 'tab',
    category: 'TAB · Slides',
    meaning: 'Deslizas hacia un traste más bajo.',
    how: 'Igual que el ascendente pero bajando.',
    example: `e|--7\\5--|`,
    notes: 'En algunos TAB verás “s” en vez de / o \\.'
  },
  {
    id: 'tab-slide-to-nowhere',
    symbol: '5/  o  7\\',
    name: 'Slide “a ninguna parte”',
    type: 'tab',
    category: 'TAB · Slides',
    meaning: 'Deslizas fuera del registro audible o sin traste destino explícito.',
    how: 'Haz el slide y deja que se apague naturalmente.',
    example: `e|--5/----|`,
    notes: 'Recurso expresivo típico en rock/blues.'
  },
  {
    id: 'tab-bend',
    symbol: 'b',
    name: 'Bend',
    type: 'tab',
    category: 'TAB · Bends',
    meaning: 'Empujas o jalas la cuerda para subir el tono (como “estirar” la nota).',
    how: 'Apoya con dedos extra y sube hasta afinar el objetivo (medio tono, tono, etc.).',
    example: `e|--7b9--|`,
    notes: '7b9 = desde traste 7 subes para sonar como traste 9.'
  },
  {
    id: 'tab-bend-release',
    symbol: 'br / r',
    name: 'Bend & release',
    type: 'tab',
    category: 'TAB · Bends',
    meaning: 'Subes con bend y vuelves al tono original (release).',
    how: 'Sube afinado y regresa controlado, sin “caerse” fuera de tiempo.',
    example: `e|--7b9r7--|`,
    notes: 'A veces se escribe 7b9br7.'
  },
  {
    id: 'tab-prebend',
    symbol: '(pre)b',
    name: 'Pre-bend',
    type: 'tab',
    category: 'TAB · Bends',
    meaning: 'Primero subes la cuerda sin sonar, y luego pulsas ya “bend-eada”.',
    how: 'Bend en silencio, pulsa, luego suelta (si está indicado).',
    example: `e|--(7b9)r7--|`,
    notes: 'Suena llorón, en el buen sentido.'
  },
  {
    id: 'tab-vibrato',
    symbol: '~  o  vib',
    name: 'Vibrato',
    type: 'both',
    category: 'Expresión · Vibrato',
    meaning: 'Pequeñas variaciones rápidas de afinación para dar vida a la nota.',
    how: 'Mueve el dedo (y la mano) como micro-bends controlados.',
    example: `e|--7~~~--|`,
    notes: 'En partitura puede aparecer como línea ondulada.'
  },
  {
    id: 'tab-trill',
    symbol: 'tr',
    name: 'Trino (trill)',
    type: 'both',
    category: 'Expresión · Ornamentación',
    meaning: 'Alternancia rápida entre dos notas cercanas (principal + auxiliar).',
    how: 'Normalmente con hammer-on/pull-off repetido.',
    example: `e|--5tr7--|`,
    notes: 'En partitura aparece “tr” y, a veces, línea ondulada.'
  },
  {
    id: 'tab-dead-note',
    symbol: 'x',
    name: 'Nota muerta / apagada',
    type: 'both',
    category: 'Ataque · Percusión',
    meaning: 'Sonido percusivo sin altura definida (mute).',
    how: 'Apoya el dedo sin presionar hasta el traste y pulsa.',
    example: `e|--x-x-x--|`,
    notes: 'En partitura se marca con cabeza en “x”.'
  },
  {
    id: 'tab-palm-mute',
    symbol: 'PM—',
    name: 'Palm mute',
    type: 'both',
    category: 'Ataque · Mutes',
    meaning: 'Apagas parcialmente con el borde de la palma cerca del puente.',
    how: 'Apoya la palma apenas tocando la cuerda y pulsa.',
    example: `E|--0-0-0-0--|
   PM———|`,
    notes: 'Más cerca al puente = más definido; más lejos = más apagado.'
  },
  {
    id: 'tab-let-ring',
    symbol: 'let ring / L.R.',
    name: 'Dejar sonar',
    type: 'both',
    category: 'Sustain',
    meaning: 'No apagues la cuerda, deja que la nota se sostenga.',
    how: 'Evita tocar la cuerda con dedos/palma mientras suena.',
    example: `e|--0----|
B|-----1-|
   let ring`,
    notes: 'En partitura suele ser una línea o texto “let ring”.'
  },
  {
    id: 'tab-tapping',
    symbol: 'T',
    name: 'Tapping',
    type: 'tab',
    category: 'TAB · Técnicas',
    meaning: 'Golpeas una nota con un dedo de la mano derecha sobre el diapasón.',
    how: '“Martilla” el traste con la yema y retira con mini pull-off.',
    example: `e|--5h8T12p8p5--|`,
    notes: 'También se escribe “tap”.'
  },
  {
    id: 'tab-harmonics-natural',
    symbol: '<12>',
    name: 'Armónico natural',
    type: 'both',
    category: 'Timbre · Armónicos',
    meaning: 'Sonido cristalino tocando apenas el nodo (12, 7, 5, etc.).',
    how: 'Toca suavemente sobre el traste (sin pisar) y pulsa.',
    example: `e|--<12>--|`,
    notes: 'En partitura: cabeza de nota en rombo o “harm.”'
  },
  {
    id: 'tab-harmonics-artificial',
    symbol: 'AH / <n>',
    name: 'Armónico artificial',
    type: 'both',
    category: 'Timbre · Armónicos',
    meaning: 'Armónico producido pisando una nota y tocando el nodo relativo más arriba.',
    how: 'Pisa con izquierda, toca nodo con índice derecho y pulsa con pulgar (estilo clásico) o púa.',
    example: `e|--5 <17>--|`,
    notes: 'Muy usado en guitarra eléctrica y clásica avanzada.'
  },
  {
    id: 'tab-grace-note',
    symbol: 'g / ( )',
    name: 'Nota de adorno (grace note)',
    type: 'both',
    category: 'Expresión · Ornamentación',
    meaning: 'Nota muy rápida antes de la principal (apoyo o arrastre).',
    how: 'Hazla súper corta; la principal sigue siendo el “golpe” del tiempo.',
    example: `e|--(5)7--|`,
    notes: 'En partitura se dibuja pequeña y “tachada” o con barra.'
  },
  {
    id: 'tab-rake',
    symbol: 'rake',
    name: 'Rake (arrastre de cuerdas apagadas)',
    type: 'tab',
    category: 'TAB · Técnicas',
    meaning: 'Arrastras la púa por cuerdas muteadas antes de la nota objetivo.',
    how: 'Muta cuerdas previas y haz un rasgueo rápido hacia la nota final.',
    example: `e|-----7--|
B|--x-----|
G|--x-----|`,
    notes: 'Efecto “ataque” típico en solos.'
  },

  // ---------- Partitura: lectura y estructura ----------
  {
    id: 'nt-treble-clef',
    symbol: '𝄞',
    name: 'Clave de Sol',
    type: 'notation',
    category: 'Partitura · Lectura',
    meaning: 'Define alturas en el pentagrama. La guitarra suele leerse en clave de sol.',
    how: 'En guitarra, lo escrito suena una octava más grave (convención).',
    example: 'Pentagrama en clave de sol',
    notes: 'Sí, guitarra es un instrumento transpositor “de facto”.'
  },
  {
    id: 'nt-time-signature',
    symbol: '4/4, 3/4, 6/8…',
    name: 'Compás',
    type: 'notation',
    category: 'Partitura · Lectura',
    meaning: 'Indica organización del pulso: cuántos tiempos por compás y qué figura vale un tiempo.',
    how: 'Siente el pulso (numerador) y la unidad de pulso (denominador).',
    example: '3/4 = 3 pulsos de negra',
    notes: '6/8 suele sentirse en dos (dos pulsos de negra con puntillo).'
  },
  {
    id: 'nt-key-signature',
    symbol: '♯ ♭',
    name: 'Armadura',
    type: 'notation',
    category: 'Partitura · Lectura',
    meaning: 'Sostenidos o bemoles fijos durante la pieza.',
    how: 'Aplícalos a todas las notas de ese nombre, salvo alteración accidental.',
    example: '1♯ = Sol mayor / Mi menor',
    notes: 'La armadura no es decoración. Aunque parezca.'
  },
  {
    id: 'nt-accidentals',
    symbol: '♯ ♭ ♮',
    name: 'Alteraciones accidentales',
    type: 'notation',
    category: 'Partitura · Lectura',
    meaning: 'Cambian una nota puntualmente: sostenido, bemol, becuadro.',
    how: 'Se aplican hasta el final del compás (misma nota, misma octava) salvo que se anule.',
    example: '♮ cancela ♯ o ♭',
    notes: 'Ojo con la octava: no “se hereda” a otras octavas.'
  },
  {
    id: 'nt-tempo',
    symbol: '♩=120, Allegro…',
    name: 'Tempo',
    type: 'notation',
    category: 'Partitura · Interpretación',
    meaning: 'Velocidad del pulso, numérica o textual.',
    how: 'Si es ♩=120: 120 negras por minuto.',
    example: '♩=60 = 1 negra por segundo',
    notes: '“Allegro” no significa “rápido y ya”. También es carácter.'
  },

  // ---------- Partitura: dinámica y expresión ----------
  {
    id: 'nt-dynamics',
    symbol: 'pp p mp mf f ff',
    name: 'Dinámicas',
    type: 'notation',
    category: 'Partitura · Dinámica',
    meaning: 'Indican volumen relativo (suave a fuerte).',
    how: 'Controla ataque y apoyo; en guitarra cambia timbre según dónde pulses.',
    example: 'p → mf (más presencia)',
    notes: 'En eléctrica: volumen también depende de compresión/distorsión.'
  },
  {
    id: 'nt-crescendo-decrescendo',
    symbol: '<  >',
    name: 'Crescendo / Decrescendo',
    type: 'notation',
    category: 'Partitura · Dinámica',
    meaning: 'Sube o baja gradualmente el volumen.',
    how: 'Planea el arco: no “subas todo” en el primer segundo.',
    example: '< (crecer)  > (disminuir)',
    notes: 'También llamado hairpins.'
  },
  {
    id: 'nt-accent',
    symbol: '>',
    name: 'Acento',
    type: 'notation',
    category: 'Partitura · Articulación',
    meaning: 'Ataque más marcado en esa nota.',
    how: 'No siempre es más fuerte: a veces es más “punta”/claridad.',
    example: 'nota con >',
    notes: 'En guitarra: púa más firme o dedo con más intención.'
  },
  {
    id: 'nt-staccato',
    symbol: '•',
    name: 'Staccato',
    type: 'notation',
    category: 'Partitura · Articulación',
    meaning: 'Nota corta, separada.',
    how: 'Corta con mano izquierda o derecha (mute limpio).',
    example: '• sobre la nota',
    notes: 'No es “seco y feo”; es control.'
  },
  {
    id: 'nt-tenuto',
    symbol: '—',
    name: 'Tenuto',
    type: 'notation',
    category: 'Partitura · Articulación',
    meaning: 'Sostén la nota con su valor completo (o ligeramente más).',
    how: 'Evita apagar temprano.',
    example: '— sobre la nota',
    notes: 'A veces sugiere “peso”.'
  },
  {
    id: 'nt-slur',
    symbol: '⌒',
    name: 'Ligadura de expresión (slur)',
    type: 'both',
    category: 'Ligados',
    meaning: 'Conecta notas de manera legato (en guitarra suele implicar ligados h/p).',
    how: 'Una pulsación y la otra(s) con h/p, o transición suave si es fraseo.',
    example: 'arco sobre notas',
    notes: 'No confundir con ligadura de prolongación (tie).'
  },
  {
    id: 'nt-tie',
    symbol: 'tie (arco)',
    name: 'Ligadura de prolongación',
    type: 'notation',
    category: 'Partitura · Ritmo',
    meaning: 'Suma duraciones de la misma nota entre figuras/compases.',
    how: 'Se toca una sola vez y se sostiene sin reataque.',
    example: 'misma nota unida',
    notes: 'En guitarra: deja vibrar, no repiques.'
  },
  {
    id: 'nt-fermata',
    symbol: '𝄐',
    name: 'Fermata',
    type: 'notation',
    category: 'Partitura · Interpretación',
    meaning: 'Sostén más de lo escrito (pausa/énfasis).',
    how: 'Mantén sonido y respira musicalmente antes de seguir.',
    example: '𝄐 sobre nota/silencio',
    notes: 'Duración depende del estilo y dirección.'
  },

  // ---------- Partitura: repeticiones / navegación ----------
  {
    id: 'nt-repeat-bars',
    symbol: '|:  :|',
    name: 'Barras de repetición',
    type: 'notation',
    category: 'Partitura · Forma',
    meaning: 'Repite la sección entre los signos.',
    how: 'Vuelve al inicio del bloque y repite.',
    example: '|: compases :|',
    notes: 'A veces cambia final con “voltas”.'
  },
  {
    id: 'nt-voltas',
    symbol: '1. 2.',
    name: 'Casillas (voltas)',
    type: 'notation',
    category: 'Partitura · Forma',
    meaning: 'Final alternativo en repetición (1ra vez, 2da vez...).',
    how: 'Primera pasada toca “1.”, repite y en la segunda toma “2.”.',
    example: '1. … 2. …',
    notes: 'Clásico de partituras de estudio.'
  },
  {
    id: 'nt-dc-ds-coda',
    symbol: 'D.C. / D.S. / Coda',
    name: 'Saltos (Da Capo, Dal Segno, Coda)',
    type: 'notation',
    category: 'Partitura · Forma',
    meaning: 'Indican volver al inicio (D.C.) o al signo (D.S.) y, a veces, saltar a Coda.',
    how: 'Sigue la instrucción exacta (D.C. al Fine / al Coda).',
    example: 'D.S. al Coda',
    notes: 'Parecen instrucciones de laberinto. Lo son.'
  },

  // ---------- Guitarra en partitura: digitación, posición, cuerdas ----------
  {
    id: 'gt-left-fingering',
    symbol: '1 2 3 4',
    name: 'Digitación mano izquierda',
    type: 'notation',
    category: 'Guitarra · Digitación',
    meaning: 'Dedos: 1 índice, 2 medio, 3 anular, 4 meñique.',
    how: 'Respeta digitación sugerida si ayuda a fluidez.',
    example: '1-2-4 en pasajes',
    notes: 'No siempre es obligación, pero suele tener sentido.'
  },
  {
    id: 'gt-right-fingering',
    symbol: 'p i m a',
    name: 'Digitación mano derecha (clásica)',
    type: 'notation',
    category: 'Guitarra · Digitación',
    meaning: 'Pulgar (p), índice (i), medio (m), anular (a).',
    how: 'Arpegios y melodía acompañada se organizan con esto.',
    example: 'p-i-m-a',
    notes: 'En fingerstyle moderno también aparece “c” (meñique) a veces.'
  },
  {
    id: 'gt-string-numbers',
    symbol: '① ② ③ ④ ⑤ ⑥',
    name: 'Número de cuerda',
    type: 'notation',
    category: 'Guitarra · Lectura',
    meaning: 'Indica en qué cuerda tocar la nota (muy útil por posiciones).',
    how: 'Toca la misma nota pero en la cuerda indicada.',
    example: 'nota + “3” = tercera cuerda',
    notes: 'Evita cambios de timbre no deseados.'
  },
  {
    id: 'gt-position',
    symbol: 'CIII, V, VII…',
    name: 'Posición',
    type: 'notation',
    category: 'Guitarra · Lectura',
    meaning: 'Indica la zona del diapasón (posición) donde se ejecuta el pasaje.',
    how: '“V” sugiere base cerca al 5to traste.',
    example: 'V (quinto traste)',
    notes: 'En clásica aparece mucho como números romanos.'
  },
  {
    id: 'gt-barre',
    symbol: 'C (cejilla) / barré',
    name: 'Cejilla (barre)',
    type: 'notation',
    category: 'Guitarra · Técnica',
    meaning: 'El índice presiona varias cuerdas a la vez en un mismo traste.',
    how: 'Alinea el dedo y ajusta presión y ángulo.',
    example: 'C V = cejilla en traste 5',
    notes: 'Media cejilla: solo algunas cuerdas.'
  },
  {
    id: 'gt-arpeggio-sign',
    symbol: '⟂⟂ (línea ondulada)',
    name: 'Arpegio',
    type: 'notation',
    category: 'Guitarra · Técnica',
    meaning: 'Las notas del acorde se tocan una tras otra, no simultáneas.',
    how: 'Rasguea suave o arpegia con dedos según estilo.',
    example: 'línea ondulada junto al acorde',
    notes: 'En clásica: arpegio con p-i-m-a.'
  },

  // ---------- Ambos: recursos comunes ----------
  {
    id: 'both-rests',
    symbol: '𝄽 𝄾 𝄿…',
    name: 'Silencios',
    type: 'notation',
    category: 'Partitura · Ritmo',
    meaning: 'Indican pausas (negra, corchea, etc.).',
    how: 'Cuenta el silencio igual que contarías notas.',
    example: 'silencio de negra',
    notes: 'En TAB a veces ni aparecen. Qué práctico… 😅'
  },
  {
    id: 'both-tremolo-picking',
    symbol: '/// (tremolo)',
    name: 'Trémolo / tremolo picking',
    type: 'both',
    category: 'Ataque · Repetición',
    meaning: 'Repetición rápida de una nota (o patrón p-a-m-i en clásica).',
    how: 'Eléctrica: púa alternada rápida. Clásica: patrón de trémolo.',
    example: 'nota con barras / o “trem.”',
    notes: 'En clásica: trémolo = ilusión de nota sostenida.'
  },
];

// =====================================================
// Helpers
// =====================================================
function uniq(arr){ return [...new Set(arr)]; }

function norm(s){
  return (s || '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu,'');
}

function pill(label, value){
  const d = document.createElement('div');
  d.className = 'pill';
  d.innerHTML = `${label} <b>${value}</b>`;
  return d;
}

function badge(text, primary=false){
  const b = document.createElement('span');
  b.className = 'badge' + (primary ? ' badge--primary' : '');
  b.textContent = text;
  return b;
}

function entryCard(item){
  const card = document.createElement('article');
  card.className = 'card entry';

  const top = document.createElement('div');
  top.className = 'entry__top';

  const left = document.createElement('div');
  left.innerHTML = `
    <div class="symbol">${escapeHtml(item.symbol)}</div>
    <div class="name">${escapeHtml(item.name)}</div>
  `;

  const right = document.createElement('div');
  right.className = 'badges';
  right.appendChild(badge(item.type === 'notation' ? 'Partitura' : item.type === 'tab' ? 'TAB' : 'TAB + Partitura', true));
  right.appendChild(badge(item.category));

  top.appendChild(left);
  top.appendChild(right);

  const meaning = document.createElement('div');
  meaning.className = 'meaning';
  meaning.textContent = item.meaning;

  const kv = document.createElement('div');
  kv.className = 'kv';
  kv.innerHTML = `
    <div class="k">Cómo se hace</div><div class="v">${escapeHtml(item.how)}</div>
    <div class="k">Ejemplo</div><div class="v">${item.example ? `<div class="code">${escapeHtml(item.example)}</div>` : '—'}</div>
    <div class="k">Notas</div><div class="v">${escapeHtml(item.notes || '—')}</div>
  `;

  card.appendChild(top);
  card.appendChild(meaning);
  card.appendChild(kv);
  return card;
}

function escapeHtml(str){
  return (str ?? '').toString()
    .replaceAll('&','&amp;')
    .replaceAll('<','&lt;')
    .replaceAll('>','&gt;')
    .replaceAll('"','&quot;')
    .replaceAll("'","&#039;");
}

// =====================================================
// Render + filtros
// =====================================================
function loadCategories(){
  const cats = uniq(GLOSSARY.map(x => x.category)).sort((a,b)=>a.localeCompare(b,'es'));
  for (const c of cats){
    const opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    el.cat.appendChild(opt);
  }
}

function applyFilters(){
  const q = norm(el.q.value);
  const type = el.type.value;
  const cat = el.cat.value;

  const filtered = GLOSSARY.filter(item => {
    const hay = norm([item.symbol, item.name, item.meaning, item.how, item.category, item.notes].join(' '));
    const okQ = !q || hay.includes(q);

    const okType =
      type === 'all' ? true :
      type === 'both' ? item.type === 'both' :
      item.type === type;

    const okCat = cat === 'all' ? true : item.category === cat;

    return okQ && okType && okCat;
  });

  el.grid.innerHTML = '';
  filtered.forEach(item => el.grid.appendChild(entryCard(item)));

  el.stats.innerHTML = '';
  el.stats.appendChild(pill('Entradas', filtered.length));
  el.stats.appendChild(pill('Total', GLOSSARY.length));
  el.stats.appendChild(pill('Categorías', uniq(GLOSSARY.map(x=>x.category)).length));
}

function init(){
  loadCategories();
  applyFilters();

  el.q.addEventListener('input', applyFilters);
  el.type.addEventListener('change', applyFilters);
  el.cat.addEventListener('change', applyFilters);
}

init();