# Guia de gravação — Hauy Conecta

A página de estudo de caso usa três demonstrações curtas. O objetivo é mostrar
a experiência real do produto, não criar um vídeo promocional com cenas que não
existem na aplicação.

## 1. Tour principal — `hauy-conecta-overview.mp4`

**Duração:** 35–45 segundos.

1. Comece na página inicial do Hauy Conecta.
2. Mostre a busca e digite uma tarefa comum, como criar uma planilha.
3. Abra um resultado e percorra algumas etapas do tutorial.
4. Mostre como a pessoa encontra a orientação e acompanha o conteúdo.

O vídeo deve deixar clara a jornada principal: pesquisar, encontrar, aprender
e resolver.

## 2. Assistente — `hauy-conecta-assistente.mp4`

**Duração:** 15–20 segundos.

1. Abra o Assistente Hauy.
2. Envie uma pergunta curta e realista sobre uma tarefa digital.
3. Mostre a resposta e os tutoriais relacionados apresentados junto dela.

Não use dados pessoais, credenciais ou informações privadas. A gravação deve
mostrar a experiência real, sem editar a resposta para sugerir capacidades que
o sistema não possui.

## 3. Acesso offline — `hauy-conecta-offline.mp4`

**Duração:** 15–20 segundos.

1. Abra um tutorial e mostre a ação de salvá-lo para uso offline.
2. Aguarde a confirmação de que o pacote foi salvo.
3. Desconecte o dispositivo da internet.
4. Abra novamente o tutorial salvo e mostre o conteúdo disponível.

Não apresente o Assistente como funcional offline. Ele depende de conexão com
a internet e da disponibilidade do Gemini.

## Padrão de gravação e exportação

- Grave a interface real em proporção 16:9, preferencialmente em 1920 × 1080.
- Use 30 fps e exporte em MP4 com vídeo H.264.
- Não grave informações pessoais, notificações, credenciais ou abas privadas.
- Feche ferramentas de desenvolvimento e elementos que não façam parte da
  experiência pública.
- Mantenha o cursor visível, com movimentos lentos e pausas curtas entre ações.
- Não acelere a gravação a ponto de dificultar a leitura.
- Prefira gravações sem narração. Caso inclua fala, providencie legendas em
  português.
- Comprima os arquivos antes de adicioná-los ao repositório. Como referência,
  tente manter o tour principal abaixo de 25 MB e cada demonstração curta abaixo
  de 15 MB, sem comprometer a legibilidade da interface.

## Inclusão na página

Salve os três MP4s diretamente nesta pasta, com os nomes exatos indicados
acima, e envie-os para a branch `feat/pagina-curriculo`.

O módulo `hauyConectaVisuals.js` descobre os arquivos automaticamente. O
componente `VideoFrame` usa o player nativo com controles, `playsInline`,
`preload="none"` e carregamento adiado. Os vídeos não iniciam sozinhos.

Os vídeos específicos de etapas dos tutoriais existentes no repositório do
Hauy Conecta não substituem este tour: eles demonstram tarefas individuais,
não a navegação geral do produto.
