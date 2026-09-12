import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const VERSAO = "0.1.0";

const modelos = {
    bloco: {
        nome: "Bloco",
        descricao: "Paralelepípedo maciço. Útil para bases, calços, apoios e peças simples.",
        parametros: [
            { id: "largura", nome: "Largura", ajuda: "Eixo X", min: 5, max: 200, step: 1, valor: 40 },
            { id: "profundidade", nome: "Profundidade", ajuda: "Eixo Y", min: 5, max: 200, step: 1, valor: 30 },
            { id: "altura", nome: "Altura", ajuda: "Eixo Z", min: 1, max: 100, step: 1, valor: 10 }
        ]
    },
    cilindro: {
        nome: "Cilindro",
        descricao: "Cilindro maciço para pinos, bases circulares, rodas simples e espaçadores sem furo.",
        parametros: [
            { id: "diametro", nome: "Diâmetro", ajuda: "Diâmetro externo", min: 3, max: 150, step: 1, valor: 30 },
            { id: "altura", nome: "Altura", ajuda: "Eixo Z", min: 1, max: 100, step: 1, valor: 15 }
        ]
    },
    tubo: {
        nome: "Tubo / bucha",
        descricao: "Cilindro vazado. Útil para buchas, espaçadores, anéis e arruelas espessas.",
        parametros: [
            { id: "diametroExterno", nome: "Diâmetro externo", ajuda: "Diâmetro total da peça", min: 5, max: 150, step: 0.5, valor: 24 },
            { id: "diametroInterno", nome: "Diâmetro interno", ajuda: "Diâmetro do furo", min: 1, max: 140, step: 0.5, valor: 10 },
            { id: "altura", nome: "Altura", ajuda: "Eixo Z", min: 1, max: 100, step: 0.5, valor: 12 }
        ]
    },
    caixa: {
        nome: "Caixa aberta",
        descricao: "Caixa retangular sem tampa, com parede e fundo parametrizados.",
        parametros: [
            { id: "largura", nome: "Largura externa", ajuda: "Eixo X", min: 20, max: 250, step: 1, valor: 80 },
            { id: "profundidade", nome: "Profundidade externa", ajuda: "Eixo Y", min: 20, max: 250, step: 1, valor: 60 },
            { id: "altura", nome: "Altura externa", ajuda: "Eixo Z", min: 10, max: 150, step: 1, valor: 30 },
            { id: "parede", nome: "Espessura da parede", ajuda: "Laterais", min: 0.8, max: 10, step: 0.2, valor: 2 },
            { id: "fundo", nome: "Espessura do fundo", ajuda: "Base da caixa", min: 0.8, max: 10, step: 0.2, valor: 2 }
        ]
    }
};

const dom = {
    viewport: document.getElementById("viewport"),
    tipoModelo: document.getElementById("tipoModelo"),
    parametros: document.getElementById("parametros"),
    descricaoModelo: document.getElementById("descricaoModelo"),
    codigoScad: document.getElementById("codigoScad"),
    nomeModeloResumo: document.getElementById("nomeModeloResumo"),
    dimensoesResumo: document.getElementById("dimensoesResumo"),
    volumeResumo: document.getElementById("volumeResumo"),
    baixarScad: document.getElementById("baixarScad"),
    restaurarPadrao: document.getElementById("restaurarPadrao"),
    resetCamera: document.getElementById("resetCamera"),
    versaoApp: document.getElementById("versaoApp"),
    statusApp: document.getElementById("statusApp")
};

let tipoAtual = "bloco";
let valores = {};
let objetoAtual = null;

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
        case "tubo": objetoAtual = criarTubo(valores); break;
        case "caixa": objetoAtual = criarCaixa(valores); break;
        default: objetoAtual = criarBloco(valores);
    }

    scene.add(objetoAtual);
    atualizarResumo();
    atualizarCodigo();
}

function dimensoesExternas() {
    switch (tipoAtual) {
        case "cilindro": return [valores.diametro, valores.diametro, valores.altura];
        case "tubo": return [valores.diametroExterno, valores.diametroExterno, valores.altura];
        case "caixa": return [valores.largura, valores.profundidade, valores.altura];
        default: return [valores.largura, valores.profundidade, valores.altura];
    }
}

function volumeMm3() {
    if (tipoAtual === "bloco") {
        return valores.largura * valores.profundidade * valores.altura;
    }

    if (tipoAtual === "cilindro") {
        return Math.PI * Math.pow(valores.diametro / 2, 2) * valores.altura;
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
}

function gerarScad() {
    const cabecalho = `// Gerador Paramétrico 3D - NuRIA\n// Versão ${VERSAO}\n// Modelo: ${modelos[tipoAtual].nome}\n\n$fn = 96;\n\n`;

    if (tipoAtual === "bloco") {
        return cabecalho +
`largura = ${num(valores.largura)};\nprofundidade = ${num(valores.profundidade)};\naltura = ${num(valores.altura)};\n\ncube([largura, profundidade, altura], center=false);\n`;
    }

    if (tipoAtual === "cilindro") {
        return cabecalho +
`diametro = ${num(valores.diametro)};\naltura = ${num(valores.altura)};\n\ncylinder(h=altura, d=diametro);\n`;
    }

    if (tipoAtual === "tubo") {
        return cabecalho +
`diametro_externo = ${num(valores.diametroExterno)};\ndiametro_interno = ${num(valores.diametroInterno)};\naltura = ${num(valores.altura)};\n\ndifference() {\n    cylinder(h=altura, d=diametro_externo);\n    translate([0, 0, -0.1])\n        cylinder(h=altura + 0.2, d=diametro_interno);\n}\n`;
    }

    return cabecalho +
`largura = ${num(valores.largura)};\nprofundidade = ${num(valores.profundidade)};\naltura = ${num(valores.altura)};\nparede = ${num(valores.parede)};\nfundo = ${num(valores.fundo)};\n\nmodule caixa_aberta(l, p, h, e, f) {\n    difference() {\n        cube([l, p, h], center=false);\n        translate([e, e, f])\n            cube([l - 2*e, p - 2*e, h - f + 0.1], center=false);\n    }\n}\n\ncaixa_aberta(largura, profundidade, altura, parede, fundo);\n`;
}

function atualizarCodigo() {
    dom.codigoScad.textContent = gerarScad();
}

function fmt(v) {
    const n = Math.round(Number(v) * 100) / 100;
    return Number.isInteger(n) ? String(n) : String(n).replace(".", ",");
}

function num(v) {
    const n = Math.round(Number(v) * 1000) / 1000;
    return Number.isInteger(n) ? String(n) : String(n);
}

function normalizarValores() {
    if (tipoAtual === "tubo" && valores.diametroInterno >= valores.diametroExterno) {
        valores.diametroInterno = Math.max(1, valores.diametroExterno - 0.5);
        sincronizarControle("diametroInterno", valores.diametroInterno);
    }

    if (tipoAtual === "caixa") {
        const maxParede = Math.max(0.8, Math.min(valores.largura, valores.profundidade) / 2 - 0.5);
        if (valores.parede > maxParede) {
            valores.parede = maxParede;
            sincronizarControle("parede", valores.parede);
        }

        const maxFundo = Math.max(0.8, valores.altura - 0.5);
        if (valores.fundo > maxFundo) {
            valores.fundo = maxFundo;
            sincronizarControle("fundo", valores.fundo);
        }
    }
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
                    <span class="parametro-unidade">mm</span>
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

    atualizarModelo3D();
    enquadrarCamera();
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

function baixarArquivo(nome, conteudo, tipo) {
    const blob = new Blob([conteudo], { type: tipo });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = nome;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function nomeArquivo() {
    return `modelo_${tipoAtual}_nuria.scad`;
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

dom.tipoModelo.addEventListener("change", () => {
    tipoAtual = dom.tipoModelo.value;
    montarParametros(true);
});

dom.restaurarPadrao.addEventListener("click", () => montarParametros(true));
dom.resetCamera.addEventListener("click", enquadrarCamera);
dom.baixarScad.addEventListener("click", () => {
    baixarArquivo(nomeArquivo(), gerarScad(), "text/plain;charset=utf-8");
    dom.statusApp.textContent = ".SCAD gerado";
    setTimeout(() => dom.statusApp.textContent = "Pronto", 1800);
});

const resizeObserver = new ResizeObserver(resizeRenderer);
resizeObserver.observe(dom.viewport);
window.addEventListener("resize", resizeRenderer);

dom.versaoApp.textContent = `v${VERSAO}`;
montarParametros(true);
resizeRenderer();
animar();
