# Gerador Paramétrico 3D — NuRIA v0.7.0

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

## Google Analytics 4

Consulte a [documentação central de monitoramento](https://github.com/ubuntumaker-hto/ubuntumaker-hto.github.io/blob/main/docs/MONITORAMENTO.md) para ver o inventário, o painel Data Studio e as pendências administrativas.

Versão configurada para produção: **0.7.0**.

A integração usa o ID de medição `G-M36REG812P` e Consent Mode básico. O aviso oferece **Aceitar** e **Recusar**. **Preferências de cookies**, ao final da página, permite alterar a decisão. A preferência e o prefixo de cookies são exclusivos desta ferramenta. A revogação bloqueia eventos futuros e remove os cookies de estatísticas da ferramenta.

A ferramenta usa `environment: "production"`. A tag só carrega com consentimento, a página oficial <https://ubuntumaker-hto.github.io/gerador-3d-parametrico/> (ou seu `index.html`) e ausência de parâmetros de consulta. Ambas as rotas usam a URL canônica e o título **Gerador Paramétrico 3D - NuRIA**. Prévias e endereços locais ficam fora da coleta.

O módulo envia manualmente uma visualização da página com a URL canônica, sem incluir parâmetros de consulta, conteúdo inserido ou arquivos nessa visualização. O código desativa os sinais do Google e a personalização de anúncios.

A configuração efetiva da Medição otimizada ainda precisa ser conferida no fluxo web do GA4. A configuração esperada mantém a Medição otimizada, os sinais do Google, a personalização de anúncios, a coleta de dados fornecidos pelo usuário e as integrações publicitárias desativados.

Nos testes automatizados, sirva os arquivos pela interceptação de requisições do navegador. Para validar o consentimento no modo de produção simulado, intercepte a origem oficial, a tag e o endpoint do Google. Não envie eventos reais.
