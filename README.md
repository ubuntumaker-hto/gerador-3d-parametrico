# Gerador Paramétrico 3D - NuRIA

Versão inicial para validação do fluxo de um gerador paramétrico 3D voltado a laboratório Maker.

## Versão

v0.1.0

## O que já funciona

- prévia 3D interativa com Three.js;
- controles sincronizados por slider e entrada numérica;
- quatro modelos paramétricos iniciais:
  - bloco / paralelepípedo;
  - cilindro;
  - tubo / bucha;
  - caixa aberta;
- atualização instantânea da geometria;
- cálculo aproximado do volume geométrico;
- geração de código OpenSCAD;
- download do arquivo `.scad`;
- interface responsiva;
- número da versão exibido discretamente na tela.

## Teste local

Na pasta do projeto, execute:

```bash
python3 -m http.server 8004 > servidor.log 2>&1 &
```

Depois abra:

```text
http://localhost:8004
```

Para encerrar o servidor:

```bash
pkill -f "http.server 8004"
```

## Arquitetura desta versão

Nesta primeira versão, o OpenSCAD é usado como formato paramétrico de saída. A prévia é reconstruída no navegador com Three.js para validar a interface, os parâmetros e as regras geométricas.

A próxima etapa prevista é integrar o `openscad-wasm` oficial para que:

1. o código OpenSCAD seja a fonte única da geometria;
2. o navegador gere a malha por WebAssembly;
3. a mesma malha seja mostrada no Three.js;
4. o usuário possa baixar STL diretamente.

## Dependência externa

A prévia 3D usa Three.js 0.180.0 via jsDelivr.
