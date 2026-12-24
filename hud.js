// Futebol 26 — placar, painéis e textos desenhados por cima do 3D

const Hud = (() => {
  const canvas = document.getElementById('hud');
  const ctx = canvas.getContext('2d');
  const COR_J = ['#ff3b3b', '#4cc9f0'];   // J1 vermelho, J2 azul
  const etiqueta = t => (eCPU(t) ? 'CPU' : `J${t + 1}`);
  let s = 1;   // escala (pixels do ecrã)

  function redimensionar() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    s = dpr * Math.min(1.25, Math.max(0.7, innerHeight / 760));
  }
  addEventListener('resize', redimensionar);
  redimensionar();

  function caixa(x, y, w, h, cor, raio = 6) {
    ctx.fillStyle = cor;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, raio * s);
    ctx.fill();
  }

  function texto(t, x, y, tam, cor, alinhar = 'left', peso = 'bold', largura) {
    ctx.font = `${peso} ${tam * s}px "Segoe UI", system-ui, sans-serif`;
    ctx.textAlign = alinhar;
    ctx.fillStyle = cor;
    if (largura) ctx.fillText(t, x, y, largura); else ctx.fillText(t, x, y);
  }

  // ---------- Emblemas dourados dos PlayStyles ----------
  // Nome oficial do PlayStyle no FC (em inglês, como aparece no jogo)
  const nomeFC = nome => (PLAYSTYLES_FC[nome] ? PLAYSTYLES_FC[nome].en : nome);

  function iconePS(nome, cx, cy, r, plus = true) {
    // Como no FC 26: PlayStyle+ = diamante de joia amarelo-dourado (em cima plano, em baixo em bico);
    // PlayStyle normal = losango branco. O desenho é sempre preto e grosso.
    const losango = plus
      ? (raio) => {
        ctx.beginPath();
        ctx.moveTo(cx - raio * 0.64, cy - raio * 0.72);
        ctx.lineTo(cx + raio * 0.64, cy - raio * 0.72);
        ctx.lineTo(cx + raio * 1.0, cy - raio * 0.22);
        ctx.lineTo(cx, cy + raio * 0.95);
        ctx.lineTo(cx - raio * 1.0, cy - raio * 0.22);
        ctx.closePath();
      }
      : (raio) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy - raio * 0.92); ctx.lineTo(cx + raio * 0.92, cy);
        ctx.lineTo(cx, cy + raio * 0.92); ctx.lineTo(cx - raio * 0.92, cy);
        ctx.closePath();
      };
    // Ouro polido (como no FC): claro em cima à esquerda, mais escuro no meio, brilho outra vez em baixo
    const fundo = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    if (plus) {
      fundo.addColorStop(0, '#fff4b5'); fundo.addColorStop(0.3, '#e9c75a'); fundo.addColorStop(0.55, '#c99a22');
      fundo.addColorStop(0.8, '#e6c25a'); fundo.addColorStop(1, '#b08419');
    } else { fundo.addColorStop(0, '#ffffff'); fundo.addColorStop(1, '#d4d4d4'); }
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 5 * s;
    losango(r);
    ctx.fillStyle = fundo;
    ctx.fill();
    ctx.restore();
    if (plus) {
      // ouro escovado: um brilho claro no meio, como metal polido à luz
      ctx.save(); losango(r); ctx.clip();
      const luz = ctx.createRadialGradient(cx + r * 0.15, cy - r * 0.2, r * 0.05, cx, cy, r * 1.1);
      luz.addColorStop(0, 'rgba(255,250,215,0.75)'); luz.addColorStop(0.45, 'rgba(255,240,180,0.18)'); luz.addColorStop(1, 'rgba(120,80,0,0.25)');
      ctx.fillStyle = luz; ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      ctx.restore();
    }
    // Borda: escura por fora e um fio claro por dentro (como metal com relevo)
    losango(r);
    ctx.strokeStyle = plus ? '#7a5a0c' : '#8a8a8a';
    ctx.lineWidth = 1.4 * s;
    ctx.stroke();
    losango(r * 0.9);
    ctx.strokeStyle = plus ? 'rgba(255,246,200,0.85)' : 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 1 * s;
    ctx.stroke();

    // Desenho de dentro
    const k = r / 20 * (plus ? 0.84 : 0.66);
    ctx.save();
    losango(r * 0.98);
    ctx.clip();               // o desenho nunca sai da forma
    ctx.translate(cx, cy - (plus ? r * 0.05 : 0));
    ctx.scale(k, k);
    const corDesenho = '#111111';
    ctx.fillStyle = corDesenho;
    ctx.strokeStyle = corDesenho;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    // Peças para os desenhos: bola de futebol, baliza com rede, setas, jogadores, luvas e botas
    const escuro = plus ? '#e2bd4f' : '#f0f0f0';   // cor dos pormenores claros (a cor do fundo)
    const L = (w) => { ctx.lineWidth = w; };
    // Bola de futebol como nos ícones do FC: clara, com contorno e pentágonos pretos
    const bola = (x, y, r) => {
      ctx.save(); ctx.shadowBlur = 0;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = escuro; ctx.fill();
      ctx.clip();
      ctx.fillStyle = '#111111';
      const pent = (px, py, pr, rot) => {
        ctx.beginPath();
        for (let i = 0; i < 5; i++) { const a = rot + i * Math.PI * 2 / 5; ctx.lineTo(px + Math.cos(a) * pr, py + Math.sin(a) * pr); }
        ctx.closePath(); ctx.fill();
      };
      pent(x, y, r * 0.38, -Math.PI / 2);
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + Math.PI / 5 + i * Math.PI * 2 / 5;
        pent(x + Math.cos(a) * r * 1.02, y + Math.sin(a) * r * 1.02, r * 0.36, a);
      }
      ctx.strokeStyle = '#111111'; ctx.lineWidth = Math.max(0.6, r * 0.09);
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + i * Math.PI * 2 / 5;
        ctx.moveTo(x + Math.cos(a) * r * 0.38, y + Math.sin(a) * r * 0.38);
        ctx.lineTo(x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72);
      }
      ctx.stroke();
      ctx.restore();
      ctx.save(); ctx.strokeStyle = '#111111'; ctx.lineWidth = Math.max(0.8, r * 0.16);
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    };
    const baliza = (x0, y0, x1, y1) => {
      ctx.save();
      L(0.7); ctx.globalAlpha = 0.55; ctx.beginPath();
      for (let x = x0 + 2.2; x < x1; x += 2.2) { ctx.moveTo(x, y0); ctx.lineTo(x, y1); }
      for (let y = y0 + 2.2; y < y1; y += 2.2) { ctx.moveTo(x0, y); ctx.lineTo(x1, y); }
      ctx.stroke(); ctx.restore();
      L(1.8); ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x0, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y1); ctx.stroke();
    };
    const seta = (pts, tracejado = false, ponta = true) => {
      ctx.save(); L(1.6);
      if (tracejado) ctx.setLineDash([2.2, 2]);
      ctx.beginPath(); ctx.moveTo(pts[0], pts[1]);
      if (pts.length === 4) ctx.lineTo(pts[2], pts[3]);
      else ctx.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]);
      ctx.stroke(); ctx.setLineDash([]);
      if (ponta) {
        const n = pts.length, ex = pts[n - 2], ey = pts[n - 1], px = pts[n - 4], py = pts[n - 3];
        const a = Math.atan2(ey - py, ex - px);
        ctx.beginPath(); ctx.moveTo(ex, ey);
        ctx.lineTo(ex - Math.cos(a - 0.5) * 4, ey - Math.sin(a - 0.5) * 4);
        ctx.lineTo(ex - Math.cos(a + 0.5) * 4, ey - Math.sin(a + 0.5) * 4);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    };
    const velocidade = (x, y, n = 3, comp = 7) => {
      ctx.save(); L(1.4); ctx.beginPath();
      for (let i = 0; i < n; i++) { const dy = (i - (n - 1) / 2) * 3; ctx.moveTo(x, y + dy); ctx.lineTo(x - comp + Math.abs(dy) * 0.6, y + dy); }
      ctx.stroke(); ctx.restore();
    };
    // Jogador: cabeça + corpo em linhas (ângulos em radianos: tronco, braços, pernas)
    // Jogador em silhueta grossa (como as figuras do FC): tr = inclinação do tronco; braços e pernas em ângulos
    const jogador = (x, y, e, tr = 0, bE = 0.5, bD = -0.5, pE = 0.35, pD = -0.35) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(e, e);
      const ox = Math.sin(tr) * 6, oy = -Math.cos(tr) * 6;
      ctx.beginPath(); ctx.arc(ox * 1.5, oy * 1.5, 2.7, 0, Math.PI * 2); ctx.fill();
      ctx.lineCap = 'round';
      ctx.lineWidth = 4.6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(ox, oy); ctx.stroke();
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (const a of [bE, bD]) { ctx.moveTo(ox * 0.85, oy * 0.85); ctx.lineTo(ox * 0.85 + Math.sin(a + tr + Math.PI) * 5.5, oy * 0.85 - Math.cos(a + tr + Math.PI) * 5.5); }
      ctx.stroke();
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      for (const a of [pE, pD]) { ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a + tr + Math.PI) * 7, -Math.cos(a + tr + Math.PI) * 7); }
      ctx.stroke();
      // pormenores: linha dos calções e gola
      ctx.strokeStyle = escuro; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(ox * 0.2 - Math.cos(tr) * 2.2, oy * 0.2 - Math.sin(tr) * 2.2); ctx.lineTo(ox * 0.2 + Math.cos(tr) * 2.2, oy * 0.2 + Math.sin(tr) * 2.2);
      ctx.moveTo(ox * 0.95 - Math.cos(tr) * 1.4, oy * 0.95 - Math.sin(tr) * 1.4); ctx.lineTo(ox * 0.95 + Math.cos(tr) * 1.4, oy * 0.95 + Math.sin(tr) * 1.4);
      ctx.stroke();
      ctx.restore();
    };
    const corredor = (x, y, e = 1, inclina = 0) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(inclina); ctx.scale(e, e);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.arc(4, -11.5, 2.9, 0, Math.PI * 2); ctx.fill();                 // cabeça
      ctx.lineWidth = 4.6; ctx.beginPath(); ctx.moveTo(2.2, -7); ctx.lineTo(-1.5, 1); ctx.stroke();   // tronco
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(1.6, -6); ctx.lineTo(6.5, -3.5); ctx.lineTo(8, -8); ctx.stroke();    // braço da frente
      ctx.beginPath(); ctx.moveTo(1.6, -6); ctx.lineTo(-3.5, -4.5); ctx.lineTo(-6.5, -8); ctx.stroke(); // braço de trás
      ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.moveTo(-1.5, 1); ctx.lineTo(4.5, 3); ctx.lineTo(3.5, 10.5); ctx.stroke();   // perna da frente
      ctx.beginPath(); ctx.moveTo(-1.5, 1); ctx.lineTo(-5.5, 6.5); ctx.lineTo(-11.5, 6); ctx.stroke(); // perna de trás
      // pormenores: calções, manga, meias e chuteiras
      ctx.strokeStyle = escuro; ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(-3.2, -0.8); ctx.lineTo(0.6, 0.6);          // calções
      ctx.moveTo(4.2, -5.6); ctx.lineTo(3.8, -3.6);          // manga
      ctx.moveTo(2.4, 8); ctx.lineTo(4.8, 8.3);              // meia da frente
      ctx.moveTo(-9.2, 4.9); ctx.lineTo(-9.4, 7.2);          // meia de trás
      ctx.stroke();
      ctx.fillStyle = escuro; ctx.beginPath(); ctx.arc(5.1, -12.2, 0.7, 0, Math.PI * 2); ctx.fill();   // olho
      ctx.restore();
    };
    const luva = (x, y, e = 1, rot = 0) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(e, e);
      ctx.beginPath();
      ctx.moveTo(-4, 6); ctx.lineTo(-4.5, -1);
      for (let i = 0; i < 4; i++) { const fx = -4 + i * 2.6; ctx.lineTo(fx, -6.5 + Math.abs(i - 1.5) * 0.8); ctx.lineTo(fx + 2, -6.5 + Math.abs(i - 1.5) * 0.8); }
      ctx.lineTo(4.6, 0); ctx.lineTo(6.5, -2.5); ctx.lineTo(7, 0); ctx.lineTo(4.5, 4); ctx.lineTo(4, 6); ctx.closePath(); ctx.fill();
      // pormenores: dedos separados e fita do pulso
      ctx.strokeStyle = escuro; ctx.lineWidth = 0.7; ctx.beginPath();
      for (let i = 1; i < 4; i++) { const fx = -4 + i * 2.6 - 0.3; ctx.moveTo(fx, -5.6); ctx.lineTo(fx, -1.5); }
      ctx.moveTo(-4.2, 3.6); ctx.lineTo(4.4, 3.6);
      ctx.stroke();
      ctx.restore();
    };
    const bota = (x, y, e = 1, rot = 0) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(e, e);
      ctx.beginPath(); ctx.moveTo(-5, -6); ctx.lineTo(-1, -6); ctx.lineTo(0, -1); ctx.lineTo(6, 0);
      ctx.quadraticCurveTo(8, 1.5, 7, 3); ctx.lineTo(-5, 3); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.fillStyle = escuro; ctx.shadowBlur = 0;
      for (const sx of [-3.5, 0, 3.5]) ctx.fillRect(sx, 3, 1.2, 1.4);
      // pormenores: atacadores e risca de lado
      ctx.strokeStyle = escuro; ctx.lineWidth = 0.7; ctx.beginPath();
      for (const lx of [1, 2.6, 4.2]) { ctx.moveTo(lx, -0.6); ctx.lineTo(lx - 0.8, 0.9); }
      ctx.moveTo(-4, 1.6); ctx.quadraticCurveTo(0, -0.5, 5, 1.8);
      ctx.stroke();
      ctx.restore(); ctx.restore();
    };
    const cabecaPerfil = (x, y, e = 1) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(e, e);
      ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-2, 4); ctx.lineTo(-2.5, 9); ctx.lineTo(2.5, 9); ctx.lineTo(2, 4); ctx.fill();
      // pormenores: olho, orelha e cabelo
      ctx.fillStyle = escuro; ctx.beginPath(); ctx.arc(2.4, -0.8, 0.8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = escuro; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(-1, 0.5, 1.4, -1.2, 1.6);
      ctx.moveTo(-4.4, -2); ctx.quadraticCurveTo(0, -4.6, 4.2, -2.4); ctx.stroke();
      ctx.restore();
    };
    const cone = (x, y, e = 1) => {
      ctx.beginPath(); ctx.moveTo(x, y - 5 * e); ctx.lineTo(x + 3.2 * e, y + 3 * e); ctx.lineTo(x - 3.2 * e, y + 3 * e); ctx.closePath(); ctx.fill();
    };
    const bloco = (x0, y0, x1, y1) => { ctx.fillRect(x0, y0, x1 - x0, y1 - y0); };
    const alvo = (x, y, r0) => {
      ctx.save(); L(1.5); ctx.beginPath(); ctx.arc(x, y, r0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y, r0 * 0.45, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    };
    switch (nome) {
      // ----- Remate -----
      case 'Remate Colocado':   // Finesse Shot: bola com efeito a entrar no canto da baliza (poucos riscos)
        L(3); ctx.beginPath(); ctx.moveTo(-6, -12); ctx.lineTo(10, -12); ctx.lineTo(10, 12); ctx.stroke();
        bola(-1, 2, 7);
        break;
      case 'Remate Potente':    // Power Shot: bola rápida com rasto curvo e riscas
        bola(5, 1, 7.5);
        L(3.2); ctx.beginPath(); ctx.arc(5, 1, 11, Math.PI * 0.62, Math.PI * 1.38); ctx.stroke();
        for (const [y0, l] of [[-5, 9], [0, 12], [5, 9]]) { ctx.beginPath(); ctx.moveTo(-6 - l * 0.4, y0); ctx.lineTo(-6 - l, y0 + 0.01); L(2.4); ctx.stroke(); }
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.strokeStyle = '#111111'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(5, 1, 14.2, Math.PI * 0.78, Math.PI * 1.22); ctx.stroke(); ctx.restore();
        break;
      case 'Remate Rasteiro':   // Low Driven Shot: jogador a rematar a bola rasteira
        corredor(-4, 1, 1, 0.1); bola(9, 9, 4); velocidade(15, 9, 2, -3);
        L(1.8); ctx.beginPath(); ctx.moveTo(-14, 13.5); ctx.lineTo(14, 13.5); ctx.stroke(); break;
      case 'Chapéu': {          // Chip Shot (FC: mão, bola e rasto por cima)
        ctx.save(); ctx.translate(-6, 3);
        ctx.beginPath(); ctx.moveTo(-4, 9); ctx.lineTo(-5.5, 1);
        for (const [dx, dy] of [[-6, -6], [-3, -9], [0.2, -9], [3.2, -7]]) { ctx.lineTo(dx, dy); ctx.lineTo(dx + 2.4, dy); ctx.lineTo(dx + 2.4, -1); }
        ctx.lineTo(6.5, -1); ctx.lineTo(9, -4); ctx.lineTo(10, -2); ctx.lineTo(5, 6); ctx.lineTo(4, 9); ctx.closePath(); ctx.fill();
        ctx.restore();
        bola(7, 1, 6.5);
        L(2.4); ctx.beginPath(); ctx.arc(2, 2, 13, Math.PI * 1.15, Math.PI * 1.5); ctx.stroke();
        ctx.beginPath(); ctx.arc(2, 2, 10, Math.PI * 1.2, Math.PI * 1.45); ctx.stroke();
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.beginPath(); for (const fx of [-10.2, -7.2, -4.2]) { ctx.moveTo(fx, -1.5); ctx.lineTo(fx, 0.5); } ctx.moveTo(-9.5, 6); ctx.quadraticCurveTo(-6.5, 8, -3.5, 6); ctx.stroke(); ctx.restore();
        break;
      }
      case 'Bola Parada':       // Dead Ball: bola parada na marca, com a baliza por cima
        L(3); ctx.beginPath(); ctx.moveTo(-11, -6); ctx.lineTo(-11, -12); ctx.lineTo(11, -12); ctx.lineTo(11, -6); ctx.stroke();
        bola(0, 1, 6.8);
        L(2.4); ctx.beginPath(); ctx.ellipse(0, 9.5, 9, 2.8, 0, 0, Math.PI); ctx.stroke();
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.strokeStyle = '#111111'; ctx.lineWidth = 0.6; ctx.globalAlpha = 0.6; ctx.beginPath(); for (let x = -8; x <= 8; x += 4) { ctx.moveTo(x, -12); ctx.lineTo(x, -8); } ctx.stroke(); ctx.globalAlpha = 1; ctx.fillStyle = '#111111'; ctx.beginPath(); ctx.arc(0, 12.5, 1.2, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        break;
      case 'Trivela':           // Trivela: bota a bater com a parte de fora, bola em curva
        bota(-5, 6, 0.95, 0.3); bola(6, 4, 4.4); seta([8, -1, 14, -9, 4, -12]); break;
      case 'Acrobático':        // Acrobatic: pontapé de bicicleta
        jogador(-1, 2, 1, Math.PI * 0.85, 1.4, -1.4, 0.9, -0.2); bola(9, -9, 3.6); break;
      case 'Cabeceamento Potente':   // Power Header: cabeça a bater na bola com força
        cabecaPerfil(-6, -1); bola(7, -4, 5); velocidade(1, -4, 3, 0.1); seta([12, -4, 15, -4]); break;
      case 'Cabeceamento Preciso':   // Precision Header: jogador lançado à bola, de cabeça
        corredor(-2, 3, 1.05, -0.25); bola(9, -10, 4.2); break;
      case 'Gamechanger':       // Gamechanger: bola com um floreado e estrelinhas
        bola(3, 3, 6.5); L(2.6); ctx.beginPath(); ctx.moveTo(-12, 10); ctx.bezierCurveTo(-14, -2, -4, -12, 6, -9); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(10, -9); ctx.lineTo(4, -13); ctx.lineTo(4, -5); ctx.closePath(); ctx.fill();
        for (const [sx, sy, sr] of [[-8, -10, 3], [12, 9, 2.4]]) {
          ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? sr * 0.35 : sr; ctx.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); } ctx.closePath(); ctx.fill();
        }
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.strokeStyle = '#111111'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-10, 12); ctx.bezierCurveTo(-11, 2, -5, -6, 2, -6.5); ctx.stroke(); ctx.restore();
        break;
      case 'Passe Incisivo':    // Incisive Pass: marcador de destino (passe ao sítio exato)
        ctx.moveTo(0, 6); ctx.bezierCurveTo(-8, -3, -8, -13, 0, -13); ctx.bezierCurveTo(8, -13, 8, -3, 0, 6); ctx.fill();
        ctx.save(); ctx.fillStyle = escuro; ctx.beginPath(); ctx.arc(0, -6.5, 3, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        L(2.4); ctx.beginPath(); ctx.ellipse(0, 8, 11, 3.5, 0, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, -6.5, 5, Math.PI * 1.1, Math.PI * 1.45); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-7, 10.5); ctx.lineTo(7, 10.5); ctx.stroke(); ctx.restore();
        break;
      case 'Passe Tenso':       // Pinged Pass: seta com riscas de velocidade a apontar
        ctx.moveTo(2, -9); ctx.lineTo(14, 0); ctx.lineTo(2, 9); ctx.lineTo(4.5, 3); ctx.lineTo(-2, 3); ctx.lineTo(-2, -3); ctx.lineTo(4.5, -3); ctx.closePath(); ctx.fill();
        for (const [y0, x0] of [[-6, -14], [0, -15], [6, -14]]) {
          ctx.beginPath(); ctx.moveTo(x0, y0 - 0.6); ctx.lineTo(-3, y0 * 0.45 - 1.6); ctx.lineTo(-3, y0 * 0.45 + 1.6); ctx.lineTo(x0, y0 + 0.6); ctx.closePath(); ctx.fill();
        }
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-0.5, 0); ctx.lineTo(9, 0); ctx.moveTo(4, -5); ctx.lineTo(10, -0.6); ctx.stroke(); ctx.restore();
        break;
      case 'Passe Longo':       // Long Ball Pass: seta curva grande
        L(4.2); ctx.beginPath(); ctx.moveTo(-12, 9); ctx.quadraticCurveTo(-10, -11, 6, -6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(13, -2); ctx.lineTo(3, -13); ctx.lineTo(1, 2); ctx.closePath(); ctx.fill();
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-11.2, 7); ctx.quadraticCurveTo(-9.5, -9, 4, -6); ctx.stroke(); ctx.restore();
        break;
      case 'Tiki-Taka': {       // Tiki Taka: triângulo virado para baixo feito de três setas grossas
        L(4.2);
        const P = [[-12, -9], [12, -9], [0, 12]];
        for (let i = 0; i < 3; i++) {
          const [x0, y0] = P[i], [x1, y1] = P[(i + 1) % 3];
          const ax = x0 + (x1 - x0) * 0.12, ay = y0 + (y1 - y0) * 0.12, bx = x0 + (x1 - x0) * 0.7, by = y0 + (y1 - y0) * 0.7;
          ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
          const a = Math.atan2(y1 - y0, x1 - x0);
          ctx.beginPath(); ctx.moveTo(bx + Math.cos(a) * 6, by + Math.sin(a) * 6);
          ctx.lineTo(bx + Math.cos(a + 2.1) * 5, by + Math.sin(a + 2.1) * 5);
          ctx.lineTo(bx + Math.cos(a - 2.1) * 5, by + Math.sin(a - 2.1) * 5); ctx.closePath(); ctx.fill();
        }
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-8, -9); ctx.lineTo(4, -9); ctx.moveTo(10, -6); ctx.lineTo(4, 5); ctx.moveTo(-3, 8); ctx.lineTo(-9, -3); ctx.stroke(); ctx.restore();
        break;
      }
      case 'Cruzamento Tenso':  // Whipped Pass: duas faixas curvas com seta
        for (const [dy, e] of [[-4, 1], [5, 0.8]]) {
          ctx.save(); ctx.translate(0, dy); ctx.scale(e, e);
          L(3.4); ctx.beginPath(); ctx.moveTo(-12, 8); ctx.quadraticCurveTo(-12, -6, 6, -6); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(13, -6); ctx.lineTo(5, -12); ctx.lineTo(5, 0); ctx.closePath(); ctx.fill();
          ctx.restore();
        }
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; for (const [dy, e] of [[-4, 1], [5, 0.8]]) { ctx.save(); ctx.translate(0, dy); ctx.scale(e, e); ctx.beginPath(); ctx.moveTo(-12, 6); ctx.quadraticCurveTo(-12, -6, 5, -6); ctx.stroke(); ctx.restore(); } ctx.restore();
        break;
      case 'Inventivo':         // Inventive: pegadas (toques inesperados)
        for (const [px, py, rot] of [[-5, 4, -0.3], [5, -4, 0.3]]) {
          ctx.save(); ctx.translate(px, py); ctx.rotate(rot);
          ctx.beginPath(); ctx.ellipse(0, 2, 3.2, 5.2, 0, 0, Math.PI * 2); ctx.fill();
          for (let t = 0; t < 4; t++) { ctx.beginPath(); ctx.arc(-2.4 + t * 1.6, -5 + Math.abs(t - 1.5) * 0.5, 0.9, 0, Math.PI * 2); ctx.fill(); }
          ctx.restore();
        }
        seta([-12, -8, -6, -12]); break;
      case 'Intercetor':        // Intercept: anzol (apanha os passes)
        L(3.6); ctx.beginPath(); ctx.moveTo(4, -13); ctx.lineTo(4, 4); ctx.arc(-2, 4, 6, 0, Math.PI); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-8, 4); ctx.lineTo(-11, -1); ctx.lineTo(-5, 0); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.arc(4, -13, 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.strokeStyle = '#111111'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(4, -15); ctx.quadraticCurveTo(7, -17, 6, -20); ctx.stroke(); ctx.strokeStyle = escuro; ctx.beginPath(); ctx.moveTo(4.6, -8); ctx.lineTo(4.6, 2); ctx.stroke(); ctx.restore();
        break;
      case 'Bloqueio':          // Block: barreira de estrada às riscas
        ctx.fillRect(-12, -6, 24, 8);
        ctx.save(); ctx.fillStyle = escuro;
        for (let k = -12; k < 14; k += 6) { ctx.beginPath(); ctx.moveTo(k, 2); ctx.lineTo(k + 3, 2); ctx.lineTo(k + 7, -6); ctx.lineTo(k + 4, -6); ctx.closePath(); ctx.fill(); }
        ctx.restore();
        ctx.fillRect(-9, 2, 3, 10); ctx.fillRect(6, 2, 3, 10); ctx.fillRect(-12, 11, 9, 2.4); ctx.fillRect(3, 11, 9, 2.4);
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; for (const [px, py] of [[-7.5, 4], [7.5, 4], [-7.5, 8], [7.5, 8]]) { ctx.beginPath(); ctx.arc(px, py, 0.6, 0, Math.PI * 2); ctx.fill(); } ctx.fillStyle = '#111111'; ctx.beginPath(); ctx.arc(0, -8.5, 2, Math.PI, 0); ctx.fill(); ctx.restore();
        break;
      case 'Antecipação': {     // Anticipate: guaxinim (ladrão esperto) a roubar a bola — só preto e a cor do diamante
        ctx.save(); ctx.shadowBlur = 0;
        const PRETO = '#121110', CLARO = escuro;   // CLARO = dourado (PlayStyle+) ou prateado
        const g = (c) => { ctx.fillStyle = c; };
        // orelhas: pretas com o meio claro
        for (const sx of [-1, 1]) {
          g(PRETO); ctx.beginPath(); ctx.ellipse(sx * 8.5, -10.5, 4.3, 4.7, sx * 0.35, 0, Math.PI * 2); ctx.fill();
          g(CLARO); ctx.beginPath(); ctx.ellipse(sx * 8.4, -10.2, 2.3, 2.7, sx * 0.35, 0, Math.PI * 2); ctx.fill();
        }
        // cabeça com tufos de pelo nas bochechas
        g(PRETO);
        ctx.beginPath();
        ctx.moveTo(0, -11);
        ctx.bezierCurveTo(8, -11, 12, -7, 13, -2);
        ctx.lineTo(15.5, 1); ctx.lineTo(12.8, 2.2); ctx.lineTo(14.5, 4.8); ctx.lineTo(10.5, 5.2);
        ctx.bezierCurveTo(7, 9.5, 3, 11.5, 0, 12);
        ctx.bezierCurveTo(-3, 11.5, -7, 9.5, -10.5, 5.2);
        ctx.lineTo(-14.5, 4.8); ctx.lineTo(-12.8, 2.2); ctx.lineTo(-15.5, 1); ctx.lineTo(-13, -2);
        ctx.bezierCurveTo(-12, -7, -8, -11, 0, -11);
        ctx.fill();
        // cara clara (testa, à volta da máscara e focinho)
        g(CLARO);
        ctx.beginPath();
        ctx.moveTo(0, -8.8);
        ctx.bezierCurveTo(6, -9, 10.5, -6, 11, -1.5);
        ctx.bezierCurveTo(11, 3, 8, 5, 5.5, 6.5);
        ctx.bezierCurveTo(4.5, 9.5, 2, 10.5, 0, 10.6);
        ctx.bezierCurveTo(-2, 10.5, -4.5, 9.5, -5.5, 6.5);
        ctx.bezierCurveTo(-8, 5, -11, 3, -11, -1.5);
        ctx.bezierCurveTo(-10.5, -6, -6, -9, 0, -8.8);
        ctx.fill();
        // risca preta no meio da testa
        g(PRETO); ctx.beginPath(); ctx.moveTo(-1.6, -9); ctx.lineTo(1.6, -9); ctx.lineTo(0.9, -1.5); ctx.lineTo(-0.9, -1.5); ctx.fill();
        // máscara preta de "ladrão"
        ctx.beginPath();
        ctx.moveTo(0, -1.5);
        ctx.bezierCurveTo(3, -5, 8, -5.5, 11.5, -2.5);
        ctx.bezierCurveTo(12, 1, 9, 3.5, 6, 2.5);
        ctx.bezierCurveTo(3.5, 1.8, 1.5, 1, 0, 1.5);
        ctx.bezierCurveTo(-1.5, 1, -3.5, 1.8, -6, 2.5);
        ctx.bezierCurveTo(-9, 3.5, -12, 1, -11.5, -2.5);
        ctx.bezierCurveTo(-8, -5.5, -3, -5, 0, -1.5);
        ctx.fill();
        // olhos: anel claro com a pupila preta e um brilho
        for (const sx of [-1, 1]) {
          g(CLARO); ctx.beginPath(); ctx.arc(sx * 5.6, -1.3, 1.7, 0, Math.PI * 2); ctx.fill();
          g(PRETO); ctx.beginPath(); ctx.arc(sx * 5.6, -1.2, 1.15, 0, Math.PI * 2); ctx.fill();
          g(CLARO); ctx.beginPath(); ctx.arc(sx * 5.6 + 0.45, -1.7, 0.4, 0, Math.PI * 2); ctx.fill();
        }
        // nariz, boca e bigodes pretos
        g(PRETO); ctx.beginPath(); ctx.ellipse(0, 4.6, 2.1, 1.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = PRETO; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(0, 5.8); ctx.lineTo(0, 7.6); ctx.moveTo(-2.2, 8.4); ctx.quadraticCurveTo(0, 7.2, 2.2, 8.4); ctx.stroke();
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        for (const sx of [-1, 1]) for (const dy of [-0.6, 0.8]) { ctx.moveTo(sx * 3.5, 6 + dy); ctx.lineTo(sx * 9, 5.2 + dy * 2); }
        ctx.stroke();
        ctx.restore();
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.strokeStyle = '#121110'; ctx.beginPath(); for (const sx of [-1, 1]) { ctx.moveTo(sx * 9, 3); ctx.lineTo(sx * 12, 4); ctx.moveTo(sx * 8.5, 4.5); ctx.lineTo(sx * 11, 6.5); } ctx.stroke(); ctx.restore();
        break;
      }
      case 'Carrinho':          // Slide Tackle: jogador a deslizar
        jogador(0, 6, 1, -1.2, 0.6, -1.0, 0.4, -0.15);
        L(1.8); ctx.beginPath(); ctx.moveTo(-14, 11); ctx.lineTo(14, 11); ctx.stroke(); velocidade(-8, 7, 2, 5);
        break;
      case 'Marcação':          // Jockey: defesa agachado com setas para os lados
        jogador(0, 6, 1, 0, 2.0, -2.0, 0.9, -0.9);
        ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-9, -4); ctx.lineTo(-9, 4); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(9, -4); ctx.lineTo(9, 4); ctx.closePath(); ctx.fill();
        break;
      case 'Fortaleza Aérea':   // Aerial Fortress: olho com asas (domina o ar)
        for (const sx of [-1, 1]) {
          ctx.beginPath(); ctx.moveTo(sx * 5, -1);
          ctx.quadraticCurveTo(sx * 10, -12, sx * 15, -9); ctx.quadraticCurveTo(sx * 12, -5, sx * 14, -3);
          ctx.quadraticCurveTo(sx * 10, -1, sx * 13, 3); ctx.quadraticCurveTo(sx * 8, 5, sx * 5, 3); ctx.closePath(); ctx.fill();
        }
        ctx.beginPath(); ctx.moveTo(-7, 1); ctx.quadraticCurveTo(0, -7, 7, 1); ctx.quadraticCurveTo(0, 9, -7, 1); ctx.fill();
        ctx.save(); ctx.fillStyle = escuro; ctx.beginPath(); ctx.arc(0, 1, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.beginPath(); for (const sx of [-1, 1]) { ctx.moveTo(sx * 7, -1); ctx.lineTo(sx * 12, -6.5); ctx.moveTo(sx * 7, 1); ctx.lineTo(sx * 12, -1.5); ctx.moveTo(sx * 7, 2.5); ctx.lineTo(sx * 11, 2); } ctx.stroke(); ctx.restore();
        break;
      case 'Muralha':           // Bruiser: braço musculado com o punho fechado (dedos marcados)
        ctx.moveTo(-14, 13); ctx.lineTo(-14, 5);
        ctx.quadraticCurveTo(-11, -6, -1, -2);              // músculo (bíceps)
        ctx.lineTo(1, -6);                                   // antebraço a subir
        ctx.lineTo(1, -10); ctx.quadraticCurveTo(1, -15, 5.5, -15); ctx.quadraticCurveTo(11, -15, 11, -10);   // punho
        ctx.lineTo(10.5, -5); ctx.quadraticCurveTo(10, -3, 8, -3);
        ctx.lineTo(7, 4); ctx.quadraticCurveTo(4, 13, -5, 13); ctx.closePath(); ctx.fill();
        ctx.save(); ctx.strokeStyle = escuro; ctx.lineCap = 'round';
        ctx.lineWidth = 1.1; ctx.beginPath();
        for (const y of [-12.2, -9.6, -7]) { ctx.moveTo(5, y); ctx.lineTo(10.2, y); }      // dedos
        ctx.moveTo(4.5, -12.5); ctx.quadraticCurveTo(2.5, -9.5, 4.5, -6.2);              // polegar
        ctx.stroke();
        ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(-9.5, 3); ctx.quadraticCurveTo(-5, -2, 0, 2); ctx.stroke();   // risca do músculo
        ctx.beginPath(); ctx.moveTo(-3, 6); ctx.quadraticCurveTo(0, 7, 2, 4); ctx.stroke();                           // cotovelo
        ctx.restore();
        break;
      case 'Técnico':           // Technical: caminho em ziguezague com estrelinhas (drible)
        L(3); ctx.beginPath(); ctx.moveTo(-12, 8); ctx.lineTo(-3, 0); ctx.lineTo(3, 6); ctx.lineTo(12, -6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(14, -9); ctx.lineTo(7, -7); ctx.lineTo(12, -2); ctx.closePath(); ctx.fill();
        for (const [sx, sy, sr] of [[-8, -7, 3], [6, 11, 2.6]]) {
          ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? sr * 0.35 : sr; ctx.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); } ctx.closePath(); ctx.fill();
        }
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-11, 7); ctx.lineTo(-3, -0.2); ctx.moveTo(3, 5.2); ctx.lineTo(11, -5.5); ctx.stroke(); ctx.restore();
        break;
      case 'Rápido':            // Rapid: jogador a correr com a bola à frente
        corredor(-3, 2, 1.05, 0.15); bola(10, 5, 4.2); velocidade(4.5, 5, 2, 3); ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.strokeStyle = '#111111'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-13, -2); ctx.lineTo(-9, -2); ctx.moveTo(-14, 1); ctx.lineTo(-10, 1); ctx.stroke(); ctx.restore();
        break;
      case 'Arranque Rápido':   // Quick Step: foguetão simples (sem riscas dentro)
        ctx.moveTo(0, -15); ctx.bezierCurveTo(5.5, -10, 5.5, -1, 4.5, 6); ctx.lineTo(-4.5, 6); ctx.bezierCurveTo(-5.5, -1, -5.5, -10, 0, -15); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-4.5, -1); ctx.lineTo(-9, 5); ctx.lineTo(-9, 9); ctx.lineTo(-4.5, 6); ctx.fill();
        ctx.beginPath(); ctx.moveTo(4.5, -1); ctx.lineTo(9, 5); ctx.lineTo(9, 9); ctx.lineTo(4.5, 6); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-3.5, 8); ctx.lineTo(0, 11); ctx.lineTo(3.5, 8); ctx.lineTo(3.5, 10.5); ctx.lineTo(0, 14); ctx.lineTo(-3.5, 10.5); ctx.closePath(); ctx.fill();
        break;
      case 'Primeiro Toque':    // First Touch: íman (a bola cola ao pé)
        L(5.5); ctx.lineCap = 'butt'; ctx.beginPath(); ctx.arc(0, -2, 8, Math.PI, 0, true); ctx.stroke();
        ctx.save(); ctx.fillStyle = escuro; ctx.fillRect(-10.8, -3, 5.6, 3); ctx.fillRect(5.2, -3, 5.6, 3); ctx.restore();
        ctx.lineCap = 'round'; bola(0, -10, 3.4);
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.strokeStyle = '#111111'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0, -10, 6.5, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -10, 9, Math.PI * 0.2, Math.PI * 0.8); ctx.stroke(); ctx.strokeStyle = escuro; ctx.beginPath(); ctx.arc(0, -2, 8, Math.PI * 1.15, Math.PI * 1.4); ctx.stroke(); ctx.restore();
        break;
      case 'Habilidoso':        // Trickster: chapéu de bobo (ponta do meio para cima, as dos lados enroladas para fora)
        // ponta do meio
        ctx.moveTo(-3.5, 4); ctx.quadraticCurveTo(-4, -6, 0, -11); ctx.quadraticCurveTo(4, -6, 3.5, 4); ctx.closePath(); ctx.fill();
        // pontas dos lados, a enrolar para fora e para baixo
        for (const sx of [-1, 1]) {
          ctx.beginPath(); ctx.moveTo(sx * 2, 5);
          ctx.bezierCurveTo(sx * 6, -6, sx * 13, -7, sx * 14, -1);
          ctx.quadraticCurveTo(sx * 9, -3, sx * 6, 6); ctx.closePath(); ctx.fill();
          ctx.beginPath(); ctx.arc(sx * 14.2, 1.2, 2.3, 0, Math.PI * 2); ctx.fill();
        }
        ctx.beginPath(); ctx.arc(0, -13, 2.3, 0, Math.PI * 2); ctx.fill();
        // faixa de baixo, curva
        ctx.beginPath(); ctx.moveTo(-9, 6); ctx.quadraticCurveTo(0, 3, 9, 6); ctx.lineTo(8.5, 10); ctx.quadraticCurveTo(0, 7, -8.5, 10); ctx.closePath(); ctx.fill();
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; for (const [bx, by] of [[-14.2, 1.2], [14.2, 1.2], [0, -13]]) { ctx.beginPath(); ctx.arc(bx - 0.6, by - 0.6, 0.7, 0, Math.PI * 2); ctx.fill(); } for (const bx of [-5, 0, 5]) { ctx.beginPath(); ctx.moveTo(bx, 6.4); ctx.lineTo(bx + 1.3, 7.6); ctx.lineTo(bx, 8.8); ctx.lineTo(bx - 1.3, 7.6); ctx.closePath(); ctx.fill(); } ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(0, 1); ctx.stroke(); ctx.restore();
        break;
      case 'Flair':             // Flair: bola com estrelinhas
        bola(-3, 4, 5.5);
        for (const [sx, sy, sr] of [[8, -7, 4.5], [-9, -9, 2.8], [11, 7, 2.4]]) {
          ctx.beginPath();
          for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? sr * 0.35 : sr; ctx.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr); }
          ctx.closePath(); ctx.fill();
        } break;
      case 'Resistente à Pressão':   // Press Proven: bola guardada numa caixa (ninguém a tira)
        L(2.8); ctx.strokeRect(-12, -9, 24, 18);
        ctx.beginPath(); ctx.moveTo(-12, -4); ctx.lineTo(12, -4); ctx.stroke();
        bola(0, 3, 4.5);
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.fillStyle = '#111111'; ctx.fillRect(-2.2, -11.5, 4.4, 4); ctx.fillStyle = escuro; ctx.beginPath(); ctx.arc(0, -10, 0.8, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(-0.35, -10, 0.7, 1.6); ctx.restore();
        break;
      case 'Intimidador':       // Enforcer: escudo com a bola
        ctx.moveTo(0, -13); ctx.lineTo(11, -9); ctx.lineTo(10, 3); ctx.quadraticCurveTo(7, 10, 0, 13);
        ctx.quadraticCurveTo(-7, 10, -10, 3); ctx.lineTo(-11, -9); ctx.closePath(); ctx.fill();
        ctx.save(); ctx.fillStyle = escuro; ctx.beginPath(); ctx.arc(0, -1, 5.6, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        bola(0, -1, 4.6);
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -10.5); ctx.lineTo(8.6, -7.4); ctx.lineTo(7.8, 2.4); ctx.quadraticCurveTo(5.5, 8, 0, 10.4); ctx.quadraticCurveTo(-5.5, 8, -7.8, 2.4); ctx.lineTo(-8.6, -7.4); ctx.closePath(); ctx.stroke(); ctx.restore();
        break;
      case 'Incansável':        // Relentless: bateria com um raio
        L(2.8); ctx.strokeRect(-12, -7, 22, 14); ctx.fillRect(10.5, -3, 3, 6);
        ctx.beginPath(); ctx.moveTo(1, -6); ctx.lineTo(-5, 1); ctx.lineTo(-1, 1); ctx.lineTo(-3, 6); ctx.lineTo(4, -1); ctx.lineTo(0, -1); ctx.closePath(); ctx.fill();
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.beginPath(); for (const x of [-8, -4, 4]) { ctx.moveTo(x, -5); ctx.lineTo(x, -3.5); ctx.moveTo(x, 3.5); ctx.lineTo(x, 5); } ctx.stroke(); ctx.beginPath(); ctx.moveTo(11.2, -1.4); ctx.lineTo(11.2, 1.4); ctx.moveTo(10, 0); ctx.lineTo(12.4, 0); ctx.stroke(); ctx.restore();
        break;
      case 'Lançamento Longo':  // Long Throw: jogador com a bola por cima da cabeça
        jogador(0, 9, 1, 0, 2.8, -2.8, 0.3, -0.3); bola(0, -12, 3.4);
        break;
      case 'Reflexos':          // Quick Reflexes: luva rápida à frente da bola
        luva(-4, 2, 1.1); bola(8, -6, 5); velocidade(14, -6, 2, -3); break;
      case 'Alcance':           // Far Reach: braço esticado com a luva até à bola
        L(4); ctx.beginPath(); ctx.moveTo(-12, 11); ctx.lineTo(3, -4); ctx.stroke();
        luva(5, -6, 0.75, 0.8); bola(11, -11, 3);
        break;
      case 'Corta Cruzamentos': // Cross Claimer: duas mãos no ar a agarrar a bola
        bola(0, -6, 5.5); luva(-7, 7, 0.75, -0.35); luva(7, 7, 0.75, 0.35);
        break;
      case 'Sai aos Pés':       // 1v1 Close Down / Rush Out: guarda-redes a sair do triângulo
        ctx.moveTo(-3, -14); ctx.lineTo(-3, 13); ctx.lineTo(-14, 13); ctx.closePath(); ctx.fill();
        ctx.save(); ctx.strokeStyle = escuro; ctx.lineWidth = 0.9; ctx.beginPath();
        for (let k = -10; k < 12; k += 3.5) { ctx.moveTo(-4, k); ctx.lineTo(-4 - (k + 14) * 0.4, k); } ctx.stroke(); ctx.restore();
        corredor(6, 2, 0.95, 0.1); break;
      case 'Lançamento Longo GR':   // Far Throw: guarda-redes a lançar a bola com o braço
        jogador(-3, 9, 1, -0.2, 2.6, -0.6, 0.35, -0.35); bola(6, -11, 3.6); seta([9, -7, 14, -2]);
        break;
      case 'Jogo de Pés':       // Footwork: bota a chutar a bola
        bota(-3, 3, 1.2, -0.35); bola(9, 6, 4.4);
        break;
      case 'Defletor':          // Deflector (FC: escudo com uma seta a desviar)
        L(3.4); ctx.beginPath(); ctx.moveTo(-11, -11); ctx.lineTo(4, -13); ctx.lineTo(6, -6);
        ctx.moveTo(-11, -11); ctx.lineTo(-11, 1); ctx.quadraticCurveTo(-9, 9, -2, 13); ctx.quadraticCurveTo(3, 10, 5, 6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-6, -7); ctx.lineTo(-6, 0); ctx.quadraticCurveTo(-5, 6, -2, 8); ctx.lineTo(-2, -7); ctx.closePath(); ctx.fill();
        L(3.2); ctx.beginPath(); ctx.moveTo(-1, -5); ctx.lineTo(9, 3); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(14, 7); ctx.lineTo(5, 6); ctx.lineTo(11, -1); ctx.closePath(); ctx.fill();
        ctx.save(); ctx.strokeStyle = escuro; ctx.fillStyle = escuro; ctx.lineWidth = 0.9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-8.5, -8.5); ctx.lineTo(2, -10); ctx.moveTo(-8.5, -8.5); ctx.lineTo(-8.5, 0); ctx.quadraticCurveTo(-7, 6.5, -2, 9.8); ctx.stroke(); ctx.restore();
        break;
      default:
        bola(0, 0, 7);
    }
    ctx.restore();
  }

  // ---------- Placar (em cima à esquerda, estilo TV) ----------
  function placar() {
    const x = 16 * s, y = 14 * s, h = 34 * s;
    const eq = EQUIPAS;
    caixa(x, y, 250 * s, h, 'rgba(8,12,28,0.92)');
    ctx.fillStyle = eq[0].camisola; ctx.fillRect(x + 6 * s, y + 7 * s, 5 * s, h - 14 * s);
    texto(eq[0].curto, x + 18 * s, y + 23 * s, 17, '#fff');
    caixa(x + 82 * s, y + 4 * s, 86 * s, h - 8 * s, '#f5f5f5', 4);
    texto(`${score[0]} - ${score[1]}`, x + 125 * s, y + 23 * s, 18, '#0b1020', 'center');
    texto(eq[1].curto, x + 182 * s, y + 23 * s, 17, '#fff');
    ctx.fillStyle = eq[1].camisola; ctx.fillRect(x + 238 * s, y + 7 * s, 5 * s, h - 14 * s);
    caixa(x, y + h + 3 * s, 250 * s, 20 * s, 'rgba(8,12,28,0.75)');
    if (desempate) { bolinhasPenaltis(x, y + h + 13 * s); return; }
    const seg = Math.ceil(tempoRestante);
    const relogioTxt = `${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, '0')}`;
    // Nos últimos 10 segundos o relógio fica vermelho
    texto(relogioTxt, x + 10 * s, y + h + 18 * s, 14, seg <= 10 ? '#ff4d4d' : '#ffffff', 'left', '800');
    texto(`ou primeiro a ${GOLS_PARA_GANHAR} golos`, x + 150 * s, y + h + 17 * s, 12, '#c8d0e0', 'center', '600');
  }

  // Desempate: uma bolinha por penálti (verde = golo, vermelho = falhou, vazio = ainda não bateu)
  function bolinhasPenaltis(x, cy) {
    const d = desempate;
    const total = Math.max(PENALTIS_CADA, d.batidos[0], d.batidos[1]);
    const ini = Math.max(0, total - PENALTIS_CADA);   // na morte súbita mostra os últimos 5
    for (let t = 0; t < 2; t++) {
      for (let i = 0; i < PENALTIS_CADA; i++) {
        const r = d.hist[t][ini + i];
        const cx = t === 0 ? x + (12 + i * 12) * s : x + (238 - i * 12) * s;
        ctx.beginPath(); ctx.arc(cx, cy, 4.2 * s, 0, Math.PI * 2);
        if (r === undefined) { ctx.strokeStyle = '#8a93a8'; ctx.lineWidth = 1.5 * s; ctx.stroke(); }
        else { ctx.fillStyle = r ? '#2ecc71' : '#ef233c'; ctx.fill(); }
      }
    }
    texto(`PENÁLTIS ${d.golos[0]}-${d.golos[1]}`, x + 125 * s, cy + 4.5 * s, 12, '#ffd60a', 'center', '800');
  }

  // ---------- Carta dourada ao estilo do FC ----------
  function cartaFC(x, y, w, h, p, mostrarNome = true) {
    const especial = CARTAS_ESPECIAIS[p.nome];
    const fundo = ctx.createLinearGradient(x, y, x + w, y + h);
    if (especial) especial.cores.forEach((cor, i) => fundo.addColorStop(i / (especial.cores.length - 1), cor));
    else {
      fundo.addColorStop(0, '#fff0b3');
      fundo.addColorStop(0.45, '#e2b04a');
      fundo.addColorStop(1, '#9c6b12');
    }
    const c = Math.min(w, h) * 0.18;
    const forma = () => {
      ctx.beginPath();
      ctx.moveTo(x + c, y); ctx.lineTo(x + w - c, y); ctx.lineTo(x + w, y + c);
      ctx.lineTo(x + w, y + h - c * 0.6); ctx.lineTo(x + w / 2, y + h); ctx.lineTo(x, y + h - c * 0.6);
      ctx.lineTo(x, y + c); ctx.closePath();
    };
    ctx.save();
    ctx.shadowColor = especial ? especial.cores[1] : 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = (especial ? 14 : 8) * s;
    ctx.fillStyle = fundo;
    forma();
    ctx.fill();
    ctx.restore();
    if (especial) {
      ctx.save();
      forma();
      ctx.clip();
      // Confettis (sempre nos mesmos sítios, para não tremerem)
      let semente = 7;
      const rnd = () => { semente = (semente * 9301 + 49297) % 233280; return semente / 233280; };
      for (let i = 0; i < (especial.confetti ? 26 : 0); i++) {
        ctx.fillStyle = especial.confetti[i % especial.confetti.length];
        ctx.globalAlpha = 0.85;
        ctx.save();
        ctx.translate(x + rnd() * w, y + rnd() * h);
        ctx.rotate(rnd() * Math.PI);
        ctx.fillRect(-w * 0.025, -w * 0.01, w * 0.05, w * 0.02);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      // Brilho a passar pela carta, de vez em quando
      const fase = (performance.now() / 1800) % 1.6 - 0.3;
      const bx = x + fase * w * 1.6;
      const brilho = ctx.createLinearGradient(bx - w * 0.3, y, bx + w * 0.3, y + h);
      brilho.addColorStop(0, 'rgba(255,255,255,0)');
      brilho.addColorStop(0.5, 'rgba(255,255,255,0.55)');
      brilho.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = brilho;
      ctx.fillRect(x, y, w, h);
      ctx.restore();
      forma();
    }
    ctx.strokeStyle = especial ? especial.borda : 'rgba(255,248,210,0.9)';
    ctx.lineWidth = (especial ? 2 : 1.2) * s;
    ctx.stroke();
    const k = w / 50;
    ctx.fillStyle = especial ? especial.texto : '#3a2a05';
    ctx.textAlign = 'left';
    ctx.font = `900 ${17 * k}px "Segoe UI", system-ui, sans-serif`;
    ctx.fillText(String(p.ovr || 75), x + 6 * k, y + 19 * k);
    ctx.font = `800 ${9 * k}px "Segoe UI", system-ui, sans-serif`;
    ctx.fillText(p.posicao || '', x + 7 * k, y + 30 * k);
    // Cor da equipa no canto
    ctx.fillStyle = EQUIPAS[p.team].camisola;
    ctx.fillRect(x + w - 15 * k, y + 8 * k, 9 * k, 6 * k);
    if (especial && mostrarNome) {
      ctx.fillStyle = especial.tipo === 'ICON' ? '#9c7a1c' : '#ffe600';
      ctx.textAlign = 'center';
      ctx.font = `900 ${6 * k}px "Segoe UI", system-ui, sans-serif`;
      ctx.fillText(especial.tipo, x + w / 2, y + h - 3.5 * k);
    }
    if (mostrarNome) {
      ctx.fillStyle = especial ? especial.texto : '#3a2a05';
      ctx.textAlign = 'center';
      ctx.font = `800 ${7.5 * k}px "Segoe UI", system-ui, sans-serif`;
      ctx.fillText((especial ? p.nome : p.chamado.split(' ').slice(-1)[0]).toUpperCase(), x + w / 2, y + h - 12 * k, w - 6 * k);
    }
  }

  // ---------- Painel do jogador selecionado (em baixo) ----------
  function painelJogador(t) {
    const p = human[t];
    if (!p) return;
    const w = 420 * s, h = 70 * s;
    const x = t === 0 ? 16 * s : canvas.width - w - 16 * s;
    const y = canvas.height - h - 16 * s;
    caixa(x, y, w, h, 'rgba(8,12,28,0.9)', 8);
    ctx.fillStyle = COR_J[t];
    ctx.fillRect(x, y, 6 * s, h);
    texto(etiqueta(t), x + 14 * s, y + 18 * s, 12, COR_J[t], 'left', '900');
    // Carta dourada com a classificação
    cartaFC(x + 14 * s, y + 22 * s, 34 * s, 44 * s, p, false);
    // Nome em destaque (encolhe se for comprido)
    const zonaNome = w - 60 * s - 140 * s;
    ctx.save();
    ctx.shadowColor = COR_J[t];
    ctx.shadowBlur = 10 * s;
    ctx.font = `900 ${19 * s}px "Segoe UI", system-ui, sans-serif`;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(p.nome.toUpperCase(), x + 60 * s, y + 32 * s, zonaNome);
    ctx.restore();
    const stats = p.gk ? `REF ${atr(p, 'ref')}` : `RIT ${atr(p, 'rit')} · REM ${atr(p, 'rem')} · PAS ${atr(p, 'pas')}`;
    ctx.font = `700 ${11 * s}px "Segoe UI", system-ui, sans-serif`;
    ctx.fillStyle = '#9aa6bf';
    ctx.fillText(`#${p.num} · ${stats}`, x + 60 * s, y + 54 * s, zonaNome);
    // PlayStyles à direita: o primeiro PlayStyle+ grande, os outros pequenos (dourados ou prateados)
    const lista = p.pss || [{ nome: p.ps, plus: true }];
    const ix = x + w - 112 * s;
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(ix - 24 * s, y + 6 * s, 1 * s, h - 12 * s);
    iconePS(lista[0].nome, ix, y + 26 * s, 15 * s, lista[0].plus);
    texto(nomeFC(lista[0].nome), ix, y + 56 * s, 9, '#f4c542', 'center', '800', 70 * s);
    texto(lista[0].plus ? 'PLAYSTYLE+' : 'PLAYSTYLE', ix, y + 66 * s, 7, '#c9a227', 'center', '800');
    // Os outros PlayStyles: até 4 em duas colunas; com mais (no FC 26 há jogadores com 7), três colunas mais pequenas
    const outros = lista.slice(1, 7);
    const col = outros.length > 4 ? 3 : 2, raio = (outros.length > 4 ? 8 : 10) * s, passo = (outros.length > 4 ? 19 : 26) * s;
    outros.forEach((e, i) => {
      const cx = x + w - (outros.length > 4 ? 70 : 66) * s + (i % col) * passo, cy = y + 20 * s + Math.floor(i / col) * 28 * s;
      iconePS(e.nome, cx, cy, raio, e.plus);
    });
  }

  // Emblema dourado por cima do jogador quando o PlayStyle entra em ação (como no FC)
  function popupsPS() {
    for (const pp of popups) {
      if (!players.includes(pp.p)) continue;
      const c = Render.noEcra(pp.p.x, pp.p.y, 40, canvas.width, canvas.height);
      if (!c.visivel) continue;
      const vida = (pp.finta ? 1.2 : 1.6) - pp.t;
      const escala = Math.min(1, vida / 0.15) * (1 + Math.max(0, 0.15 - vida) * 2);
      const alfa = Math.min(1, pp.t / 0.4);
      ctx.save();
      ctx.globalAlpha = alfa;
      if (pp.finta) {
        // Nome da finta (ex.: LAMBRETA!)
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.8)';
        ctx.shadowBlur = 8 * s;
        texto(pp.finta, c.x, c.y - 18 * s - vida * 18 * s, 18 * escala, '#ffffff', 'center', '900');
        ctx.restore();
      } else {
        const yy = c.y - 10 * s - vida * 14 * s;
        iconePS(pp.ps, c.x, yy, 17 * s * escala, pp.plus !== false);
        const nome = nomeFC(pp.ps).toUpperCase() + (pp.plus !== false ? '+' : '');
        ctx.font = `900 ${10 * s}px "Segoe UI", system-ui, sans-serif`;
        const lw = ctx.measureText(nome).width + 16 * s;
        caixa(c.x - lw / 2, yy + 22 * s, lw, 18 * s, 'rgba(20,14,0,0.85)', 9);
        texto(nome, c.x, yy + 35 * s, 10, pp.plus !== false ? '#f4c542' : '#dfe6f0', 'center', '900');
      }
      ctx.restore();
    }
  }

  function minimapa() {
    const mw = 190 * s, mh = mw * H / W;
    const x0 = canvas.width / 2 - mw / 2, y0 = canvas.height - mh - 16 * s;
    caixa(x0 - 3 * s, y0 - 3 * s, mw + 6 * s, mh + 6 * s, 'rgba(8,12,28,0.75)', 4);
    ctx.fillStyle = 'rgba(40,120,50,0.85)';
    ctx.fillRect(x0, y0, mw, mh);
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x0, y0, mw, mh);
    ctx.beginPath(); ctx.moveTo(x0 + mw / 2, y0); ctx.lineTo(x0 + mw / 2, y0 + mh); ctx.stroke();
    for (const p of players) {
      const ht = human.indexOf(p);
      ctx.fillStyle = ht >= 0 ? COR_J[ht] : EQUIPAS[p.team].camisola;
      ctx.beginPath();
      ctx.arc(x0 + clamp(p.x, 0, W) / W * mw, y0 + clamp(p.y, 0, H) / H * mh, (ht >= 0 ? 4 : 3) * s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(x0 + clamp(ball.x, 0, W) / W * mw, y0 + clamp(ball.y, 0, H) / H * mh, 2.5 * s, 0, Math.PI * 2);
    ctx.fill();
  }

  // Etiqueta J1/J2 por cima da cabeça, barra de força, e setas se estiver fora do ecrã
  function etiquetas() {
    // Na câmara atrás do jogador (livres e penáltis) as etiquetas atrapalham
    if (state === 'parada' && setPiece && (setPiece.tipo === 'livre' || setPiece.tipo === 'penalti')) return;
    for (let t = 0; t < 2; t++) {
      const p = human[t];
      if (!p || state === 'golo' || state === 'fim') continue;
      const c = Render.noEcra(p.x, p.y, 46, canvas.width, canvas.height);   // por cima da seta e da barra do cartão
      if (c.visivel) {
        texto(etiqueta(t), c.x, c.y, 14, COR_J[t], 'center', '900');
        if (aPassar[t] && cargaPasse[t] > 0.12) {
          // Barra azul: passe alto (quanto mais cheia, mais longe)
          const pe = Render.noEcra(p.x, p.y, 0, canvas.width, canvas.height);
          const bw = 46 * s, bh = 8 * s;
          caixa(pe.x - bw / 2, pe.y + 12 * s, bw, bh, 'rgba(0,0,0,0.7)', 3);
          ctx.fillStyle = '#4cc9f0';
          ctx.fillRect(pe.x - bw / 2 + 2 * s, pe.y + 14 * s, (bw - 4 * s) * Math.min(1, (cargaPasse[t] - 0.12) / 0.9), bh - 4 * s);
        }
        if (charging[t]) {
          const pe = Render.noEcra(p.x, p.y, 0, canvas.width, canvas.height);
          const bw = 46 * s, bh = 8 * s;
          caixa(pe.x - bw / 2, pe.y + 12 * s, bw, bh, 'rgba(0,0,0,0.7)', 3);
          ctx.fillStyle = charge[t] > 0.7 ? '#ef233c' : '#ffd60a';
          ctx.fillRect(pe.x - bw / 2 + 2 * s, pe.y + 14 * s, (bw - 4 * s) * charge[t], bh - 4 * s);
        }
      } else {
        // Seta na borda a apontar para onde ele está
        const m = 34 * s;
        const x = clamp(c.x, m, canvas.width - m), y = clamp(c.y, m + 70 * s, canvas.height - m - 90 * s);
        const a = Math.atan2(c.y - y, c.x - x);
        ctx.save();
        ctx.translate(x, y); ctx.rotate(a);
        ctx.fillStyle = COR_J[t];
        ctx.beginPath(); ctx.moveTo(m * 0.6, 0); ctx.lineTo(-m * 0.4, -m * 0.45); ctx.lineTo(-m * 0.4, m * 0.45); ctx.fill();
        ctx.restore();
      }
    }
  }

  function aviso_() {
    if (!aviso) return;
    const aw = 560 * s, ah = 66 * s, ay = 90 * s, ax = canvas.width / 2 - aw / 2;
    caixa(ax, ay, aw, ah, 'rgba(8,12,28,0.92)', 8);
    texto(aviso.texto, canvas.width / 2, ay + 28 * s, 23, '#fff', 'center', '900');
    texto(aviso.sub, canvas.width / 2, ay + 52 * s, 15, '#c8d0e0', 'center', '600');
    if (aviso.cartao) {
      ctx.save();
      ctx.translate(ax + 38 * s, ay + ah / 2);
      ctx.rotate(-0.2);
      ctx.fillStyle = aviso.cartao === 'vermelho' ? '#ef233c' : '#ffd60a';
      ctx.fillRect(-12 * s, -18 * s, 24 * s, 36 * s);
      ctx.restore();
    }
  }

  function dicaBolaParada() {
    if (state !== 'parada' || !setPiece || !setPiece.taker || setPiece.taker.gk || eCPU(setPiece.team)) return;
    const t = setPiece.team;
    const saida = setPiece.tipo === 'saida';
    const k = saida
      ? (t === 0 ? 'Pontapé de saída: W A S D apontar · F passar' : 'Pontapé de saída: Setas apontar · K passar')
      : (t === 0 ? 'W A S D apontar · F passar (segura = alto) · G rematar' : 'Setas apontar · K passar (segura = alto) · L rematar');
    // Dica em cima (por baixo do aviso do árbitro), para não tapar a jogada
    caixa(canvas.width / 2 - 200 * s, 164 * s, 400 * s, 30 * s, 'rgba(8,12,28,0.8)', 6);
    texto(`J${t + 1}: ${k}`, canvas.width / 2, 184 * s, 14, COR_J[t], 'center', '700');
    if (livreDiretoPossivel()) {
      const botao = t === 0 ? 'H' : 'Ç';
      caixa(canvas.width / 2 - 200 * s, 198 * s, 400 * s, 28 * s, 'rgba(8,12,28,0.8)', 6);
      texto(`${botao} (ou analógico direito) muda o efeito: ${NOMES_EFEITO[setPiece.efeito || 0].toUpperCase()}`,
        canvas.width / 2, 217 * s, 13, '#ffd60a', 'center', '800');
    }
  }

  function textoGrande(linhas) {
    let y = canvas.height * 0.42;
    for (const [t, tam, cor] of linhas) {
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 16 * s;
      texto(t, canvas.width / 2, y, tam, cor, 'center', '900');
      ctx.restore();
      y += tam * 1.25 * s;
    }
  }

  // ---------- Ecrã inicial ----------
  function tecla(x, y, t, cor) {
    ctx.font = `800 ${15 * s}px "Segoe UI", system-ui, sans-serif`;
    const w = Math.max(34 * s, ctx.measureText(t).width + 18 * s);
    caixa(x, y, w, 32 * s, '#f1f3f8', 6);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(x, y + 28 * s, w, 4 * s);
    texto(t, x + w / 2, y + 22 * s, 15, cor || '#111', 'center', '800');
    return w;
  }

  function cartaoControlos(x, y, t) {
    const w = 360 * s, h = 228 * s;
    caixa(x, y, w, h, 'rgba(8,12,28,0.85)', 12);
    ctx.fillStyle = COR_J[t]; ctx.fillRect(x, y, w, 6 * s);
    // Equipa escolhida (W/S para o J1, ↑/↓ para o J2)
    const eq = EQUIPAS[t];
    ctx.fillStyle = eq.camisola;
    ctx.fillRect(x + 20 * s, y + 20 * s, 14 * s, 20 * s);
    ctx.fillStyle = eq.calcoes;
    ctx.fillRect(x + 20 * s, y + 34 * s, 14 * s, 6 * s);
    ctx.font = `900 ${18 * s}px "Segoe UI", system-ui, sans-serif`;
    ctx.textAlign = 'left';
    ctx.fillStyle = COR_J[t];
    ctx.fillText(`${etiqueta(t)} · ${eq.nome}`, x + 42 * s, y + 36 * s, w - 150 * s);
    texto(t === 0 ? '▲ W  ▼ S' : '▲ ↑  ▼ ↓', x + w - 18 * s, y + 30 * s, 12, '#ffd60a', 'right', '900');
    texto(eq.alternativo ? `${eq.grupo} · equip. alternativo` : eq.grupo, x + w - 18 * s, y + 44 * s, 9, '#9aa6bf', 'right', '600');
    estrelas(x + 48 * s, y + 49 * s, 5.5 * s, estrelasEquipa(eq));
    if (eCPU(t)) {
      // Contra o computador: este lado não tem teclas, mostra o nível
      const nv = NIVEIS[nivel];
      texto('Joga o computador', x + 20 * s, y + 84 * s, 20, '#ffffff', 'left', '900');
      texto(`Nível: ${nv.nome}`, x + 20 * s, y + 116 * s, 16, COR_J[t], 'left', '800');
      NIVEIS.forEach((n, i) => {
        caixa(x + 20 * s + i * 34 * s, y + 130 * s, 26 * s, 10 * s, i <= nivel ? COR_J[t] : 'rgba(255,255,255,0.15)', 3);
      });
      texto('Carrega 1 outra vez para mudar o nível', x + 20 * s, y + 172 * s, 13, '#9aa6bf', 'left', '600');
      return;
    }
    const k = TECLAS[t];
    const nome = c => c.replace('Semicolon', 'Ç').replace('Key', '').replace('Arrow', '').replace('Up', '↑').replace('Down', '↓').replace('Left', '←').replace('Right', '→');
    let cx = x + 20 * s;
    for (const c of [k.up, k.left, k.down, k.right]) cx += tecla(cx, y + 56 * s, nome(c)) + 6 * s;
    texto('andar', cx + 6 * s, y + 78 * s, 14, '#c8d0e0', 'left', '600');
    tecla(x + 20 * s, y + 96 * s, nome(k.b1), '#111');
    texto('com bola: passar (segura = passe alto)', x + 66 * s, y + 110 * s, 14, '#fff', 'left', '700');
    texto('sem bola: mudar de jogador', x + 66 * s, y + 126 * s, 12, '#9aa6bf', 'left', '600');
    tecla(x + 20 * s, y + 140 * s, nome(k.b2), '#111');
    texto('com bola: rematar (segura = força)', x + 66 * s, y + 154 * s, 14, '#fff', 'left', '700');
    texto('sem bola: carrinho', x + 66 * s, y + 170 * s, 12, '#9aa6bf', 'left', '600');
    tecla(x + 20 * s, y + 184 * s, nome(k.b3), '#111');
    texto('fintas: ↑ lambreta · ← → elástico · ↓ arrastar', x + 66 * s, y + 198 * s, 12, '#fff', 'left', '700');
    texto('sozinho: roleta · 2× bicicleta (2× + ↑ cueca)', x + 66 * s, y + 214 * s, 11, '#9aa6bf', 'left', '600');
  }

  function titulo() {
    const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
    g.addColorStop(0, 'rgba(5,10,28,0.75)');
    g.addColorStop(0.5, 'rgba(5,10,28,0.35)');
    g.addColorStop(1, 'rgba(5,10,28,0.8)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.8)';
    ctx.shadowBlur = 24 * s;
    texto('FUTEBOL 26', canvas.width / 2, canvas.height * 0.2, 84, '#ffffff', 'center', '900');
    ctx.restore();
    texto(`${EQUIPAS[0].nome}  vs  ${EQUIPAS[1].nome}  ·  ${modoJogo === 'cpu' ? 'contra o computador' : '2 jogadores'}  ·  ${numJogadores} contra ${numJogadores}  ·  2 minutos ou primeiro a ${GOLS_PARA_GANHAR} golos`,
      canvas.width / 2, canvas.height * 0.2 + 42 * s, 17, '#9fe0a6', 'center', '700');
    // Escolha do estádio
    const est = Render.estadio;
    const ey = canvas.height * 0.2 + 62 * s;
    caixa(canvas.width / 2 - 230 * s, ey, 460 * s, 40 * s, 'rgba(8,12,28,0.85)', 8);
    texto('◀', canvas.width / 2 - 210 * s, ey + 27 * s, 18, '#ffd60a', 'center', '900');
    texto('▶', canvas.width / 2 + 210 * s, ey + 27 * s, 18, '#ffd60a', 'center', '900');
    texto(`${est.nome.toUpperCase()}`, canvas.width / 2, ey + 22 * s, 18, '#ffffff', 'center', '900');
    texto(`${est.cidade} · ${est.dia ? 'de dia' : 'à noite'} · setas para mudar`, canvas.width / 2, ey + 35 * s, 10, '#9aa6bf', 'center', '600');
    const y = canvas.height * 0.33;
    cartaoControlos(canvas.width / 2 - 380 * s, y, 0);
    cartaoControlos(canvas.width / 2 + 20 * s, y, 1);
    // Escalações em cartas douradas
    for (let t = 0; t < 2; t++) {
      const x0 = canvas.width / 2 + (t === 0 ? -380 : 20) * s;
      EQUIPAS[t].plantel.forEach((j, i) => {
        const p = { ...j, team: t, chamado: j.chamado || j.nome.split(' ').slice(-1)[0] };
        cartaFC(x0 + i * 72 * s, y + 236 * s, 64 * s, 86 * s, p);
        iconePS(j.ps, x0 + i * 72 * s + 50 * s, y + 236 * s + 52 * s, 9 * s, j.pss ? j.pss[0].plus : true);
      });
    }
    // Modo de jogo (teclas 1 e 2) e número de jogadores (teclas 3 e 4)
    const my = y + 330 * s;
    const opcoes = [
      ['1', `CONTRA O COMPUTADOR · ${NIVEIS[nivel].nome.toUpperCase()}`, modoJogo === 'cpu', 0, 0],
      ['2', '2 JOGADORES', modoJogo === '2j', 1, 0],
      ['3', '5 CONTRA 5', numJogadores === 5, 0, 1],
      ['4', '11 CONTRA 11', numJogadores === 11, 1, 1],
    ];
    opcoes.forEach(([tec, txt, ativo, i, fila]) => {
      const bw = 330 * s, bx = canvas.width / 2 + (i === 0 ? -bw - 10 * s : 10 * s);
      const my = y + 330 * s + fila * 44 * s;
      caixa(bx, my, bw, 40 * s, ativo ? 'rgba(255,214,10,0.95)' : 'rgba(8,12,28,0.85)', 8);
      if (!ativo) { ctx.strokeStyle = 'rgba(255,214,10,0.5)'; ctx.lineWidth = 1.5 * s; ctx.stroke(); }
      caixa(bx + 10 * s, my + 8 * s, 24 * s, 24 * s, ativo ? '#0b1020' : '#f1f3f8', 5);
      texto(tec, bx + 22 * s, my + 26 * s, 15, ativo ? '#ffd60a' : '#111', 'center', '900');
      texto(txt, bx + 44 * s, my + 26 * s, 15, ativo ? '#0b1020' : '#ffffff', 'left', '900');
    });
    if (Comando.ligados) {
      texto(`🎮 Comando (como no FC 26 na Switch): B passe · A remate/desarme · Y passe alto/carrinho · X profundidade · L mudar · R+A colocado · ZR sprint · analógico direito fintas`,
        canvas.width / 2, canvas.height - 30 * s, 12, '#c8d0e0', 'center', '700');
      texto(`No menu: L contra o computador · R 2 jogadores · ZL 5v5 · ZR 11v11 · + começar`,
        canvas.width / 2, canvas.height - 12 * s, 12, '#9aa6bf', 'center', '600');
    } else {
      texto('🎮 Tens um comando? Liga-o e carrega num botão.', canvas.width / 2, canvas.height - 14 * s, 12, '#9aa6bf', 'center', '600');
    }
    texto(Narrador.disponivel ? `Narrador: ${Narrador.ligado ? 'ligado' : 'desligado'} (tecla N) · voz ${Narrador.nomeVoz}${Narrador.masculina ? '' : ' (não há voz de homem neste computador)'}` :
      'Narrador: este computador não tem voz em português', canvas.width - 16 * s, 24 * s, 12, '#9aa6bf', 'right', '600');
    if (Math.floor(performance.now() / 500) % 2 === 0) {
      texto('Carrega ESPAÇO para começar', canvas.width / 2, my + 116 * s, 24, '#ffd60a', 'center', '900');
    }
  }

  // Mensagem quando se liga/desliga um comando
  function avisoComando() {
    const a = Comando.aviso;
    if (!a) return;
    ctx.save();
    ctx.globalAlpha = Math.min(1, a.t);
    ctx.font = `800 ${15 * s}px "Segoe UI", system-ui, sans-serif`;
    const w = ctx.measureText(a.texto).width + 40 * s;
    caixa(canvas.width / 2 - w / 2, canvas.height - 128 * s, w, 34 * s, 'rgba(8,12,28,0.92)', 8);
    texto('🎮', canvas.width / 2 - w / 2 + 18 * s, canvas.height - 105 * s, 15, '#fff', 'center', '800');
    texto(a.texto, canvas.width / 2 + 8 * s, canvas.height - 105 * s, 15, '#ffd60a', 'center', '800');
    ctx.restore();
  }

  // Estrelas da equipa (1 a 5, com meias estrelas): douradas as que tem, cinzentas as que faltam
  function estrelas(x, y, r, n) {
    const forma = (cx) => {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
        ctx.lineTo(cx + Math.cos(a) * rr, y + Math.sin(a) * rr);
      }
      ctx.closePath();
    };
    for (let i = 0; i < 5; i++) {
      const cx = x + i * r * 2.3;
      forma(cx); ctx.fillStyle = '#3a4258'; ctx.fill();
      const parte = Math.max(0, Math.min(1, n - i));
      if (parte > 0) {
        ctx.save();
        ctx.beginPath(); ctx.rect(cx - r, y - r, r * 2 * parte, r * 2); ctx.clip();
        forma(cx); ctx.fillStyle = '#ffd60a'; ctx.fill();
        ctx.restore();
      }
    }
  }

  // Cantos do ecrã um pouco mais escuros, como numa câmara de televisão
  let vinhetaCache = null;
  function vinheta() {
    const w = canvas.width, h = canvas.height;
    if (!vinhetaCache || vinhetaCache.w !== w || vinhetaCache.h !== h) {
      const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.45, w / 2, h / 2, Math.hypot(w, h) * 0.6);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(0,0,0,0.38)');
      vinhetaCache = { w, h, g };
    }
    ctx.fillStyle = vinhetaCache.g;
    ctx.fillRect(0, 0, w, h);
  }

  function desenhar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (state === 'titulo' || !ball) { titulo(); avisoComando(); return; }
    if (state === 'replay') {
      placar();
      // Letreiro de repetição, como na TV
      const piscar = Math.floor(performance.now() / 600) % 2 === 0;
      caixa(canvas.width - 250 * s, 16 * s, 234 * s, 40 * s, 'rgba(8,12,28,0.9)', 6);
      ctx.fillStyle = piscar ? '#ef233c' : '#7a1020';
      ctx.beginPath(); ctx.arc(canvas.width - 228 * s, 36 * s, 7 * s, 0, Math.PI * 2); ctx.fill();
      texto('REPETIÇÃO', canvas.width - 210 * s, 44 * s, 22, '#fff', 'left', '900');
      texto(`${marcador}`, canvas.width / 2, canvas.height - 60 * s, 26, '#ffd60a', 'center', '900');
      texto('ESPAÇO para saltar', canvas.width / 2, canvas.height - 30 * s, 14, '#c8d0e0', 'center', '600');
      return;
    }
    vinheta();
    etiquetas();
    popupsPS();
    placar();
    aviso_();
    painelJogador(0);
    painelJogador(1);
    // Nos livres e penáltis a câmara está atrás do jogador: o minimapa tapava a jogada
    if (state !== 'golo' && !(state === 'parada' && setPiece && (setPiece.tipo === 'livre' || setPiece.tipo === 'penalti'))) minimapa();
    dicaBolaParada();
    avisoComando();
    if (state === 'inicio') textoGrande([['PRONTOS?', 52, '#fff']]);
    if (state === 'golo') {
      if (festejo && festejo.t > 0.9) {
        // Durante a celebração, o texto vai para baixo para se ver o jogador
        const siu = festejo.tipo === 'siu';
        if (siu && festejo.t > 1.75) {
          ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 16 * s;
          texto('SIIIIUUUUU!', canvas.width / 2, canvas.height * 0.2, 80, '#ffd60a', 'center', '900');
          ctx.restore();
        }
        texto(marcador, canvas.width / 2, canvas.height - 150 * s, 30, '#ffffff', 'center', '900');
        if (!siu) texto(`Celebração: ${NOMES_CELEBRACAO[festejo.tipo]}`, canvas.width / 2, canvas.height - 120 * s, 18, '#ffd60a', 'center', '800');
      } else textoGrande([['GOLO!', 110, '#ffd60a'], [marcador, 30, '#fff'], [EQUIPAS[lastScorer].nome, 20, '#c8d0e0']]);
    }
    if (state === 'fim') {
      const l = [[`${EQUIPAS[vencedor].nome} GANHA!`, 66, '#ffd60a'], [`${score[0]} - ${score[1]}`, 44, '#fff']];
      if (desempate) l.push([`${desempate.golos[0]} - ${desempate.golos[1]} nos penáltis`, 26, '#ffd60a']);
      if (stateTimer < 0) l.push(['Carrega ESPAÇO para voltar ao início', 20, '#c8d0e0']);
      textoGrande(l);
    }
  }

  return { desenhar, iconePS };
})();
