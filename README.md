# Gerador Paramétrico 3D — NuRIA v0.6.0

Gerador de modelos 3D paramétricos para laboratório Maker.

## Arquitetura

- **Three.js**: prévia 3D instantânea durante a edição.
- **OpenSCAD WebAssembly**: usado somente quando o usuário pressiona **Gerar STL**.
- Cada exportação cria uma nova instância/Worker do OpenSCAD.
- O STL é somente o formato final de exportação; a prévia não depende dele.

## Formas disponíveis

### Formas geométricas
- Bloco / paralelepípedo
- Cilindro
- Esfera
- Elipsoide
- Cone / tronco de cone
- Prisma regular
- Pirâmide regular
- Toroide / anel
- Cápsula
- Cunha

### Peças Maker
- Tubo / bucha
- Espaçador sextavado
- Espaçador quadrado
- Placa com furo central
- Placa com 4 furos
- Flange circular
- Suporte em L
- Suporte em U
- Cantoneira com furos
- Caixa aberta
- Caixa com cantos arredondados
- Caixa + tampa com encaixe interno

## Caixa + tampa

A caixa e a tampa são geradas como **duas peças separadas no mesmo STL**, lado a lado e apoiadas no plano de impressão. A tampa possui um aro que entra no interior da caixa; o parâmetro **Folga do encaixe** controla a diferença dimensional por lado.

## Teste local

```bash
cd gerador-3d-parametrico-v0.6.0
python3 -m http.server 8004 > servidor.log 2>&1 &
```

Abra:

```text
http://localhost:8004
```

## Fluxo

1. Escolha a forma.
2. Ajuste sliders ou valores numéricos.
3. Confira a prévia Three.js.
4. Clique em **Gerar STL**.
5. Aguarde a validação dimensional.
6. Clique em **Baixar STL**.

A geração STL requer acesso à internet para carregar o runtime OpenSCAD WebAssembly.
