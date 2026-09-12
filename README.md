# Gerador Paramétrico 3D — NuRIA v0.4.2

Versão com arquitetura híbrida:

- **Three.js** gera a prévia 3D instantaneamente enquanto os parâmetros são alterados.
- **OpenSCAD WebAssembly** não participa da prévia.
- O OpenSCAD é carregado somente quando o usuário pressiona **Gerar STL**.
- Depois de gerar, o STL é validado automaticamente por dimensões e número de triângulos.
- O botão **Baixar STL** só é liberado para o mesmo conjunto de parâmetros que foi efetivamente gerado.
- O modelo selecionado e a geometria exibida são sincronizados também quando o navegador restaura campos após recarregar/voltar para a página.

## Formas disponíveis

- Bloco / paralelepípedo
- Cilindro
- Esfera
- Cone / tronco de cone
- Prisma regular de 3 a 12 lados
- Pirâmide regular de 3 a 12 lados
- Tubo / bucha
- Caixa aberta

Todas as formas são atualizadas automaticamente na prévia Three.js. O STL continua sendo produzido apenas sob demanda.

## Teste local

No terminal, entre na pasta e execute:

```bash
python3 -m http.server 8004 > servidor.log 2>&1 &
```

Depois abra:

```text
http://localhost:8004
```

A internet é necessária para carregar Three.js e, apenas no momento da exportação, o pacote OpenSCAD WebAssembly.

## Teste recomendado

1. Troque entre todas as formas e confirme que o nome escolhido corresponde imediatamente à prévia.
2. Teste **Caixa aberta** e confirme visualmente que a cavidade aparece desde o início.
3. Teste **Prisma regular** mudando o número de lados de 3 até 12.
4. Teste **Cone / tronco de cone** com topo em 0 mm e depois com um valor maior que zero.
5. Só então pressione **Gerar STL** e valide o arquivo em seu slicer.


## Correção v0.4.2

Prismas e pirâmides agora são construídos com a base paralela ao plano XY e apoiada em Z=0. A orientação do polígono é aplicada diretamente à geometria, evitando a composição de rotações no Mesh que inclinava a prévia. A exportação OpenSCAD/STL já permanecia orientada em Z e foi mantida.


## Correção v0.4.2

A exportação STL passou a usar uma instância nova do OpenSCAD WebAssembly em cada geração.
O worker é encerrado após sucesso ou erro e recriado somente no próximo clique em **Gerar STL**.
Isso evita reutilizar o `callMain()` do runtime Emscripten/OpenSCAD entre duas exportações consecutivas.
A prévia continua sendo feita exclusivamente pelo Three.js.
