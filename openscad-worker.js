const OPENSCAD_URLS = [
    "https://cdn.jsdelivr.net/npm/openscad-wasm-prebuilt@1.2.0/+esm",
    "https://esm.run/openscad-wasm-prebuilt@1.2.0"
];

let motorPromise = null;
let moduloUrlUsada = "";

async function importarModulo() {
    let ultimoErro = null;

    for (const url of OPENSCAD_URLS) {
        try {
            const modulo = await import(url);
            if (typeof modulo.createOpenSCAD !== "function") {
                throw new Error("createOpenSCAD não encontrado no módulo carregado.");
            }
            moduloUrlUsada = url;
            return modulo;
        }
        catch (erro) {
            ultimoErro = erro;
        }
    }

    throw ultimoErro || new Error("Não foi possível carregar o módulo OpenSCAD.");
}

async function obterMotor() {
    if (motorPromise) return motorPromise;

    postMessage({
        type: "engine-status",
        status: "loading",
        message: "Carregando OpenSCAD WebAssembly..."
    });

    motorPromise = (async () => {
        const modulo = await importarModulo();
        const stderr = [];

        const motor = await modulo.createOpenSCAD({
            print: () => {},
            printErr: texto => {
                const linha = String(texto || "").trim();
                if (linha) stderr.push(linha);
                if (stderr.length > 30) stderr.shift();
            }
        });

        postMessage({
            type: "engine-status",
            status: "ready",
            message: "OpenSCAD pronto.",
            source: moduloUrlUsada
        });

        return { motor, stderr };
    })();

    try {
        return await motorPromise;
    }
    catch (erro) {
        motorPromise = null;
        throw erro;
    }
}

function limparArquivo(fs, caminho) {
    try { fs.unlink(caminho); }
    catch (_) {}
}

self.addEventListener("message", async event => {
    const dados = event.data || {};
    if (dados.type !== "generate-stl") return;

    const id = dados.id;
    const codigo = String(dados.code || "");

    try {
        const { motor, stderr } = await obterMotor();
        stderr.length = 0;

        postMessage({
            type: "render-status",
            id,
            status: "rendering",
            message: "Gerando STL..."
        });

        const instancia = motor.getInstance();
        const fs = instancia.FS;
        const entrada = "/modelo_nuria.scad";
        const saida = "/modelo_nuria.stl";

        limparArquivo(fs, entrada);
        limparArquivo(fs, saida);
        fs.writeFile(entrada, codigo);

        const inicio = performance.now();
        const retorno = instancia.callMain(["-o", saida, entrada]);
        const tempoMs = Math.round(performance.now() - inicio);

        let stl;
        try {
            stl = fs.readFile(saida, { encoding: "utf8" });
        }
        catch (erroLeitura) {
            const detalhes = stderr.slice(-8).join(" | ");
            throw new Error(
                detalhes ||
                `O OpenSCAD terminou sem criar o arquivo STL (código de retorno ${retorno}).`
            );
        }
        finally {
            limparArquivo(fs, entrada);
            limparArquivo(fs, saida);
        }

        const texto = String(stl || "");
        if (texto.length < 40 || !/\bfacet\s+normal\b/i.test(texto) || !/\bvertex\b/i.test(texto)) {
            const detalhes = stderr.slice(-8).join(" | ");
            throw new Error(detalhes || "O OpenSCAD retornou um STL vazio ou inválido.");
        }

        postMessage({
            type: "render-result",
            id,
            stl: texto,
            tempoMs,
            returnCode: retorno
        });
    }
    catch (erro) {
        postMessage({
            type: "render-error",
            id,
            error: String(erro?.message || erro || "Erro desconhecido ao gerar STL.")
        });
    }
});
