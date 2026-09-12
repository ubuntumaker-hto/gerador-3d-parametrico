import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const VERSAO = "0.4.2";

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

    workerOpenSCAD = new Worker("openscad-worker.js?v=0.4.2", { type: "module" });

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
