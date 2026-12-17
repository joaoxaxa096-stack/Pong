let tela = 'menu', ia = 150, jog = 150, bX, bY, vX, vY, pt1 = 0, pt2 = 0, imgJ, imgA, rastro = [];

const pontosParaVencer = 5;   // quem chegar primeiro a 5 pontos vence

const C = { creme: [245, 230, 200], mostarda: [229, 169, 48], laranja: [210, 100, 35],
            marrom: [110, 60, 30], abacate: [120, 130, 55], escuro: [60, 35, 20] };

const telas = { menu: mostraMenu, jogo: joga, instrucoes: mostraInstrucoes, creditos: mostraCreditos, fim: mostraFim };

const botoes = [
  { txt: "Jogar",      y: 130, cor: C.mostarda, vai: 'jogo' },
  { txt: "Instruções", y: 190, cor: C.laranja,  vai: 'instrucoes' },
  { txt: "Créditos",   y: 250, cor: C.abacate,  vai: 'creditos' }
];

async function setup() {
  createCanvas(500, 400);
  imgJ = await loadImage('joao.jpg');
  imgA = await loadImage('aquiles.jpg');
  resetaBola();
}

function draw() { noStroke(); textFont('Georgia'); textStyle(BOLD); telas[tela](); }

function listras(y) {
  [C.mostarda, C.laranja, C.marrom].forEach((c, i) => { fill(c); rect(0, y + i * 8, width, 8); });
}

function mostraMenu() {
  background(C.escuro); listras(0); listras(376);
  textAlign(CENTER, CENTER); textSize(40);
  fill(C.laranja); text("JOGO PONG", 253, 73);   // sombra
  fill(C.creme);   text("JOGO PONG", 250, 70);
  for (let b of botoes) {
    fill(b.cor); rect(175, b.y, 150, 40, 20);
    fill(C.escuro); textSize(20); text(b.txt, 250, b.y + 20);
  }
}


function mousePressed() {
  if (tela === 'menu') {
    for (let b of botoes)
      if (mouseX > 175 && mouseX < 325 && mouseY > b.y && mouseY < b.y + 40) {
        tela = b.vai;
        if (tela === 'jogo') { pt1 = pt2 = 0; resetaBola(); }
      }
  } else if (tela === 'fim' || (mouseX > 20 && mouseX < 120 && mouseY > 340 && mouseY < 380)) tela = 'menu';
}

function keyPressed() { if (keyCode === ESCAPE) tela = 'menu'; }

function joga() {
  background(C.abacate);
  textAlign(CENTER, CENTER);
 
  // Rede tracejada no meio
  fill(C.creme);
  for (let y = 0; y < height; y += 30) rect(247, y, 6, 16);
 
  // Bola: move e quica no topo/fundo
  bX += vX; bY += vY;
  if (bY < 6 || bY > height - 6) vY *= -1;
 
  // Rastro: guarda as últimas 8 posições da bola no vetor
  rastro.push({ x: bX, y: bY });
  if (rastro.length > 8) rastro.shift();
  for (let i = 0; i < rastro.length; i++) {
    fill(C.creme[0], C.creme[1], C.creme[2], 30 + i * 12);
    circle(rastro[i].x, rastro[i].y, 4 + i);
  }
 
  fill(C.creme); circle(bX, bY, 12);
  fill(C.laranja); rect(20, ia, 10, 80, 5);
  fill(C.mostarda); rect(470, jog, 10, 80, 5);
 
  // IA: segue a bola com velocidade limitada
  ia += constrain(bY - (ia + 40), -4.2, 4.2);
 
  // Jogador: setas
  if (keyIsDown(UP_ARROW)) jog -= 6;
  if (keyIsDown(DOWN_ARROW)) jog += 6;
  jog = constrain(jog, 0, 320);
 
  checaColisao(20, ia);
  checaColisao(470, jog);
 
  // Placar
  fill(C.creme); textSize(28); text(pt1, 125, 30); text(pt2, 375, 30);
  if (bX < 0) { pt2++; resetaBola(); }
  if (bX > width) { pt1++; resetaBola(); }
  if (pt1 === pontosParaVencer || pt2 === pontosParaVencer) tela = 'fim';
 
  fill(C.escuro); textSize(12); text("ESC para voltar ao Menu", 250, 385);
}

function checaColisao(x, y) {
  if (bX - 6 < x + 10 && bX + 6 > x && bY >= y && bY <= y + 80) {
    vX *= -1; vX += (vX > 0 ? 0.4 : -0.4);
    vY += (vY > 0 ? 0.2 : -0.2);
  }
}

function resetaBola() { bX = 250; bY = 200; vX = -3; vY = 3; rastro = []; }

function mostraFim() {
  background(C.escuro); listras(0); listras(376);
  textAlign(CENTER, CENTER); textSize(36); fill(C.creme);
  text(pt2 > pt1 ? "Você venceu!" : "A IA venceu!", 250, 150);
  textSize(22); fill(C.mostarda); text("Placar: " + pt1 + " x " + pt2, 250, 210);
  textSize(14); fill(C.creme); text("Clique ou aperte ESC para voltar ao menu", 250, 280);
}

function mostraInstrucoes() {
  background(C.escuro); listras(376);
  textAlign(CENTER, CENTER); textSize(30); fill(C.mostarda);
  text("Instruções", 250, 30);
  textSize(17); textAlign(LEFT, TOP); fill(C.creme);
  text("• Público: Ensino Fundamental\n• Matéria: Lógica de Programação 4M12 / BC&T\n• Habilidade BNCC: Lógica e Resolução de Problemas\n\n• Resumo:\nControle a raquete da direita com as setas do teclado.\nDefenda sua área contra a IA da esquerda!\nVence quem fizer 5 pontos primeiro!", 30, 70, 440, 270);
  desenhaVoltar();
}

function mostraCreditos() {
  background(C.escuro); listras(376);
  textAlign(CENTER, TOP); textSize(26); fill(C.mostarda);
  text("Créditos do Projeto", 250, 15);
  textAlign(LEFT, TOP);
  pessoa(imgJ, 60, "Programador:", "João Luís Xaxá Melo Duarte", "Bacharelado em Ciência e Tecnologia (BC&T)");
  pessoa(imgA, 190, "Educador:", "Prof. Aquiles Burlamaqui");
  desenhaVoltar();
}

function pessoa(img, y, papel, nome, curso = '') {
  if (img) image(img, 30, y, 100, 100);
  fill(C.creme); textSize(16); text(papel, 145, y + 5);
  fill(C.mostarda); textSize(20); text(nome, 145, y + 30);
  fill(C.laranja); textSize(12); text(curso, 145, y + 60);
}

function desenhaVoltar() {
  fill(C.mostarda); rect(20, 345, 100, 32, 16);
  fill(C.escuro); textSize(14); textAlign(CENTER, CENTER); text("<- Voltar", 70, 361);
}
