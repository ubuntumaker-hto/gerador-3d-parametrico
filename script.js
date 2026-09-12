import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const VERSAO = "0.6.0";

const modelos = {
    bloco: {
        nome: "Bloco",
        descricao: "Paralelepípedo maciço. Útil para bases, calços, apoios e peças simples.",
        parametros: [
            { id: "largura", nome: "Largura", ajuda: "Eixo X", min: 5, max: 200, step: 1, valor: 40, unidade: "mm" },
            { id: "profundidade", nome: "Profundidade", ajuda: "Eixo Y", min: 5, max: 200, step: 1, valor: 30, unidade: "mm" },
            { id: "altura", nome: "Altura", ajuda: "Eixo Z", min: 1, max: 100, step: 1, valor: 10, unidade: "mm" }
        ]
    },
    cilindro: {
        nome: "Cilindro",
        descricao: "Cilindro maciço para pinos, bases circulares, rodas simples e espaçadores sem furo.",
        parametros: [
            { id: "diametro", nome: "Diâmetro", ajuda: "Diâmetro externo", min: 3, max: 150, step: 1, valor: 30, unidade: "mm" },
            { id: "altura", nome: "Altura", ajuda: "Eixo Z", min: 1, max: 100, step: 1, valor: 15, unidade: "mm" }
        ]
    },
    esfera: {
        nome: "Esfera",
        descricao: "Esfera maciça para puxadores, articulações, volumes decorativos e protótipos geométricos.",
        parametros: [
            { id: "diametro", nome: "Diâmetro", ajuda: "Diâmetro total", min: 5, max: 150, step: 1, valor: 30, unidade: "mm" }
        ]
    },
    cone: {
        nome: "Cone / tronco de cone",
        descricao: "Cone quando o topo é zero; com diâmetro superior maior que zero, gera um tronco de cone.",
        parametros: [
            { id: "diametroBase", nome: "Diâmetro da base", ajuda: "Base inferior", min: 5, max: 180, step: 1, valor: 40, unidade: "mm" },
            { id: "diametroTopo", nome: "Diâmetro do topo", ajuda: "0 mm = cone", min: 0, max: 180, step: 1, valor: 0, unidade: "mm" },
            { id: "altura", nome: "Altura", ajuda: "Eixo Z", min: 2, max: 150, step: 1, valor: 40, unidade: "mm" }
        ]
    },
    prisma: {
        nome: "Prisma regular",
        descricao: "Prisma de base poligonal regular. Escolha de 3 a 12 lados para criar prismas triangulares, hexagonais e outros.",
        parametros: [
            { id: "lados", nome: "Número de lados", ajuda: "Polígono da base", min: 3, max: 12, step: 1, valor: 6, unidade: "lados" },
            { id: "diametro", nome: "Diâmetro externo", ajuda: "Entre vértices opostos", min: 5, max: 180, step: 1, valor: 40, unidade: "mm" },
            { id: "altura", nome: "Altura", ajuda: "Eixo Z", min: 1, max: 150, step: 1, valor: 20, unidade: "mm" }
        ]
    },
    piramide: {
        nome: "Pirâmide regular",
        descricao: "Pirâmide de base regular. O número de lados define a forma da base.",
        parametros: [
            { id: "lados", nome: "Número de lados", ajuda: "Polígono da base", min: 3, max: 12, step: 1, valor: 4, unidade: "lados" },
            { id: "diametroBase", nome: "Diâmetro da base", ajuda: "Entre vértices opostos", min: 5, max: 180, step: 1, valor: 50, unidade: "mm" },
            { id: "altura", nome: "Altura", ajuda: "Eixo Z", min: 2, max: 180, step: 1, valor: 50, unidade: "mm" }
        ]
    },
    elipsoide: {
        nome: "Elipsoide",
        descricao: "Esfera deformada independentemente nos eixos X, Y e Z. Útil para volumes orgânicos, cápsulas e protótipos.",
        parametros: [
            { id: "diametroX", nome: "Diâmetro X", ajuda: "Largura total", min: 5, max: 180, step: 1, valor: 50, unidade: "mm" },
            { id: "diametroY", nome: "Diâmetro Y", ajuda: "Profundidade total", min: 5, max: 180, step: 1, valor: 35, unidade: "mm" },
            { id: "diametroZ", nome: "Diâmetro Z", ajuda: "Altura total", min: 5, max: 180, step: 1, valor: 25, unidade: "mm" }
        ]
    },
    toroide: {
        nome: "Toroide / anel",
        descricao: "Anel circular de seção redonda. Útil para argolas, passadores, protótipos e elementos decorativos.",
        parametros: [
            { id: "diametroExterno", nome: "Diâmetro externo", ajuda: "Diâmetro total do anel", min: 10, max: 180, step: 1, valor: 50, unidade: "mm" },
            { id: "diametroTubo", nome: "Diâmetro da seção", ajuda: "Espessura circular do anel", min: 2, max: 60, step: 0.5, valor: 8, unidade: "mm" }
        ]
    },
    capsula: {
        nome: "Cápsula",
        descricao: "Cilindro com extremidades hemisféricas. Útil para puxadores, carcaças, pés e volumes arredondados.",
        parametros: [
            { id: "diametro", nome: "Diâmetro", ajuda: "Largura da cápsula", min: 5, max: 100, step: 1, valor: 24, unidade: "mm" },
            { id: "altura", nome: "Altura total", ajuda: "Inclui as extremidades arredondadas", min: 5, max: 180, step: 1, valor: 60, unidade: "mm" }
        ]
    },
    cunha: {
        nome: "Cunha",
        descricao: "Prisma em rampa com topo inclinado. Útil para calços, apoios inclinados, gabaritos e bases.",
        parametros: [
            { id: "largura", nome: "Comprimento", ajuda: "Eixo X · direção da rampa", min: 10, max: 220, step: 1, valor: 60, unidade: "mm" },
            { id: "profundidade", nome: "Profundidade", ajuda: "Eixo Y", min: 5, max: 180, step: 1, valor: 35, unidade: "mm" },
            { id: "altura", nome: "Altura máxima", ajuda: "Eixo Z", min: 2, max: 120, step: 1, valor: 25, unidade: "mm" }
        ]
    },
    placaFuro: {
        nome: "Placa com furo central",
        descricao: "Placa retangular com um furo passante central. Útil como flange simples, suporte, base ou espaçador.",
        parametros: [
            { id: "largura", nome: "Largura", ajuda: "Eixo X", min: 10, max: 220, step: 1, valor: 70, unidade: "mm" },
            { id: "profundidade", nome: "Profundidade", ajuda: "Eixo Y", min: 10, max: 220, step: 1, valor: 45, unidade: "mm" },
            { id: "espessura", nome: "Espessura", ajuda: "Eixo Z", min: 1, max: 30, step: 0.5, valor: 4, unidade: "mm" },
            { id: "diametroFuro", nome: "Diâmetro do furo", ajuda: "Furo passante central", min: 1, max: 100, step: 0.5, valor: 12, unidade: "mm" }
        ]
    },
    suporteL: {
        nome: "Suporte em L",
        descricao: "Cantoneira sólida de seção em L. Útil para fixações, reforços, suportes e protótipos mecânicos.",
        parametros: [
            { id: "largura", nome: "Comprimento horizontal", ajuda: "Eixo X", min: 10, max: 180, step: 1, valor: 50, unidade: "mm" },
            { id: "profundidade", nome: "Profundidade", ajuda: "Eixo Y", min: 5, max: 120, step: 1, valor: 30, unidade: "mm" },
            { id: "altura", nome: "Altura vertical", ajuda: "Eixo Z", min: 10, max: 180, step: 1, valor: 50, unidade: "mm" },
            { id: "espessura", nome: "Espessura", ajuda: "Espessura das duas abas", min: 1, max: 20, step: 0.5, valor: 5, unidade: "mm" }
        ]
    },
    placa4Furos: {
        nome: "Placa com 4 furos",
        descricao: "Placa retangular com quatro furos passantes simétricos. Útil para bases, fixação de módulos e gabaritos.",
        parametros: [
            { id: "largura", nome: "Largura", ajuda: "Eixo X", min: 20, max: 250, step: 1, valor: 80, unidade: "mm" },
            { id: "profundidade", nome: "Profundidade", ajuda: "Eixo Y", min: 20, max: 250, step: 1, valor: 50, unidade: "mm" },
            { id: "espessura", nome: "Espessura", ajuda: "Eixo Z", min: 1, max: 30, step: 0.5, valor: 4, unidade: "mm" },
            { id: "diametroFuro", nome: "Diâmetro dos furos", ajuda: "Quatro furos passantes", min: 1, max: 30, step: 0.5, valor: 4, unidade: "mm" },
            { id: "margem", nome: "Centro do furo à borda", ajuda: "Mesma margem nas quatro bordas", min: 2, max: 60, step: 0.5, valor: 8, unidade: "mm" }
        ]
    },
    flangeCircular: {
        nome: "Flange circular",
        descricao: "Flange com furo central e círculo de furos de fixação. Útil para motores, eixos, tubulações e interfaces mecânicas.",
        parametros: [
            { id: "diametroExterno", nome: "Diâmetro externo", ajuda: "Diâmetro total da flange", min: 20, max: 200, step: 1, valor: 60, unidade: "mm" },
            { id: "espessura", nome: "Espessura", ajuda: "Eixo Z", min: 1, max: 30, step: 0.5, valor: 5, unidade: "mm" },
            { id: "diametroCentral", nome: "Furo central", ajuda: "Diâmetro do furo central", min: 1, max: 120, step: 0.5, valor: 20, unidade: "mm" },
            { id: "quantidadeFuros", nome: "Furos de fixação", ajuda: "Distribuídos igualmente no círculo", min: 3, max: 12, step: 1, valor: 4, unidade: "furos" },
            { id: "diametroFuro", nome: "Diâmetro de fixação", ajuda: "Diâmetro de cada furo", min: 1, max: 20, step: 0.5, valor: 4, unidade: "mm" },
            { id: "diametroCirculo", nome: "Círculo dos furos (PCD)", ajuda: "Diâmetro entre os centros opostos", min: 6, max: 180, step: 1, valor: 42, unidade: "mm" }
        ]
    },
    suporteU: {
        nome: "Suporte em U",
        descricao: "Perfil em U com base e duas abas verticais. Útil para berços, guias, suportes de sensores e pequenos conjuntos.",
        parametros: [
            { id: "largura", nome: "Largura externa", ajuda: "Eixo X", min: 15, max: 200, step: 1, valor: 60, unidade: "mm" },
            { id: "profundidade", nome: "Profundidade", ajuda: "Eixo Y", min: 5, max: 160, step: 1, valor: 35, unidade: "mm" },
            { id: "altura", nome: "Altura das abas", ajuda: "Eixo Z", min: 10, max: 160, step: 1, valor: 35, unidade: "mm" },
            { id: "espessura", nome: "Espessura", ajuda: "Base e abas laterais", min: 1, max: 20, step: 0.5, valor: 4, unidade: "mm" }
        ]
    },
    cantoneiraFuros: {
        nome: "Cantoneira com furos",
        descricao: "Suporte em L com um furo na base e outro na aba vertical. Útil para fixações e pequenos suportes estruturais.",
        parametros: [
            { id: "largura", nome: "Comprimento horizontal", ajuda: "Eixo X", min: 20, max: 180, step: 1, valor: 55, unidade: "mm" },
            { id: "profundidade", nome: "Profundidade", ajuda: "Eixo Y", min: 15, max: 120, step: 1, valor: 35, unidade: "mm" },
            { id: "altura", nome: "Altura vertical", ajuda: "Eixo Z", min: 20, max: 180, step: 1, valor: 55, unidade: "mm" },
            { id: "espessura", nome: "Espessura", ajuda: "Espessura das duas abas", min: 2, max: 20, step: 0.5, valor: 5, unidade: "mm" },
            { id: "diametroFuro", nome: "Diâmetro dos furos", ajuda: "Um furo em cada aba", min: 2, max: 20, step: 0.5, valor: 5, unidade: "mm" }
        ]
    },
    caixaTampa: {
        nome: "Caixa + tampa",
        descricao: "Caixa aberta e tampa de encaixe interno geradas como duas peças lado a lado, prontas para levar ao fatiador.",
        parametros: [
            { id: "largura", nome: "Largura externa", ajuda: "Dimensão da caixa", min: 30, max: 220, step: 1, valor: 80, unidade: "mm" },
            { id: "profundidade", nome: "Profundidade externa", ajuda: "Dimensão da caixa", min: 30, max: 220, step: 1, valor: 60, unidade: "mm" },
            { id: "altura", nome: "Altura da caixa", ajuda: "Corpo principal", min: 15, max: 140, step: 1, valor: 35, unidade: "mm" },
            { id: "parede", nome: "Espessura da parede", ajuda: "Corpo e aro de encaixe", min: 1, max: 8, step: 0.2, valor: 2, unidade: "mm" },
            { id: "fundo", nome: "Espessura do fundo", ajuda: "Base da caixa", min: 1, max: 8, step: 0.2, valor: 2, unidade: "mm" },
            { id: "espessuraTampa", nome: "Espessura da tampa", ajuda: "Placa superior", min: 1, max: 8, step: 0.2, valor: 2, unidade: "mm" },
            { id: "alturaEncaixe", nome: "Altura do encaixe", ajuda: "Aro que entra na caixa", min: 2, max: 20, step: 0.5, valor: 5, unidade: "mm" },
            { id: "folga", nome: "Folga do encaixe", ajuda: "Folga por lado", min: 0.1, max: 1.5, step: 0.05, valor: 0.3, unidade: "mm" },
            { id: "separacao", nome: "Separação na mesa", ajuda: "Distância entre caixa e tampa no STL", min: 3, max: 30, step: 1, valor: 10, unidade: "mm" }
        ]
    },
    caixaArredondada: {
        nome: "Caixa com cantos arredondados",
        descricao: "Caixa aberta com raio parametrizado nos cantos externos e internos. Boa para gabinetes e peças de acabamento.",
        parametros: [
            { id: "largura", nome: "Largura externa", ajuda: "Eixo X", min: 30, max: 250, step: 1, valor: 90, unidade: "mm" },
            { id: "profundidade", nome: "Profundidade externa", ajuda: "Eixo Y", min: 30, max: 250, step: 1, valor: 65, unidade: "mm" },
            { id: "altura", nome: "Altura externa", ajuda: "Eixo Z", min: 10, max: 150, step: 1, valor: 35, unidade: "mm" },
            { id: "parede", nome: "Espessura da parede", ajuda: "Laterais", min: 1, max: 10, step: 0.2, valor: 2, unidade: "mm" },
            { id: "fundo", nome: "Espessura do fundo", ajuda: "Base", min: 1, max: 10, step: 0.2, valor: 2, unidade: "mm" },
            { id: "raio", nome: "Raio dos cantos", ajuda: "Raio externo", min: 1, max: 40, step: 1, valor: 8, unidade: "mm" }
        ]
    },
    espacadorHex: {
        nome: "Espaçador sextavado",
        descricao: "Espaçador de corpo hexagonal com furo axial. Útil como standoff, porca longa, apoio e separador de placas.",
        parametros: [
            { id: "diametroExterno", nome: "Entre vértices", ajuda: "Diâmetro do hexágono entre vértices opostos", min: 5, max: 80, step: 0.5, valor: 12, unidade: "mm" },
            { id: "diametroInterno", nome: "Diâmetro do furo", ajuda: "Furo axial", min: 1, max: 50, step: 0.5, valor: 3.5, unidade: "mm" },
            { id: "altura", nome: "Altura", ajuda: "Comprimento do espaçador", min: 2, max: 100, step: 0.5, valor: 15, unidade: "mm" }
        ]
    },
    espacadorQuadrado: {
        nome: "Espaçador quadrado",
        descricao: "Espaçador quadrado com furo axial. Útil quando se deseja uma face plana para apoio, colagem ou travamento.",
        parametros: [
            { id: "lado", nome: "Lado externo", ajuda: "Largura e profundidade", min: 5, max: 80, step: 0.5, valor: 12, unidade: "mm" },
            { id: "diametroInterno", nome: "Diâmetro do furo", ajuda: "Furo axial", min: 1, max: 50, step: 0.5, valor: 3.5, unidade: "mm" },
            { id: "altura", nome: "Altura", ajuda: "Comprimento do espaçador", min: 2, max: 100, step: 0.5, valor: 15, unidade: "mm" }
        ]
    },
    tubo: {
        nome: "Tubo / bucha",
        descricao: "Cilindro vazado. Útil para buchas, espaçadores, anéis e arruelas espessas.",
        parametros: [
            { id: "diametroExterno", nome: "Diâmetro externo", ajuda: "Diâmetro total da peça", min: 5, max: 150, step: 0.5, valor: 24, unidade: "mm" },
            { id: "diametroInterno", nome: "Diâmetro interno", ajuda: "Diâmetro do furo", min: 1, max: 140, step: 0.5, valor: 10, unidade: "mm" },
            { id: "altura", nome: "Altura", ajuda: "Eixo Z", min: 1, max: 100, step: 0.5, valor: 12, unidade: "mm" }
        ]
    },
    caixa: {
        nome: "Caixa aberta",
        descricao: "Caixa retangular sem tampa, com parede e fundo parametrizados.",
        parametros: [
            { id: "largura", nome: "Largura externa", ajuda: "Eixo X", min: 20, max: 250, step: 1, valor: 80, unidade: "mm" },
            { id: "profundidade", nome: "Profundidade externa", ajuda: "Eixo Y", min: 20, max: 250, step: 1, valor: 60, unidade: "mm" },
            { id: "altura", nome: "Altura externa", ajuda: "Eixo Z", min: 10, max: 150, step: 1, valor: 30, unidade: "mm" },
            { id: "parede", nome: "Espessura da parede", ajuda: "Laterais", min: 0.8, max: 10, step: 0.2, valor: 2, unidade: "mm" },
            { id: "fundo", nome: "Espessura do fundo", ajuda: "Base da caixa", min: 0.8, max: 10, step: 0.2, valor: 2, unidade: "mm" }
        ]
    }
};

const dom = {
    viewport: document.getElementById("viewport"),
    tipoModelo: document.getElementById("tipoModelo"),
    parametros: document.getElementById("parametros"),
    descricaoModelo: document.getElementById("descricaoModelo"),
    nomeModeloResumo: document.getElementById("nomeModeloResumo"),
    dimensoesResumo: document.getElementById("dimensoesResumo"),
    volumeResumo: document.getElementById("volumeResumo"),
    restaurarPadrao: document.getElementById("restaurarPadrao"),
    resetCamera: document.getElementById("resetCamera"),
    gerarStl: document.getElementById("gerarStl"),
    baixarStl: document.getElementById("baixarStl"),
    nomeArquivoStl: document.getElementById("nomeArquivoStl"),
    statusStl: document.getElementById("statusStl"),
    validacaoStl: document.getElementById("validacaoStl"),
    versaoApp: document.getElementById("versaoApp"),
    statusApp: document.getElementById("statusApp")
};

let tipoAtual = modelos[dom.tipoModelo.value] ? dom.tipoModelo.value : "bloco";
let valores = {};
let objetoAtual = null;
let workerOpenSCAD = null;
let workerPronto = false;
let geracaoEmAndamento = false;
let contadorGeracoes = 0;
let solicitacaoAtual = null;
let stlAtual = null;
let assinaturaStlAtual = "";
let nomeStlAtual = "";

// =====================================================
// CENA THREE.JS — SEM STL NA PRÉVIA
// =====================================================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf3f6f8);

const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 5000);
camera.position.set(110, -130, 100);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
dom.viewport.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.target.set(0, 0, 15);

scene.add(new THREE.HemisphereLight(0xffffff, 0x61707d, 2.2));

const keyLight = new THREE.DirectionalLight(0xffffff, 2.7);
keyLight.position.set(120, -100, 180);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xffffff, 1.1);
fillLight.position.set(-100, 80, 100);
scene.add(fillLight);

const grid = new THREE.GridHelper(400, 40, 0x9ca8b3, 0xd6dde3);
grid.rotation.x = Math.PI / 2;
grid.position.z = -0.02;
scene.add(grid);

const axes = new THREE.AxesHelper(45);
scene.add(axes);

function materialPrincipal() {
    return new THREE.MeshStandardMaterial({
        color: 0x5d85a3,
        roughness: 0.55,
        metalness: 0.04,
        side: THREE.DoubleSide
    });
}

function criarBloco(v) {
    const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(v.largura, v.profundidade, v.altura),
        materialPrincipal()
    );
    mesh.position.z = v.altura / 2;
    return mesh;
}

function criarCilindro(v) {
    const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(v.diametro / 2, v.diametro / 2, v.altura, 96),
        materialPrincipal()
    );
    mesh.rotation.x = Math.PI / 2;
    mesh.position.z = v.altura / 2;
    return mesh;
}

function criarEsfera(v) {
    const raio = v.diametro / 2;
    const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(raio, 72, 48),
        materialPrincipal()
    );
    mesh.position.z = raio;
    return mesh;
}

function criarCone(v) {
    const raioBase = v.diametroBase / 2;
    const raioTopo = Math.max(0, v.diametroTopo) / 2;
    const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(raioTopo, raioBase, v.altura, 96),
        materialPrincipal()
    );
    mesh.rotation.x = Math.PI / 2;
    mesh.position.z = v.altura / 2;
    return mesh;
}

function criarPrisma(v) {
    const lados = Math.max(3, Math.round(v.lados));
    const raio = v.diametro / 2;

    // CylinderGeometry nasce com o eixo longitudinal em Y.
    // Rotacionamos a GEOMETRIA para colocar a base no plano XY e o eixo em Z.
    // A rotação do polígono também é aplicada à geometria já reorientada.
    // Isso evita a composição de rotações Euler no Mesh, que inclinava
    // prismas não circulares em relação ao plano de impressão.
    const geometry = new THREE.CylinderGeometry(raio, raio, v.altura, lados);
    geometry.rotateX(Math.PI / 2);
    geometry.rotateZ(Math.PI / lados);

    const mesh = new THREE.Mesh(geometry, materialPrincipal());
    mesh.position.z = v.altura / 2;
    return mesh;
}

function criarPiramide(v) {
    const lados = Math.max(3, Math.round(v.lados));
    const raio = v.diametroBase / 2;

    // Mesma estratégia do prisma: a base permanece paralela ao plano XY,
    // apoiada em Z=0. A rotação em Z apenas orienta o polígono da base.
    const geometry = new THREE.CylinderGeometry(0, raio, v.altura, lados);
    geometry.rotateX(Math.PI / 2);
    geometry.rotateZ(Math.PI / lados);

    const mesh = new THREE.Mesh(geometry, materialPrincipal());
    mesh.position.z = v.altura / 2;
    return mesh;
}

function criarElipsoide(v) {
    const geometry = new THREE.SphereGeometry(0.5, 72, 48);
    geometry.scale(v.diametroX, v.diametroY, v.diametroZ);

    const mesh = new THREE.Mesh(geometry, materialPrincipal());
    mesh.position.z = v.diametroZ / 2;
    return mesh;
}

function criarToroide(v) {
    const r = v.diametroTubo / 2;
    const R = Math.max(0.1, v.diametroExterno / 2 - r);
    const geometry = new THREE.TorusGeometry(R, r, 48, 128);
    const mesh = new THREE.Mesh(geometry, materialPrincipal());
    mesh.position.z = r;
    return mesh;
}

function criarCapsula(v) {
    const grupo = new THREE.Group();
    const mat = materialPrincipal();
    const r = v.diametro / 2;
    const altura = Math.max(v.altura, v.diametro);
    const corpo = Math.max(0, altura - 2 * r);

    if (corpo > 0.001) {
        const cilindro = new THREE.Mesh(
            new THREE.CylinderGeometry(r, r, corpo, 96),
            mat.clone()
        );
        cilindro.rotation.x = Math.PI / 2;
        cilindro.position.z = r + corpo / 2;
        grupo.add(cilindro);
    }

    const esferaBaixo = new THREE.Mesh(
        new THREE.SphereGeometry(r, 72, 48),
        mat.clone()
    );
    esferaBaixo.position.z = r;
    grupo.add(esferaBaixo);

    if (corpo > 0.001) {
        const esferaCima = new THREE.Mesh(
            new THREE.SphereGeometry(r, 72, 48),
            mat.clone()
        );
        esferaCima.position.z = altura - r;
        grupo.add(esferaCima);
    }

    return grupo;
}

function criarCunha(v) {
    const x0 = -v.largura / 2;
    const x1 = v.largura / 2;
    const y0 = -v.profundidade / 2;
    const y1 = v.profundidade / 2;
    const h = v.altura;

    const vertices = new Float32Array([
        x0, y0, 0,
        x1, y0, 0,
        x1, y1, 0,
        x0, y1, 0,
        x0, y0, h,
        x0, y1, h
    ]);

    const indices = [
        0, 2, 1, 0, 3, 2,       // base
        0, 1, 4,                 // face frontal triangular
        3, 5, 2,                 // face traseira triangular
        0, 4, 5, 0, 5, 3,       // face vertical
        1, 2, 5, 1, 5, 4        // rampa
    ];

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();

    return new THREE.Mesh(geometry, materialPrincipal());
}

function criarPlacaFuro(v) {
    const shape = new THREE.Shape();
    const x = v.largura / 2;
    const y = v.profundidade / 2;

    shape.moveTo(-x, -y);
    shape.lineTo(x, -y);
    shape.lineTo(x, y);
    shape.lineTo(-x, y);
    shape.closePath();

    const furo = new THREE.Path();
    furo.absarc(0, 0, v.diametroFuro / 2, 0, Math.PI * 2, true);
    shape.holes.push(furo);

    const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: v.espessura,
        bevelEnabled: false,
        curveSegments: 96,
        steps: 1
    });

    return new THREE.Mesh(geometry, materialPrincipal());
}

function criarSuporteL(v) {
    const grupo = new THREE.Group();
    const mat = materialPrincipal();
    const e = Math.min(v.espessura, v.largura - 0.1, v.altura - 0.1);

    const horizontal = new THREE.Mesh(
        new THREE.BoxGeometry(v.largura, v.profundidade, e),
        mat.clone()
    );
    horizontal.position.z = e / 2;
    grupo.add(horizontal);

    const vertical = new THREE.Mesh(
        new THREE.BoxGeometry(e, v.profundidade, v.altura),
        mat.clone()
    );
    // As duas abas se sobrepõem no canto. Isso garante uma única peça sólida
    // também na exportação CSG/OpenSCAD, evitando apenas contato coplanar.
    vertical.position.set(-(v.largura - e) / 2, 0, v.altura / 2);
    grupo.add(vertical);

    return grupo;
}

function formaRetangular(largura, profundidade) {
    const shape = new THREE.Shape();
    const x = largura / 2;
    const y = profundidade / 2;
    shape.moveTo(-x, -y);
    shape.lineTo(x, -y);
    shape.lineTo(x, y);
    shape.lineTo(-x, y);
    shape.closePath();
    return shape;
}

function adicionarFuroCircular(shape, x, y, diametro) {
    const hole = new THREE.Path();
    hole.absarc(x, y, diametro / 2, 0, Math.PI * 2, true);
    shape.holes.push(hole);
}

function geometriaExtrudada(shape, altura, segmentos = 64) {
    return new THREE.ExtrudeGeometry(shape, {
        depth: altura,
        bevelEnabled: false,
        curveSegments: segmentos,
        steps: 1
    });
}

function formaPoligonoRegular(lados, diametro) {
    const n = Math.max(3, Math.round(lados));
    const r = diametro / 2;
    const shape = new THREE.Shape();

    for (let k = 0; k < n; k++) {
        const a = Math.PI / n + (2 * Math.PI * k) / n;
        const x = r * Math.cos(a);
        const y = r * Math.sin(a);
        if (k === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
    }
    shape.closePath();
    return shape;
}

function formaRetangularArredondada(largura, profundidade, raio) {
    const w = largura;
    const d = profundidade;
    const r = Math.max(0, Math.min(raio, w / 2, d / 2));
    const x = w / 2;
    const y = d / 2;
    const shape = new THREE.Shape();

    if (r <= 0.001) return formaRetangular(w, d);

    shape.moveTo(-x + r, -y);
    shape.lineTo(x - r, -y);
    shape.quadraticCurveTo(x, -y, x, -y + r);
    shape.lineTo(x, y - r);
    shape.quadraticCurveTo(x, y, x - r, y);
    shape.lineTo(-x + r, y);
    shape.quadraticCurveTo(-x, y, -x, y - r);
    shape.lineTo(-x, -y + r);
    shape.quadraticCurveTo(-x, -y, -x + r, -y);
    shape.closePath();
    return shape;
}

function adicionarFuroRetangularArredondado(shape, largura, profundidade, raio) {
    const w = largura;
    const d = profundidade;
    const r = Math.max(0, Math.min(raio, w / 2, d / 2));
    const x = w / 2;
    const y = d / 2;
    const hole = new THREE.Path();

    if (r <= 0.001) {
        hole.moveTo(-x, -y);
        hole.lineTo(-x, y);
        hole.lineTo(x, y);
        hole.lineTo(x, -y);
        hole.closePath();
        shape.holes.push(hole);
        return;
    }

    // Sentido horário para o recorte interno.
    hole.moveTo(-x + r, -y);
    hole.quadraticCurveTo(-x, -y, -x, -y + r);
    hole.lineTo(-x, y - r);
    hole.quadraticCurveTo(-x, y, -x + r, y);
    hole.lineTo(x - r, y);
    hole.quadraticCurveTo(x, y, x, y - r);
    hole.lineTo(x, -y + r);
    hole.quadraticCurveTo(x, -y, x - r, -y);
    hole.lineTo(-x + r, -y);
    hole.closePath();
    shape.holes.push(hole);
}

function criarPlaca4Furos(v) {
    const shape = formaRetangular(v.largura, v.profundidade);
    const px = v.largura / 2 - v.margem;
    const py = v.profundidade / 2 - v.margem;

    for (const x of [-px, px]) {
        for (const y of [-py, py]) {
            adicionarFuroCircular(shape, x, y, v.diametroFuro);
        }
    }

    return new THREE.Mesh(
        geometriaExtrudada(shape, v.espessura, 64),
        materialPrincipal()
    );
}

function criarFlangeCircular(v) {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, v.diametroExterno / 2, 0, Math.PI * 2, false);
    adicionarFuroCircular(shape, 0, 0, v.diametroCentral);

    const n = Math.max(3, Math.round(v.quantidadeFuros));
    const rPcd = v.diametroCirculo / 2;
    for (let i = 0; i < n; i++) {
        const a = (2 * Math.PI * i) / n;
        adicionarFuroCircular(shape, rPcd * Math.cos(a), rPcd * Math.sin(a), v.diametroFuro);
    }

    return new THREE.Mesh(
        geometriaExtrudada(shape, v.espessura, 96),
        materialPrincipal()
    );
}

function criarSuporteU(v) {
    const grupo = new THREE.Group();
    const mat = materialPrincipal();
    const e = v.espessura;

    const base = new THREE.Mesh(
        new THREE.BoxGeometry(v.largura, v.profundidade, e),
        mat.clone()
    );
    base.position.z = e / 2;
    grupo.add(base);

    for (const sinal of [-1, 1]) {
        const parede = new THREE.Mesh(
            new THREE.BoxGeometry(e, v.profundidade, v.altura),
            mat.clone()
        );
        parede.position.set(sinal * (v.largura - e) / 2, 0, v.altura / 2);
        grupo.add(parede);
    }

    return grupo;
}

function criarCantoneiraFuros(v) {
    const grupo = new THREE.Group();
    const mat = materialPrincipal();
    const e = v.espessura;

    // Base horizontal com um furo na região livre da cantoneira.
    const shapeBase = formaRetangular(v.largura, v.profundidade);
    adicionarFuroCircular(shapeBase, e / 2, 0, v.diametroFuro);
    const base = new THREE.Mesh(
        geometriaExtrudada(shapeBase, e, 64),
        mat.clone()
    );
    grupo.add(base);

    // Aba vertical. A geometria local usa X->Y mundial, Y->Z mundial e extrusão->X mundial.
    const shapeVertical = formaRetangular(v.profundidade, v.altura);
    adicionarFuroCircular(shapeVertical, 0, e / 2, v.diametroFuro);
    const geoVertical = geometriaExtrudada(shapeVertical, e, 64);
    const matriz = new THREE.Matrix4();
    matriz.set(
        0, 0, 1, 0,
        1, 0, 0, 0,
        0, 1, 0, 0,
        0, 0, 0, 1
    );
    geoVertical.applyMatrix4(matriz);

    const vertical = new THREE.Mesh(geoVertical, mat.clone());
    vertical.position.set(-v.largura / 2, 0, v.altura / 2);
    grupo.add(vertical);

    return grupo;
}

function criarCaixaTampa(v) {
    const grupo = new THREE.Group();
    const mat = materialPrincipal();
    const deslocamento = v.largura / 2 + v.separacao / 2;

    const corpo = criarCaixa({
        largura: v.largura,
        profundidade: v.profundidade,
        altura: v.altura,
        parede: v.parede,
        fundo: v.fundo
    });
    corpo.position.x = -deslocamento;
    grupo.add(corpo);

    const tampa = new THREE.Group();
    const placa = new THREE.Mesh(
        new THREE.BoxGeometry(v.largura, v.profundidade, v.espessuraTampa),
        mat.clone()
    );
    placa.position.z = v.espessuraTampa / 2;
    tampa.add(placa);

    const aberturaL = v.largura - 2 * v.parede;
    const aberturaP = v.profundidade - 2 * v.parede;
    const externoL = Math.max(0.5, aberturaL - 2 * v.folga);
    const externoP = Math.max(0.5, aberturaP - 2 * v.folga);
    const eAro = Math.min(v.parede, externoL / 2 - 0.1, externoP / 2 - 0.1);
    const zAro = v.espessuraTampa + v.alturaEncaixe / 2;

    const ladoX = new THREE.Mesh(
        new THREE.BoxGeometry(eAro, externoP, v.alturaEncaixe),
        mat.clone()
    );
    ladoX.position.set(-(externoL - eAro) / 2, 0, zAro);
    tampa.add(ladoX);

    const ladoX2 = ladoX.clone();
    ladoX2.position.x = (externoL - eAro) / 2;
    tampa.add(ladoX2);

    const trechoY = Math.max(0.1, externoL - 2 * eAro);
    const ladoY = new THREE.Mesh(
        new THREE.BoxGeometry(trechoY, eAro, v.alturaEncaixe),
        mat.clone()
    );
    ladoY.position.set(0, -(externoP - eAro) / 2, zAro);
    tampa.add(ladoY);

    const ladoY2 = ladoY.clone();
    ladoY2.position.y = (externoP - eAro) / 2;
    tampa.add(ladoY2);

    tampa.position.x = deslocamento;
    grupo.add(tampa);

    return grupo;
}

function criarCaixaArredondada(v) {
    const grupo = new THREE.Group();
    const mat = materialPrincipal();
    const r = Math.min(v.raio, v.largura / 2, v.profundidade / 2);

    const baseShape = formaRetangularArredondada(v.largura, v.profundidade, r);
    const base = new THREE.Mesh(
        geometriaExtrudada(baseShape, v.fundo, 64),
        mat.clone()
    );
    grupo.add(base);

    const internoL = Math.max(0.5, v.largura - 2 * v.parede);
    const internoP = Math.max(0.5, v.profundidade - 2 * v.parede);
    const rInterno = Math.max(0, r - v.parede);

    const paredesShape = formaRetangularArredondada(v.largura, v.profundidade, r);
    adicionarFuroRetangularArredondado(paredesShape, internoL, internoP, rInterno);
    const paredes = new THREE.Mesh(
        geometriaExtrudada(paredesShape, Math.max(0.1, v.altura - v.fundo), 64),
        mat.clone()
    );
    paredes.position.z = v.fundo;
    grupo.add(paredes);

    return grupo;
}

function criarEspacadorHex(v) {
    const shape = formaPoligonoRegular(6, v.diametroExterno);
    adicionarFuroCircular(shape, 0, 0, v.diametroInterno);
    return new THREE.Mesh(
        geometriaExtrudada(shape, v.altura, 64),
        materialPrincipal()
    );
}

function criarEspacadorQuadrado(v) {
    const shape = formaRetangular(v.lado, v.lado);
    adicionarFuroCircular(shape, 0, 0, v.diametroInterno);
    return new THREE.Mesh(
        geometriaExtrudada(shape, v.altura, 64),
        materialPrincipal()
    );
}

function criarTubo(v) {
    const externo = Math.max(v.diametroExterno, v.diametroInterno + 0.2) / 2;
    const interno = Math.min(v.diametroInterno, v.diametroExterno - 0.2) / 2;

    const shape = new THREE.Shape();
    shape.absarc(0, 0, externo, 0, Math.PI * 2, false);

    const hole = new THREE.Path();
    hole.absarc(0, 0, Math.max(0.1, interno), 0, Math.PI * 2, true);
    shape.holes.push(hole);

    const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: v.altura,
        bevelEnabled: false,
        curveSegments: 96,
        steps: 1
    });
    geometry.center();

    const mesh = new THREE.Mesh(geometry, materialPrincipal());
    mesh.position.z = v.altura / 2;
    return mesh;
}

function criarCaixa(v) {
    const grupo = new THREE.Group();
    const mat = materialPrincipal();
    const parede = Math.min(v.parede, v.largura / 2 - 0.1, v.profundidade / 2 - 0.1);
    const fundo = Math.min(v.fundo, v.altura - 0.1);

    const base = new THREE.Mesh(
        new THREE.BoxGeometry(v.largura, v.profundidade, fundo),
        mat.clone()
    );
    base.position.z = fundo / 2;
    grupo.add(base);

    const alturaParede = Math.max(0.1, v.altura - fundo);
    const zParede = fundo + alturaParede / 2;

    const paredeEsq = new THREE.Mesh(
        new THREE.BoxGeometry(parede, v.profundidade, alturaParede),
        mat.clone()
    );
    paredeEsq.position.set(-(v.largura - parede) / 2, 0, zParede);
    grupo.add(paredeEsq);

    const paredeDir = paredeEsq.clone();
    paredeDir.position.x = (v.largura - parede) / 2;
    grupo.add(paredeDir);

    const larguraInternaX = Math.max(0.1, v.largura - 2 * parede);
    const paredeFrente = new THREE.Mesh(
        new THREE.BoxGeometry(larguraInternaX, parede, alturaParede),
        mat.clone()
    );
    paredeFrente.position.set(0, -(v.profundidade - parede) / 2, zParede);
    grupo.add(paredeFrente);

    const paredeTras = paredeFrente.clone();
    paredeTras.position.y = (v.profundidade - parede) / 2;
    grupo.add(paredeTras);

    return grupo;
}

function liberarObjeto(obj) {
    if (!obj) return;
    obj.traverse(node => {
        if (node.geometry) node.geometry.dispose();
        if (node.material) {
            if (Array.isArray(node.material)) node.material.forEach(m => m.dispose());
            else node.material.dispose();
        }
    });
}

function atualizarModelo3D() {
    if (objetoAtual) {
        scene.remove(objetoAtual);
        liberarObjeto(objetoAtual);
    }

    switch (tipoAtual) {
        case "cilindro": objetoAtual = criarCilindro(valores); break;
        case "esfera": objetoAtual = criarEsfera(valores); break;
        case "cone": objetoAtual = criarCone(valores); break;
        case "prisma": objetoAtual = criarPrisma(valores); break;
        case "piramide": objetoAtual = criarPiramide(valores); break;
        case "elipsoide": objetoAtual = criarElipsoide(valores); break;
        case "toroide": objetoAtual = criarToroide(valores); break;
        case "capsula": objetoAtual = criarCapsula(valores); break;
        case "cunha": objetoAtual = criarCunha(valores); break;
        case "placaFuro": objetoAtual = criarPlacaFuro(valores); break;
        case "suporteL": objetoAtual = criarSuporteL(valores); break;
        case "placa4Furos": objetoAtual = criarPlaca4Furos(valores); break;
        case "flangeCircular": objetoAtual = criarFlangeCircular(valores); break;
        case "suporteU": objetoAtual = criarSuporteU(valores); break;
        case "cantoneiraFuros": objetoAtual = criarCantoneiraFuros(valores); break;
        case "caixaTampa": objetoAtual = criarCaixaTampa(valores); break;
        case "caixaArredondada": objetoAtual = criarCaixaArredondada(valores); break;
        case "espacadorHex": objetoAtual = criarEspacadorHex(valores); break;
        case "espacadorQuadrado": objetoAtual = criarEspacadorQuadrado(valores); break;
        case "tubo": objetoAtual = criarTubo(valores); break;
        case "caixa": objetoAtual = criarCaixa(valores); break;
        default: objetoAtual = criarBloco(valores);
    }

    scene.add(objetoAtual);
    atualizarResumo();
    atualizarEstadoExportacaoAposEdicao();
}

// =====================================================
// RESUMO / PARÂMETROS
// =====================================================

function caixaEnvolventePoligonoRegular(lados, diametro) {
    const n = Math.max(3, Math.round(lados));
    const r = diametro / 2;
    const anguloInicial = Math.PI / n;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (let k = 0; k < n; k++) {
        const a = anguloInicial + (2 * Math.PI * k) / n;
        const x = r * Math.cos(a);
        const y = r * Math.sin(a);
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
    }

    return [maxX - minX, maxY - minY];
}

function dimensoesExternas(tipo = tipoAtual, v = valores) {
    switch (tipo) {
        case "cilindro": return [v.diametro, v.diametro, v.altura];
        case "esfera": return [v.diametro, v.diametro, v.diametro];
        case "cone": {
            const d = Math.max(v.diametroBase, v.diametroTopo);
            return [d, d, v.altura];
        }
        case "prisma": {
            const [x, y] = caixaEnvolventePoligonoRegular(v.lados, v.diametro);
            return [x, y, v.altura];
        }
        case "piramide": {
            const [x, y] = caixaEnvolventePoligonoRegular(v.lados, v.diametroBase);
            return [x, y, v.altura];
        }
        case "elipsoide": return [v.diametroX, v.diametroY, v.diametroZ];
        case "toroide": return [v.diametroExterno, v.diametroExterno, v.diametroTubo];
        case "capsula": return [v.diametro, v.diametro, v.altura];
        case "cunha": return [v.largura, v.profundidade, v.altura];
        case "placaFuro": return [v.largura, v.profundidade, v.espessura];
        case "suporteL": return [v.largura, v.profundidade, v.altura];
        case "placa4Furos": return [v.largura, v.profundidade, v.espessura];
        case "flangeCircular": return [v.diametroExterno, v.diametroExterno, v.espessura];
        case "suporteU": return [v.largura, v.profundidade, v.altura];
        case "cantoneiraFuros": return [v.largura, v.profundidade, v.altura];
        case "caixaTampa": return [
            2 * v.largura + v.separacao,
            v.profundidade,
            Math.max(v.altura, v.espessuraTampa + v.alturaEncaixe)
        ];
        case "caixaArredondada": return [v.largura, v.profundidade, v.altura];
        case "espacadorHex": {
            const [x, y] = caixaEnvolventePoligonoRegular(6, v.diametroExterno);
            return [x, y, v.altura];
        }
        case "espacadorQuadrado": return [v.lado, v.lado, v.altura];
        case "tubo": return [v.diametroExterno, v.diametroExterno, v.altura];
        case "caixa": return [v.largura, v.profundidade, v.altura];
        default: return [v.largura, v.profundidade, v.altura];
    }
}

function areaPoligonoRegular(lados, raio) {
    const n = Math.max(3, Math.round(lados));
    return (n / 2) * raio * raio * Math.sin((2 * Math.PI) / n);
}

function volumeMm3() {
    if (tipoAtual === "bloco") {
        return valores.largura * valores.profundidade * valores.altura;
    }
    if (tipoAtual === "cilindro") {
        return Math.PI * Math.pow(valores.diametro / 2, 2) * valores.altura;
    }
    if (tipoAtual === "esfera") {
        const r = valores.diametro / 2;
        return (4 / 3) * Math.PI * r * r * r;
    }
    if (tipoAtual === "cone") {
        const r1 = valores.diametroBase / 2;
        const r2 = valores.diametroTopo / 2;
        return (Math.PI * valores.altura / 3) * (r1 * r1 + r1 * r2 + r2 * r2);
    }
    if (tipoAtual === "prisma") {
        return areaPoligonoRegular(valores.lados, valores.diametro / 2) * valores.altura;
    }
    if (tipoAtual === "piramide") {
        return areaPoligonoRegular(valores.lados, valores.diametroBase / 2) * valores.altura / 3;
    }
    if (tipoAtual === "elipsoide") {
        return (4 / 3) * Math.PI * (valores.diametroX / 2) * (valores.diametroY / 2) * (valores.diametroZ / 2);
    }
    if (tipoAtual === "toroide") {
        const r = valores.diametroTubo / 2;
        const R = valores.diametroExterno / 2 - r;
        return 2 * Math.PI * Math.PI * Math.max(0, R) * r * r;
    }
    if (tipoAtual === "capsula") {
        const r = valores.diametro / 2;
        const corpo = Math.max(0, valores.altura - 2 * r);
        return Math.PI * r * r * corpo + (4 / 3) * Math.PI * r * r * r;
    }
    if (tipoAtual === "cunha") {
        return valores.largura * valores.profundidade * valores.altura / 2;
    }
    if (tipoAtual === "placaFuro") {
        const bruto = valores.largura * valores.profundidade * valores.espessura;
        const furo = Math.PI * Math.pow(valores.diametroFuro / 2, 2) * valores.espessura;
        return Math.max(0, bruto - furo);
    }
    if (tipoAtual === "suporteL") {
        const e = Math.min(valores.espessura, valores.largura, valores.altura);
        return valores.largura * valores.profundidade * e +
            e * valores.profundidade * Math.max(0, valores.altura - e);
    }
    if (tipoAtual === "placa4Furos") {
        const bruto = valores.largura * valores.profundidade * valores.espessura;
        const furos = 4 * Math.PI * Math.pow(valores.diametroFuro / 2, 2) * valores.espessura;
        return Math.max(0, bruto - furos);
    }
    if (tipoAtual === "flangeCircular") {
        const externo = Math.PI * Math.pow(valores.diametroExterno / 2, 2) * valores.espessura;
        const centro = Math.PI * Math.pow(valores.diametroCentral / 2, 2) * valores.espessura;
        const fixacao = Math.round(valores.quantidadeFuros) *
            Math.PI * Math.pow(valores.diametroFuro / 2, 2) * valores.espessura;
        return Math.max(0, externo - centro - fixacao);
    }
    if (tipoAtual === "suporteU") {
        const e = valores.espessura;
        return valores.largura * valores.profundidade * e +
            2 * e * valores.profundidade * Math.max(0, valores.altura - e);
    }
    if (tipoAtual === "cantoneiraFuros") {
        const e = valores.espessura;
        const solido = valores.largura * valores.profundidade * e +
            e * valores.profundidade * Math.max(0, valores.altura - e);
        const furos = 2 * Math.PI * Math.pow(valores.diametroFuro / 2, 2) * e;
        return Math.max(0, solido - furos);
    }
    if (tipoAtual === "caixaTampa") {
        const p = valores.parede;
        const externo = valores.largura * valores.profundidade * valores.altura;
        const interno = Math.max(0, valores.largura - 2 * p) *
            Math.max(0, valores.profundidade - 2 * p) *
            Math.max(0, valores.altura - valores.fundo);
        const corpo = externo - interno;

        const aberturaL = Math.max(0, valores.largura - 2 * p);
        const aberturaP = Math.max(0, valores.profundidade - 2 * p);
        const aroL = Math.max(0, aberturaL - 2 * valores.folga);
        const aroP = Math.max(0, aberturaP - 2 * valores.folga);
        const eAro = Math.min(p, aroL / 2, aroP / 2);
        const areaAro = Math.max(0, aroL * aroP -
            Math.max(0, aroL - 2 * eAro) * Math.max(0, aroP - 2 * eAro));
        const tampa = valores.largura * valores.profundidade * valores.espessuraTampa +
            areaAro * valores.alturaEncaixe;
        return corpo + tampa;
    }
    if (tipoAtual === "caixaArredondada") {
        const r = Math.min(valores.raio, valores.largura / 2, valores.profundidade / 2);
        const areaExterna = valores.largura * valores.profundidade - (4 - Math.PI) * r * r;
        const li = Math.max(0, valores.largura - 2 * valores.parede);
        const pi = Math.max(0, valores.profundidade - 2 * valores.parede);
        const ri = Math.max(0, r - valores.parede);
        const areaInterna = Math.max(0, li * pi - (4 - Math.PI) * ri * ri);
        return areaExterna * valores.fundo +
            Math.max(0, areaExterna - areaInterna) * Math.max(0, valores.altura - valores.fundo);
    }
    if (tipoAtual === "espacadorHex") {
        const area = areaPoligonoRegular(6, valores.diametroExterno / 2);
        const furo = Math.PI * Math.pow(valores.diametroInterno / 2, 2);
        return Math.max(0, area - furo) * valores.altura;
    }
    if (tipoAtual === "espacadorQuadrado") {
        const area = valores.lado * valores.lado - Math.PI * Math.pow(valores.diametroInterno / 2, 2);
        return Math.max(0, area) * valores.altura;
    }
    if (tipoAtual === "tubo") {
        const re = valores.diametroExterno / 2;
        const ri = Math.min(valores.diametroInterno, valores.diametroExterno) / 2;
        return Math.PI * Math.max(0, re * re - ri * ri) * valores.altura;
    }

    const parede = Math.min(valores.parede, valores.largura / 2, valores.profundidade / 2);
    const fundo = Math.min(valores.fundo, valores.altura);
    const externo = valores.largura * valores.profundidade * valores.altura;
    const internoL = Math.max(0, valores.largura - 2 * parede);
    const internoP = Math.max(0, valores.profundidade - 2 * parede);
    const internoH = Math.max(0, valores.altura - fundo);
    return externo - internoL * internoP * internoH;
}

function atualizarResumo() {
    const [x, y, z] = dimensoesExternas();
    dom.nomeModeloResumo.textContent = modelos[tipoAtual].nome;
    dom.dimensoesResumo.textContent = `${fmt(x)} × ${fmt(y)} × ${fmt(z)} mm`;
    dom.volumeResumo.textContent = `${(volumeMm3() / 1000).toFixed(1).replace(".", ",")} cm³`;
    dom.nomeArquivoStl.textContent = nomeArquivoStl(tipoAtual, valores);
}

function normalizarValores() {
    if ((tipoAtual === "prisma" || tipoAtual === "piramide") && Number.isFinite(valores.lados)) {
        valores.lados = Math.max(3, Math.min(12, Math.round(valores.lados)));
        sincronizarControle("lados", valores.lados);
    }

    if (tipoAtual === "tubo" && valores.diametroInterno >= valores.diametroExterno) {
        valores.diametroInterno = Math.max(1, valores.diametroExterno - 0.5);
        sincronizarControle("diametroInterno", valores.diametroInterno);
    }

    if (tipoAtual === "toroide") {
        const maxSecao = Math.max(2, valores.diametroExterno / 2 - 0.5);
        if (valores.diametroTubo > maxSecao) {
            valores.diametroTubo = arredondarPasso(maxSecao, 0.5);
            sincronizarControle("diametroTubo", valores.diametroTubo);
        }
    }

    if (tipoAtual === "capsula" && valores.altura < valores.diametro) {
        valores.altura = valores.diametro;
        sincronizarControle("altura", valores.altura);
    }

    if (tipoAtual === "placaFuro") {
        const maxFuro = Math.max(1, Math.min(valores.largura, valores.profundidade) - 2);
        if (valores.diametroFuro > maxFuro) {
            valores.diametroFuro = arredondarPasso(maxFuro, 0.5);
            sincronizarControle("diametroFuro", valores.diametroFuro);
        }
    }

    if (tipoAtual === "suporteL") {
        const maxEspessura = Math.max(1, Math.min(valores.largura, valores.altura) - 0.5);
        if (valores.espessura > maxEspessura) {
            valores.espessura = arredondarPasso(maxEspessura, 0.5);
            sincronizarControle("espessura", valores.espessura);
        }
    }

    if (tipoAtual === "placa4Furos") {
        const maxFuro = Math.max(1, Math.min(valores.largura, valores.profundidade) / 3);
        if (valores.diametroFuro > maxFuro) {
            valores.diametroFuro = arredondarPasso(maxFuro, 0.5);
            sincronizarControle("diametroFuro", valores.diametroFuro);
        }

        const minMargem = valores.diametroFuro / 2 + 1;
        const maxMargem = Math.max(minMargem, Math.min(valores.largura, valores.profundidade) / 2 - valores.diametroFuro / 2 - 1);
        const novaMargem = Math.min(maxMargem, Math.max(minMargem, valores.margem));
        if (Math.abs(novaMargem - valores.margem) > 1e-9) {
            valores.margem = arredondarPasso(novaMargem, 0.5);
            sincronizarControle("margem", valores.margem);
        }
    }

    if (tipoAtual === "flangeCircular") {
        valores.quantidadeFuros = Math.max(3, Math.min(12, Math.round(valores.quantidadeFuros)));
        sincronizarControle("quantidadeFuros", valores.quantidadeFuros);

        const maxCentral = Math.max(1, valores.diametroExterno - 8);
        if (valores.diametroCentral > maxCentral) {
            valores.diametroCentral = arredondarPasso(maxCentral, 0.5);
            sincronizarControle("diametroCentral", valores.diametroCentral);
        }

        const maxFuro = Math.max(1, (valores.diametroExterno - valores.diametroCentral) / 4);
        if (valores.diametroFuro > maxFuro) {
            valores.diametroFuro = arredondarPasso(maxFuro, 0.5);
            sincronizarControle("diametroFuro", valores.diametroFuro);
        }

        const minPcd = valores.diametroCentral + valores.diametroFuro + 2;
        const maxPcd = Math.max(minPcd, valores.diametroExterno - valores.diametroFuro - 2);
        const pcd = Math.min(maxPcd, Math.max(minPcd, valores.diametroCirculo));
        if (Math.abs(pcd - valores.diametroCirculo) > 1e-9) {
            valores.diametroCirculo = arredondarPasso(pcd, 1);
            sincronizarControle("diametroCirculo", valores.diametroCirculo);
        }
    }

    if (tipoAtual === "suporteU") {
        const maxE = Math.max(1, Math.min(valores.largura / 2 - 0.5, valores.altura - 0.5));
        if (valores.espessura > maxE) {
            valores.espessura = arredondarPasso(maxE, 0.5);
            sincronizarControle("espessura", valores.espessura);
        }
    }

    if (tipoAtual === "cantoneiraFuros") {
        const maxE = Math.max(2, Math.min(valores.largura - 4, valores.altura - 4));
        if (valores.espessura > maxE) {
            valores.espessura = arredondarPasso(maxE, 0.5);
            sincronizarControle("espessura", valores.espessura);
        }

        const maxFuro = Math.max(2, Math.min(
            valores.profundidade - 4,
            valores.largura - valores.espessura - 4,
            valores.altura - valores.espessura - 4
        ));
        if (valores.diametroFuro > maxFuro) {
            valores.diametroFuro = arredondarPasso(maxFuro, 0.5);
            sincronizarControle("diametroFuro", valores.diametroFuro);
        }
    }

    if (tipoAtual === "caixaTampa") {
        const maxParede = Math.max(1, Math.min(valores.largura, valores.profundidade) / 4);
        if (valores.parede > maxParede) {
            valores.parede = arredondarPasso(maxParede, 0.2);
            sincronizarControle("parede", valores.parede);
        }

        const maxFundo = Math.max(1, valores.altura - 1);
        if (valores.fundo > maxFundo) {
            valores.fundo = arredondarPasso(maxFundo, 0.2);
            sincronizarControle("fundo", valores.fundo);
        }

        const aberturaMin = Math.min(
            valores.largura - 2 * valores.parede,
            valores.profundidade - 2 * valores.parede
        );
        const maxFolga = Math.max(0.1, aberturaMin / 4);
        if (valores.folga > maxFolga) {
            valores.folga = Math.round(maxFolga * 20) / 20;
            sincronizarControle("folga", valores.folga);
        }
    }

    if (tipoAtual === "caixaArredondada") {
        const maxParede = Math.max(1, Math.min(valores.largura, valores.profundidade) / 4);
        if (valores.parede > maxParede) {
            valores.parede = arredondarPasso(maxParede, 0.2);
            sincronizarControle("parede", valores.parede);
        }

        const maxFundo = Math.max(1, valores.altura - 1);
        if (valores.fundo > maxFundo) {
            valores.fundo = arredondarPasso(maxFundo, 0.2);
            sincronizarControle("fundo", valores.fundo);
        }

        const maxRaio = Math.max(1, Math.min(valores.largura, valores.profundidade) / 2 - 0.5);
        if (valores.raio > maxRaio) {
            valores.raio = arredondarPasso(maxRaio, 1);
            sincronizarControle("raio", valores.raio);
        }
    }

    if (tipoAtual === "espacadorHex" && valores.diametroInterno >= valores.diametroExterno * 0.8) {
        valores.diametroInterno = arredondarPasso(Math.max(1, valores.diametroExterno * 0.7), 0.5);
        sincronizarControle("diametroInterno", valores.diametroInterno);
    }

    if (tipoAtual === "espacadorQuadrado" && valores.diametroInterno >= valores.lado - 1) {
        valores.diametroInterno = arredondarPasso(Math.max(1, valores.lado - 2), 0.5);
        sincronizarControle("diametroInterno", valores.diametroInterno);
    }

    if (tipoAtual === "caixa") {
        const maxParede = Math.max(0.8, Math.min(valores.largura, valores.profundidade) / 2 - 0.5);
        if (valores.parede > maxParede) {
            valores.parede = arredondarPasso(maxParede, 0.2);
            sincronizarControle("parede", valores.parede);
        }

        const maxFundo = Math.max(0.8, valores.altura - 0.5);
        if (valores.fundo > maxFundo) {
            valores.fundo = arredondarPasso(maxFundo, 0.2);
            sincronizarControle("fundo", valores.fundo);
        }
    }
}

function arredondarPasso(valor, passo) {
    return Math.round(Math.floor(valor / passo) * passo * 1000) / 1000;
}

function sincronizarControle(id, valor) {
    const slider = dom.parametros.querySelector(`[data-slider="${id}"]`);
    const numero = dom.parametros.querySelector(`[data-number="${id}"]`);
    if (slider) slider.value = valor;
    if (numero) numero.value = valor;
}

function montarParametros(restaurar = true) {
    const modelo = modelos[tipoAtual];
    dom.descricaoModelo.textContent = modelo.descricao;

    if (restaurar) {
        valores = Object.fromEntries(modelo.parametros.map(p => [p.id, p.valor]));
    }

    dom.parametros.innerHTML = modelo.parametros.map(p => `
        <div class="parametro">
            <div class="parametro-topo">
                <div class="parametro-nome">
                    <label class="parametro-label" for="numero-${p.id}">${p.nome}</label>
                    <small>${p.ajuda}</small>
                </div>
                <div class="parametro-campo">
                    <input
                        id="numero-${p.id}"
                        data-number="${p.id}"
                        type="number"
                        min="${p.min}"
                        max="${p.max}"
                        step="${p.step}"
                        value="${valores[p.id]}"
                    >
                    <span class="parametro-unidade">${p.unidade || "mm"}</span>
                </div>
            </div>
            <input
                data-slider="${p.id}"
                type="range"
                min="${p.min}"
                max="${p.max}"
                step="${p.step}"
                value="${valores[p.id]}"
                aria-label="${p.nome}"
            >
        </div>
    `).join("");

    dom.parametros.querySelectorAll("input").forEach(input => {
        input.addEventListener("input", event => {
            const id = event.target.dataset.slider || event.target.dataset.number;
            const parametro = modelo.parametros.find(p => p.id === id);
            if (!parametro) return;

            let valor = Number(event.target.value);
            if (!Number.isFinite(valor)) return;
            valor = Math.min(parametro.max, Math.max(parametro.min, valor));
            valores[id] = valor;

            sincronizarControle(id, valor);
            normalizarValores();
            atualizarModelo3D();
        });
    });

    invalidarStl("Ainda não gerado");
    atualizarModelo3D();
    enquadrarCamera();
}

// =====================================================
// OPENSCAD SOMENTE NA EXPORTAÇÃO
// =====================================================

function gerarScad(tipo, v) {
    const cabecalho = `// Gerador Paramétrico 3D - NuRIA\n// Versão ${VERSAO}\n// STL gerado sob demanda\n\n$fn = 96;\n\n`;

    if (tipo === "bloco") {
        return cabecalho +
`largura = ${num(v.largura)};\nprofundidade = ${num(v.profundidade)};\naltura = ${num(v.altura)};\n\ncube([largura, profundidade, altura], center=false);\n`;
    }

    if (tipo === "cilindro") {
        return cabecalho +
`diametro = ${num(v.diametro)};\naltura = ${num(v.altura)};\n\ncylinder(h=altura, d=diametro, center=false);\n`;
    }

    if (tipo === "esfera") {
        return cabecalho +
`diametro = ${num(v.diametro)};\nraio = diametro / 2;\n\ntranslate([0, 0, raio])\n    sphere(d=diametro);\n`;
    }

    if (tipo === "cone") {
        return cabecalho +
`diametro_base = ${num(v.diametroBase)};\ndiametro_topo = ${num(v.diametroTopo)};\naltura = ${num(v.altura)};\n\ncylinder(h=altura, d1=diametro_base, d2=diametro_topo, center=false);\n`;
    }

    if (tipo === "prisma") {
        const lados = Math.max(3, Math.round(v.lados));
        return cabecalho +
`lados = ${lados};\ndiametro = ${num(v.diametro)};\naltura = ${num(v.altura)};\n\nrotate([0, 0, 180/lados])\n    cylinder(h=altura, d=diametro, $fn=lados, center=false);\n`;
    }

    if (tipo === "piramide") {
        const lados = Math.max(3, Math.round(v.lados));
        return cabecalho +
`lados = ${lados};\ndiametro_base = ${num(v.diametroBase)};\naltura = ${num(v.altura)};\n\nrotate([0, 0, 180/lados])\n    cylinder(h=altura, d1=diametro_base, d2=0, $fn=lados, center=false);\n`;
    }

    if (tipo === "elipsoide") {
        return cabecalho +
`diametro_x = ${num(v.diametroX)};
diametro_y = ${num(v.diametroY)};
diametro_z = ${num(v.diametroZ)};

translate([0, 0, diametro_z/2])
    scale([diametro_x, diametro_y, diametro_z])
        sphere(d=1);
`;
    }

    if (tipo === "toroide") {
        return cabecalho +
`diametro_externo = ${num(v.diametroExterno)};
diametro_secao = ${num(v.diametroTubo)};
raio_secao = diametro_secao / 2;
raio_maior = diametro_externo / 2 - raio_secao;

translate([0, 0, raio_secao])
    rotate_extrude(convexity=10)
        translate([raio_maior, 0, 0])
            circle(d=diametro_secao);
`;
    }

    if (tipo === "capsula") {
        return cabecalho +
`diametro = ${num(v.diametro)};
altura = ${num(v.altura)};
raio = diametro / 2;

hull() {
    translate([0, 0, raio])
        sphere(d=diametro);
    translate([0, 0, altura - raio])
        sphere(d=diametro);
}
`;
    }

    if (tipo === "cunha") {
        return cabecalho +
`comprimento = ${num(v.largura)};
profundidade = ${num(v.profundidade)};
altura = ${num(v.altura)};

translate([-comprimento/2, -profundidade/2, 0])
polyhedron(
    points=[
        [0, 0, 0],
        [comprimento, 0, 0],
        [comprimento, profundidade, 0],
        [0, profundidade, 0],
        [0, 0, altura],
        [0, profundidade, altura]
    ],
    faces=[
        [0, 3, 2, 1],
        [0, 1, 4],
        [3, 5, 2],
        [0, 4, 5, 3],
        [1, 2, 5, 4]
    ],
    convexity=10
);
`;
    }

    if (tipo === "placaFuro") {
        return cabecalho +
`largura = ${num(v.largura)};
profundidade = ${num(v.profundidade)};
espessura = ${num(v.espessura)};
diametro_furo = ${num(v.diametroFuro)};

difference() {
    translate([-largura/2, -profundidade/2, 0])
        cube([largura, profundidade, espessura], center=false);
    translate([0, 0, -0.1])
        cylinder(h=espessura + 0.2, d=diametro_furo, center=false);
}
`;
    }

    if (tipo === "suporteL") {
        return cabecalho +
`largura = ${num(v.largura)};
profundidade = ${num(v.profundidade)};
altura = ${num(v.altura)};
espessura = ${num(v.espessura)};

union() {
    translate([-largura/2, -profundidade/2, 0])
        cube([largura, profundidade, espessura], center=false);

    // A aba vertical sobrepõe a base na região do canto para produzir
    // um único sólido robusto no STL.
    translate([-largura/2, -profundidade/2, 0])
        cube([espessura, profundidade, altura], center=false);
}
`;
    }

    if (tipo === "placa4Furos") {
        return cabecalho +
`largura = ${num(v.largura)};
profundidade = ${num(v.profundidade)};
espessura = ${num(v.espessura)};
diametro_furo = ${num(v.diametroFuro)};
margem = ${num(v.margem)};

difference() {
    translate([-largura/2, -profundidade/2, 0])
        cube([largura, profundidade, espessura], center=false);

    for (x = [-largura/2 + margem, largura/2 - margem])
        for (y = [-profundidade/2 + margem, profundidade/2 - margem])
            translate([x, y, -0.1])
                cylinder(h=espessura + 0.2, d=diametro_furo, center=false);
}
`;
    }

    if (tipo === "flangeCircular") {
        const quantidade = Math.max(3, Math.round(v.quantidadeFuros));
        return cabecalho +
`diametro_externo = ${num(v.diametroExterno)};
espessura = ${num(v.espessura)};
diametro_central = ${num(v.diametroCentral)};
quantidade_furos = ${quantidade};
diametro_furo = ${num(v.diametroFuro)};
pcd = ${num(v.diametroCirculo)};

difference() {
    cylinder(h=espessura, d=diametro_externo, center=false);

    translate([0, 0, -0.1])
        cylinder(h=espessura + 0.2, d=diametro_central, center=false);

    for (i = [0:quantidade_furos-1]) {
        ang = 360 * i / quantidade_furos;
        translate([(pcd/2)*cos(ang), (pcd/2)*sin(ang), -0.1])
            cylinder(h=espessura + 0.2, d=diametro_furo, center=false);
    }
}
`;
    }

    if (tipo === "suporteU") {
        return cabecalho +
`largura = ${num(v.largura)};
profundidade = ${num(v.profundidade)};
altura = ${num(v.altura)};
espessura = ${num(v.espessura)};

union() {
    translate([-largura/2, -profundidade/2, 0])
        cube([largura, profundidade, espessura], center=false);

    translate([-largura/2, -profundidade/2, 0])
        cube([espessura, profundidade, altura], center=false);

    translate([largura/2 - espessura, -profundidade/2, 0])
        cube([espessura, profundidade, altura], center=false);
}
`;
    }

    if (tipo === "cantoneiraFuros") {
        return cabecalho +
`largura = ${num(v.largura)};
profundidade = ${num(v.profundidade)};
altura = ${num(v.altura)};
espessura = ${num(v.espessura)};
diametro_furo = ${num(v.diametroFuro)};

difference() {
    union() {
        translate([-largura/2, -profundidade/2, 0])
            cube([largura, profundidade, espessura], center=false);

        translate([-largura/2, -profundidade/2, 0])
            cube([espessura, profundidade, altura], center=false);
    }

    // Furo na base.
    translate([espessura/2, 0, -0.1])
        cylinder(h=espessura + 0.2, d=diametro_furo, center=false);

    // Furo perpendicular à aba vertical.
    translate([-largura/2 - 0.1, 0, (altura + espessura)/2])
        rotate([0, 90, 0])
            cylinder(h=espessura + 0.2, d=diametro_furo, center=false);
}
`;
    }

    if (tipo === "caixaTampa") {
        return cabecalho +
`largura = ${num(v.largura)};
profundidade = ${num(v.profundidade)};
altura = ${num(v.altura)};
parede = ${num(v.parede)};
fundo = ${num(v.fundo)};
espessura_tampa = ${num(v.espessuraTampa)};
altura_encaixe = ${num(v.alturaEncaixe)};
folga = ${num(v.folga)};
separacao = ${num(v.separacao)};

abertura_l = largura - 2*parede;
abertura_p = profundidade - 2*parede;
aro_l = abertura_l - 2*folga;
aro_p = abertura_p - 2*folga;
espessura_aro = min(parede, min(aro_l/2 - 0.1, aro_p/2 - 0.1));

module corpo_caixa() {
    difference() {
        cube([largura, profundidade, altura], center=false);
        translate([parede, parede, fundo])
            cube([largura - 2*parede, profundidade - 2*parede, altura - fundo + 0.1], center=false);
    }
}

module tampa() {
    union() {
        cube([largura, profundidade, espessura_tampa], center=false);

        translate([(largura-aro_l)/2, (profundidade-aro_p)/2, espessura_tampa])
        difference() {
            cube([aro_l, aro_p, altura_encaixe], center=false);
            translate([espessura_aro, espessura_aro, -0.1])
                cube([
                    aro_l - 2*espessura_aro,
                    aro_p - 2*espessura_aro,
                    altura_encaixe + 0.2
                ], center=false);
        }
    }
}

// Duas peças sobre o plano de impressão, separadas no eixo X.
translate([-largura - separacao/2, -profundidade/2, 0])
    corpo_caixa();

translate([separacao/2, -profundidade/2, 0])
    tampa();
`;
    }

    if (tipo === "caixaArredondada") {
        return cabecalho +
`largura = ${num(v.largura)};
profundidade = ${num(v.profundidade)};
altura = ${num(v.altura)};
parede = ${num(v.parede)};
fundo = ${num(v.fundo)};
raio = ${num(v.raio)};

module retangulo_arredondado(w, d, r) {
    rr = min(r, min(w, d)/2);
    if (rr <= 0)
        square([w, d], center=true);
    else
        offset(r=rr)
            square([w - 2*rr, d - 2*rr], center=true);
}

interno_l = largura - 2*parede;
interno_p = profundidade - 2*parede;
raio_interno = max(0, raio - parede);

difference() {
    linear_extrude(height=altura)
        retangulo_arredondado(largura, profundidade, raio);

    translate([0, 0, fundo])
        linear_extrude(height=altura - fundo + 0.1)
            retangulo_arredondado(interno_l, interno_p, raio_interno);
}
`;
    }

    if (tipo === "espacadorHex") {
        return cabecalho +
`diametro_externo = ${num(v.diametroExterno)};
diametro_interno = ${num(v.diametroInterno)};
altura = ${num(v.altura)};

difference() {
    rotate([0, 0, 30])
        cylinder(h=altura, d=diametro_externo, $fn=6, center=false);

    translate([0, 0, -0.1])
        cylinder(h=altura + 0.2, d=diametro_interno, center=false);
}
`;
    }

    if (tipo === "espacadorQuadrado") {
        return cabecalho +
`lado = ${num(v.lado)};
diametro_interno = ${num(v.diametroInterno)};
altura = ${num(v.altura)};

difference() {
    translate([-lado/2, -lado/2, 0])
        cube([lado, lado, altura], center=false);

    translate([0, 0, -0.1])
        cylinder(h=altura + 0.2, d=diametro_interno, center=false);
}
`;
    }

    if (tipo === "tubo") {
        return cabecalho +
`diametro_externo = ${num(v.diametroExterno)};\ndiametro_interno = ${num(v.diametroInterno)};\naltura = ${num(v.altura)};\n\ndifference() {\n    cylinder(h=altura, d=diametro_externo, center=false);\n    translate([0, 0, -0.1])\n        cylinder(h=altura + 0.2, d=diametro_interno, center=false);\n}\n`;
    }

    return cabecalho +
`largura = ${num(v.largura)};\nprofundidade = ${num(v.profundidade)};\naltura = ${num(v.altura)};\nparede = ${num(v.parede)};\nfundo = ${num(v.fundo)};\n\ndifference() {\n    cube([largura, profundidade, altura], center=false);\n    translate([parede, parede, fundo])\n        cube([largura - 2*parede, profundidade - 2*parede, altura - fundo + 0.1], center=false);\n}\n`;
}

function encerrarWorkerOpenSCAD() {
    if (workerOpenSCAD) {
        workerOpenSCAD.terminate();
        workerOpenSCAD = null;
    }

    // Uma instância nova do OpenSCAD será criada na próxima exportação.
    // Isso evita reutilizar callMain() em um runtime Emscripten já finalizado.
    workerPronto = false;
}

function obterWorker() {
    if (workerOpenSCAD) return workerOpenSCAD;

    workerOpenSCAD = new Worker("openscad-worker.js?v=0.6.0", { type: "module" });

    workerOpenSCAD.addEventListener("message", tratarMensagemWorker);
    workerOpenSCAD.addEventListener("error", event => {
        geracaoEmAndamento = false;
        dom.gerarStl.disabled = false;
        definirStatus("Erro no motor STL", "erro");
        dom.statusStl.textContent = "Falha ao carregar OpenSCAD";
        dom.validacaoStl.textContent = event.message || "Erro inesperado no worker.";
        encerrarWorkerOpenSCAD();
    });

    return workerOpenSCAD;
}

function tratarMensagemWorker(event) {
    const dados = event.data || {};

    if (dados.type === "engine-status") {
        if (dados.status === "loading") {
            workerPronto = false;
            definirStatus("Carregando exportador STL...", "carregando");
            dom.statusStl.textContent = "Carregando OpenSCAD...";
        }
        else if (dados.status === "ready") {
            workerPronto = true;
            definirStatus("Exportador pronto", "ok");
        }
        return;
    }

    if (!solicitacaoAtual || dados.id !== solicitacaoAtual.id) return;

    if (dados.type === "render-status") {
        definirStatus("Gerando STL...", "carregando");
        dom.statusStl.textContent = "Calculando geometria...";
        return;
    }

    if (dados.type === "render-error") {
        geracaoEmAndamento = false;
        dom.gerarStl.disabled = false;
        dom.baixarStl.disabled = true;
        stlAtual = null;
        assinaturaStlAtual = "";
        definirStatus("Erro ao gerar STL", "erro");
        dom.statusStl.textContent = "Falha na geração";
        dom.validacaoStl.textContent = dados.error || "O OpenSCAD não produziu um arquivo STL.";
        solicitacaoAtual = null;
        encerrarWorkerOpenSCAD();
        return;
    }

    if (dados.type === "render-result") {
        finalizarGeracaoStl(dados);
        encerrarWorkerOpenSCAD();
    }
}

function solicitarGeracaoStl() {
    if (geracaoEmAndamento) return;

    const snapshotTipo = tipoAtual;
    const snapshotValores = { ...valores };
    const assinatura = criarAssinatura(snapshotTipo, snapshotValores);
    const id = ++contadorGeracoes;

    solicitacaoAtual = {
        id,
        tipo: snapshotTipo,
        valores: snapshotValores,
        assinatura,
        nome: nomeArquivoStl(snapshotTipo, snapshotValores)
    };

    geracaoEmAndamento = true;
    stlAtual = null;
    assinaturaStlAtual = "";
    dom.gerarStl.disabled = true;
    dom.baixarStl.disabled = true;
    dom.statusStl.textContent = workerPronto ? "Iniciando geração..." : "Carregando OpenSCAD...";
    dom.validacaoStl.textContent = "—";
    definirStatus(workerPronto ? "Gerando STL..." : "Carregando exportador STL...", "carregando");

    const worker = obterWorker();
    worker.postMessage({
        type: "generate-stl",
        id,
        code: gerarScad(snapshotTipo, snapshotValores)
    });
}

function finalizarGeracaoStl(dados) {
    geracaoEmAndamento = false;
    dom.gerarStl.disabled = false;

    const req = solicitacaoAtual;
    solicitacaoAtual = null;
    if (!req) return;

    const assinaturaAtual = criarAssinatura(tipoAtual, valores);
    if (assinaturaAtual !== req.assinatura) {
        invalidarStl("Modelo alterado após iniciar a geração");
        definirStatus("Modelo alterado", "carregando");
        dom.validacaoStl.textContent = "O STL calculado corresponde a valores anteriores. Gere novamente.";
        return;
    }

    try {
        const analise = analisarStlAscii(String(dados.stl || ""));
        const esperado = dimensoesExternas(req.tipo, req.valores);
        validarDimensoesStl(analise.dimensoes, esperado);

        stlAtual = String(dados.stl);
        assinaturaStlAtual = req.assinatura;
        nomeStlAtual = req.nome;
        dom.baixarStl.disabled = false;
        dom.statusStl.textContent = `Pronto · ${formatarTempo(dados.tempoMs)}`;
        dom.validacaoStl.textContent = `${analise.dimensoes.map(fmt).join(" × ")} mm · ${analise.triangulos.toLocaleString("pt-BR")} triângulos`;
        definirStatus("STL pronto", "ok");
    }
    catch (erro) {
        stlAtual = null;
        assinaturaStlAtual = "";
        dom.baixarStl.disabled = true;
        dom.statusStl.textContent = "STL rejeitado pela validação";
        dom.validacaoStl.textContent = erro.message;
        definirStatus("Erro na validação", "erro");
    }
}

function analisarStlAscii(texto) {
    const rx = /\bvertex\s+([-+0-9.eE]+)\s+([-+0-9.eE]+)\s+([-+0-9.eE]+)/g;
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    let vertices = 0;
    let match;

    while ((match = rx.exec(texto)) !== null) {
        const p = [Number(match[1]), Number(match[2]), Number(match[3])];
        if (!p.every(Number.isFinite)) continue;
        vertices++;
        for (let i = 0; i < 3; i++) {
            min[i] = Math.min(min[i], p[i]);
            max[i] = Math.max(max[i], p[i]);
        }
    }

    if (vertices < 3) {
        throw new Error("O arquivo retornado não contém vértices STL válidos.");
    }

    const triangulos = (texto.match(/\bfacet\s+normal\b/gi) || []).length;
    if (triangulos < 1) {
        throw new Error("O arquivo retornado não contém faces STL válidas.");
    }

    return {
        dimensoes: max.map((v, i) => Math.abs(v - min[i])),
        triangulos
    };
}

function validarDimensoesStl(obtidas, esperadas) {
    for (let i = 0; i < 3; i++) {
        const tolerancia = Math.max(0.15, Math.abs(esperadas[i]) * 0.005);
        if (Math.abs(obtidas[i] - esperadas[i]) > tolerancia) {
            throw new Error(
                `Dimensão STL inesperada: ${obtidas.map(fmt).join(" × ")} mm; esperado ${esperadas.map(fmt).join(" × ")} mm.`
            );
        }
    }
}

function atualizarEstadoExportacaoAposEdicao() {
    dom.nomeArquivoStl.textContent = nomeArquivoStl(tipoAtual, valores);

    if (geracaoEmAndamento) {
        dom.baixarStl.disabled = true;
        return;
    }

    const atual = criarAssinatura(tipoAtual, valores);
    if (stlAtual && assinaturaStlAtual === atual) {
        dom.baixarStl.disabled = false;
        return;
    }

    if (stlAtual || assinaturaStlAtual) {
        invalidarStl("Parâmetros alterados — gere novamente");
    }
}

function invalidarStl(mensagem = "Ainda não gerado") {
    stlAtual = null;
    assinaturaStlAtual = "";
    nomeStlAtual = "";
    dom.baixarStl.disabled = true;
    dom.statusStl.textContent = mensagem;
    dom.validacaoStl.textContent = "—";
}

function baixarStlAtual() {
    if (!stlAtual) return;
    if (criarAssinatura(tipoAtual, valores) !== assinaturaStlAtual) {
        invalidarStl("Parâmetros alterados — gere novamente");
        return;
    }

    const blob = new Blob([stlAtual], { type: "model/stl" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = nomeStlAtual || nomeArquivoStl(tipoAtual, valores);
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    definirStatus("STL baixado", "ok");
    setTimeout(() => {
        if (stlAtual) definirStatus("STL pronto", "ok");
    }, 1500);
}

// =====================================================
// UTILITÁRIOS
// =====================================================

function fmt(v) {
    const n = Math.round(Number(v) * 100) / 100;
    return Number.isInteger(n) ? String(n) : String(n).replace(".", ",");
}

function num(v) {
    const n = Math.round(Number(v) * 1000) / 1000;
    return Number.isInteger(n) ? String(n) : String(n);
}

function slugNumero(v) {
    return num(v).replace(".", "p");
}

function criarAssinatura(tipo, v) {
    const ordenado = Object.keys(v).sort().map(k => `${k}:${num(v[k])}`).join("|");
    return `${tipo}|${ordenado}`;
}

function nomeArquivoStl(tipo, v) {
    if (tipo === "bloco") {
        return `bloco_${slugNumero(v.largura)}x${slugNumero(v.profundidade)}x${slugNumero(v.altura)}mm.stl`;
    }
    if (tipo === "cilindro") {
        return `cilindro_d${slugNumero(v.diametro)}_h${slugNumero(v.altura)}mm.stl`;
    }
    if (tipo === "esfera") {
        return `esfera_d${slugNumero(v.diametro)}mm.stl`;
    }
    if (tipo === "cone") {
        return `cone_db${slugNumero(v.diametroBase)}_dt${slugNumero(v.diametroTopo)}_h${slugNumero(v.altura)}mm.stl`;
    }
    if (tipo === "prisma") {
        return `prisma_${Math.round(v.lados)}l_d${slugNumero(v.diametro)}_h${slugNumero(v.altura)}mm.stl`;
    }
    if (tipo === "piramide") {
        return `piramide_${Math.round(v.lados)}l_d${slugNumero(v.diametroBase)}_h${slugNumero(v.altura)}mm.stl`;
    }
    if (tipo === "elipsoide") {
        return `elipsoide_${slugNumero(v.diametroX)}x${slugNumero(v.diametroY)}x${slugNumero(v.diametroZ)}mm.stl`;
    }
    if (tipo === "toroide") {
        return `toroide_de${slugNumero(v.diametroExterno)}_sec${slugNumero(v.diametroTubo)}mm.stl`;
    }
    if (tipo === "capsula") {
        return `capsula_d${slugNumero(v.diametro)}_h${slugNumero(v.altura)}mm.stl`;
    }
    if (tipo === "cunha") {
        return `cunha_${slugNumero(v.largura)}x${slugNumero(v.profundidade)}x${slugNumero(v.altura)}mm.stl`;
    }
    if (tipo === "placaFuro") {
        return `placa_${slugNumero(v.largura)}x${slugNumero(v.profundidade)}x${slugNumero(v.espessura)}_furo${slugNumero(v.diametroFuro)}mm.stl`;
    }
    if (tipo === "suporteL") {
        return `suporteL_${slugNumero(v.largura)}x${slugNumero(v.profundidade)}x${slugNumero(v.altura)}_e${slugNumero(v.espessura)}mm.stl`;
    }
    if (tipo === "placa4Furos") {
        return `placa4furos_${slugNumero(v.largura)}x${slugNumero(v.profundidade)}x${slugNumero(v.espessura)}_d${slugNumero(v.diametroFuro)}mm.stl`;
    }
    if (tipo === "flangeCircular") {
        return `flange_de${slugNumero(v.diametroExterno)}_dc${slugNumero(v.diametroCentral)}_${Math.round(v.quantidadeFuros)}furos.stl`;
    }
    if (tipo === "suporteU") {
        return `suporteU_${slugNumero(v.largura)}x${slugNumero(v.profundidade)}x${slugNumero(v.altura)}_e${slugNumero(v.espessura)}mm.stl`;
    }
    if (tipo === "cantoneiraFuros") {
        return `cantoneira_furos_${slugNumero(v.largura)}x${slugNumero(v.profundidade)}x${slugNumero(v.altura)}_d${slugNumero(v.diametroFuro)}mm.stl`;
    }
    if (tipo === "caixaTampa") {
        return `caixa_tampa_${slugNumero(v.largura)}x${slugNumero(v.profundidade)}x${slugNumero(v.altura)}_folga${slugNumero(v.folga)}mm.stl`;
    }
    if (tipo === "caixaArredondada") {
        return `caixa_arredondada_${slugNumero(v.largura)}x${slugNumero(v.profundidade)}x${slugNumero(v.altura)}_r${slugNumero(v.raio)}mm.stl`;
    }
    if (tipo === "espacadorHex") {
        return `espacador_hex_de${slugNumero(v.diametroExterno)}_di${slugNumero(v.diametroInterno)}_h${slugNumero(v.altura)}mm.stl`;
    }
    if (tipo === "espacadorQuadrado") {
        return `espacador_quadrado_${slugNumero(v.lado)}_di${slugNumero(v.diametroInterno)}_h${slugNumero(v.altura)}mm.stl`;
    }
    if (tipo === "tubo") {
        return `bucha_de${slugNumero(v.diametroExterno)}_di${slugNumero(v.diametroInterno)}_h${slugNumero(v.altura)}mm.stl`;
    }
    return `caixa_${slugNumero(v.largura)}x${slugNumero(v.profundidade)}x${slugNumero(v.altura)}_p${slugNumero(v.parede)}_f${slugNumero(v.fundo)}mm.stl`;
}

function formatarTempo(ms) {
    if (!Number.isFinite(ms) || ms <= 0) return "tempo não informado";
    if (ms < 1000) return `${Math.round(ms)} ms`;
    return `${(ms / 1000).toFixed(1).replace(".", ",")} s`;
}

function definirStatus(texto, classe = "ok") {
    dom.statusApp.textContent = texto;
    dom.statusApp.classList.remove("ok", "carregando", "erro");
    dom.statusApp.classList.add(classe);
}

function enquadrarCamera() {
    if (!objetoAtual) return;

    const box = new THREE.Box3().setFromObject(objetoAtual);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z, 10);
    const dist = maxDim * 2.45;

    controls.target.copy(center);
    camera.position.set(center.x + dist * 0.75, center.y - dist, center.z + dist * 0.72);
    camera.near = Math.max(0.01, dist / 500);
    camera.far = Math.max(1000, dist * 20);
    camera.updateProjectionMatrix();
    controls.update();
}

function resizeRenderer() {
    const rect = dom.viewport.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
}

function animar() {
    controls.update();
    renderer.render(scene, camera);
    requestAnimationFrame(animar);
}

// =====================================================
// EVENTOS / INICIALIZAÇÃO
// =====================================================

dom.tipoModelo.addEventListener("change", () => {
    tipoAtual = dom.tipoModelo.value;
    montarParametros(true);
});

dom.restaurarPadrao.addEventListener("click", () => montarParametros(true));
dom.resetCamera.addEventListener("click", enquadrarCamera);
dom.gerarStl.addEventListener("click", solicitarGeracaoStl);
dom.baixarStl.addEventListener("click", baixarStlAtual);

const resizeObserver = new ResizeObserver(resizeRenderer);
resizeObserver.observe(dom.viewport);
window.addEventListener("resize", resizeRenderer);

dom.versaoApp.textContent = `v${VERSAO}`;
dom.tipoModelo.value = tipoAtual;
montarParametros(true);
resizeRenderer();
animar();

// Alguns navegadores restauram o valor de <select> ao voltar/recarregar a página.
// Se isso ocorrer, sincroniza também a geometria para nunca exibir, por exemplo,
// "Caixa aberta" no seletor enquanto a prévia ainda mostra um bloco.
window.addEventListener("pageshow", () => {
    const tipoSelecionado = modelos[dom.tipoModelo.value] ? dom.tipoModelo.value : "bloco";
    if (tipoSelecionado !== tipoAtual) {
        tipoAtual = tipoSelecionado;
        montarParametros(true);
    }
});
