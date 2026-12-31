// Brazilian Portuguese. To add a language, copy this file, translate it and add its <script> line
// at the end of kanban.html. Anything missing from `texts` or `pages` shows in English.
window.LANGS = window.LANGS || {};
window.LANGS['pt-BR'] = {
  name: 'Português',
  // How the names of done columns start, as regular expressions; they count in every language
  done: ['conclu', 'feit[oa]', 'pront[oa]'],
  // English text: translation. {0}, {1}... stand for values such as the file name
  texts: {
    "This browser can't autosave. Use Chrome or Edge":
      'Este navegador não salva sozinho. Use o Chrome ou o Edge',
    'Filter cards': 'Filtrar cards',
    Undo: 'Desfazer',
    'Open .md': 'Abrir .md',
    'Show Markdown': 'Ver Markdown',
    'Hide Markdown': 'Ocultar Markdown',
    More: 'Mais',
    'Copy Markdown': 'Copiar Markdown',
    'Download .md': 'Baixar .md',
    'Show file location': 'Mostrar local do arquivo',
    'The window opens in the folder where {0} is. Close it to come back.':
      'A janela abre na pasta onde está {0}. Feche-a para voltar.',
    Aging: 'Envelhecimento',
    Theme: 'Tema',
    System: 'Sistema',
    Light: 'Claro',
    Dark: 'Escuro',
    Language: 'Idioma',
    Help: 'Ajuda',
    About: 'Sobre',
    'Help and about': 'Ajuda e sobre',
    'Back to board': 'Voltar ao quadro',
    'Filter by tag': 'Filtrar por tag',
    Clear: 'Limpar',
    Board: 'Quadro',
    'Markdown file': 'Arquivo Markdown',
    'Markdown file contents': 'Conteúdo do arquivo Markdown',
    'File format': 'Formato do arquivo',
    'Kanban in Markdown': 'Kanban em Markdown',
    'Edit card': 'Editar card',
    Title: 'Título',
    Column: 'Coluna',
    Priority: 'Prioridade',
    None: 'Nenhuma',
    High: 'Alta',
    Medium: 'Média',
    Low: 'Baixa',
    'Due date': 'Prazo',
    'In column since': 'Na coluna desde',
    'Left from': 'Saiu de',
    "This address can't be used. Write a web address, such as https://example.com.":
      'Este endereço não pode ser usado. Escreva um endereço da web, como https://example.com.',
    Energy: 'Energia',
    'Energy: {0} of 5': 'Energia: {0} de 5',
    '1 of 5': '1 de 5',
    '2 of 5': '2 de 5',
    '3 of 5': '3 de 5',
    '4 of 5': '4 de 5',
    '5 of 5': '5 de 5',
    Exits: 'Saídas',
    'From {0}': 'Saiu de {0}',
    'From {0}, {1}': 'Saiu de {0}, {1}',
    'Description and subtasks (Markdown)': 'Descrição e subtarefas (Markdown)',
    Delete: 'Excluir',
    Cancel: 'Cancelar',
    Save: 'Salvar',
    'Discard the changes to this card?': 'Descartar as mudanças neste card?',
    Discard: 'Descartar',
    'Keep editing': 'Continuar editando',
    'Card Markdown': 'Markdown do card',
    'All fields': 'Todos os campos',
    'A card needs some text, so it stays as it was. To remove it, use Delete.':
      'Um card precisa de texto, então ele ficou como estava. Para remover, use Excluir.',
    'Card aging': 'Envelhecimento dos cards',
    'How many days in the same column until a card reaches each stage. The setting is stored in the Markdown file.':
      'Quantos dias parado na mesma coluna até o card chegar a cada estágio. A configuração fica gravada no arquivo Markdown.',
    'Age cards that stay put': 'Envelhecer cards parados',
    Yellow: 'Amarelo',
    Orange: 'Laranja',
    Red: 'Vermelho',
    'Use 7, 14 and 30': 'Usar 7, 14 e 30',
    'Which version do you want to keep?': 'Qual versão manter?',
    'Use the file': 'Usar o arquivo',
    'Use the board on screen': 'Usar o quadro da tela',
    'Open boards': 'Quadros abertos',
    'New tab': 'Nova aba',
    'New board': 'Novo quadro',
    'Close tab': 'Fechar aba',
    'Close this board?': 'Fechar este quadro?',
    'Close and discard': 'Fechar e descartar',
    '{0} has changes that are not in a file. Closing discards them.':
      '{0} tem mudanças que não estão em um arquivo. Fechar descarta essas mudanças.',
    'There is an unclosed code block. Close it in the Markdown before moving.':
      'Há um bloco de código sem fechamento. Feche-o no Markdown antes de mover.',
    'High priority': 'Prioridade alta',
    'Medium priority': 'Prioridade média',
    'Low priority': 'Prioridade baixa',
    'Due {0}': 'Até {0}',
    'Overdue: {0}': 'Atrasado: {0}',
    '{0} day': '{0} dia',
    '{0} days': '{0} dias',
    '{0} day in column': 'Há {0} dia na coluna',
    '{0} days in column': 'Há {0} dias na coluna',
    Untitled: 'Sem título',
    'Untitled board': 'Quadro sem título',
    'Your Kanban board in a text file': 'Seu quadro Kanban em um arquivo de texto',
    'Move a card and the file changes. Edit the file and the board changes. Cards that stay put change color, so you notice what was left behind.':
      'Mova um card e o arquivo muda. Edite o arquivo e o quadro muda. Cards parados mudam de cor, para você notar o que ficou para trás.',
    'Renew my passport': 'Renovar o passaporte',
    home: 'casa',
    'Create board': 'Criar quadro',
    'See an example': 'Ver um exemplo',
    "This browser can't save straight to the file. For autosave, open this page in Chrome or Edge.":
      'Este navegador não salva direto no arquivo. Para o quadro salvar sozinho, abra esta página no Chrome ou no Edge.',
    'Your content never leaves your computer.': 'O conteúdo não sai do seu computador.',
    'Learn more': 'Saiba mais',
    'This file has no columns yet. Create one in the “New column” field or write {0} in the Markdown.':
      'Este arquivo ainda não tem colunas. Crie uma no campo “Nova coluna” ou escreva {0} no Markdown.',
    'To do': 'A fazer',
    '{0} of {1}': '{0} de {1}',
    'Drag or press Alt + arrows to reorder': 'Arraste ou use Alt + setas para reordenar',
    'Over the limit': 'Acima do limite',
    'New card': 'Novo card',
    'New card in {0}': 'Novo card em {0}',
    'New column': 'Nova coluna',
    'Card created, but the current filter hides it.':
      'Card criado, mas o filtro atual não o mostra.',
    'This is an example, so try anything. “Undo” takes you back to the first screen.':
      'Este é um exemplo: mexa à vontade. “Desfazer” volta à tela inicial.',
    'Board created. Write your first card.': 'Quadro criado. Escreva o primeiro card.',
    'Board created. Write your first card, then keep the board with the button beside “Not saved”.':
      'Quadro criado. Escreva o primeiro card e guarde o quadro no botão ao lado de “Não salvo”.',
    "The date {0} doesn't exist. It stays in the file until you pick another one in “{1}”.":
      'A data {0} não existe. Ela fica no arquivo até você escolher outra em “{1}”.',
    'Card deleted. Use Undo to bring it back.': 'Card excluído. Use Desfazer para recuperar.',
    'Use more days than in the previous stage.': 'Use mais dias que no estágio anterior.',
    'Aging pace saved in the Markdown.': 'Ritmo de envelhecimento salvo no Markdown.',
    'Last change undone.': 'Última mudança desfeita.',
    'Saving…': 'Salvando…',
    Saved: 'Salvo',
    'Not saved': 'Não salvo',
    'No access to file': 'Sem acesso ao arquivo',
    'Try again': 'Tentar de novo',
    Reconnect: 'Reconectar',
    'Save to file': 'Salvar em arquivo',
    "{0} wasn't found on disk. The board is safe in this browser's draft; use Open .md.":
      'Não encontrei {0} no disco. O quadro continua no rascunho; use Abrir .md.',
    "Couldn't access {0}. The board is safe in this browser's draft.":
      'Não consegui acessar {0}. O quadro continua no rascunho deste navegador.',
    '{0} opened. Columns: {1}. Cards: {2}.': '{0} aberto. Colunas: {1}. Cards: {2}.',
    '{0} without a date started counting today.': 'Sem data, contando a partir de hoje: {0}.',
    'This file is not in UTF-8. Convert it before opening.':
      'Esse arquivo não está em UTF-8. Converta-o antes de abrir.',
    "Couldn't read this file.": 'Não consegui ler esse arquivo.',
    '{0} changed outside the board and was reloaded.':
      '{0} mudou fora do quadro e foi recarregado.',
    "{0} changed outside the board, and there are changes here that haven't been saved to it.":
      '{0} mudou fora do quadro, e há mudanças aqui que ainda não foram gravadas nele.',
    'Saving is paused. Use Reconnect to choose a version.':
      'Gravação pausada. Use Reconectar para escolher a versão.',
    'The board on screen has changes that are not in {0}. Using the board on screen replaces the contents of {0}.':
      'O quadro na tela tem mudanças que não estão em {0}. Usar o quadro da tela substitui o conteúdo de {0}.',
    'No permission to save to {0}. Use Reconnect.':
      'Sem permissão para gravar em {0}. Use Reconectar.',
    "Couldn't create the file. Use “Download .md” in the “More” menu.":
      'Não consegui criar o arquivo. Use “Baixar .md”, no menu “Mais”.',
    '{0} created. From now on, changes save to it automatically.':
      '{0} criado. As próximas mudanças são salvas nele sozinhas.',
    'No permission to access {0}.': 'Sem permissão para acessar {0}.',
    '{0} reconnected.': '{0} reconectado.',
    'Markdown copied.': 'Markdown copiado.',
    'Copy link': 'Copiar link',
    'Link copied.': 'Link copiado.',
    'The browser blocked the copy. Right-click the link to copy it.':
      'O navegador bloqueou a cópia. Clique no link com o botão direito para copiar.',
    'The browser blocked the copy. Select the text in the Markdown panel.':
      'O navegador bloqueou a cópia. Selecione o texto no painel Markdown.',
    '{0} downloaded.': '{0} baixado.',
    "The download didn't finish. Use Copy Markdown.":
      'O download não foi concluído. Use Copiar Markdown.',
    'Drag cards or edit the Markdown: each updates the other.':
      'Arraste os cards ou edite o Markdown: um atualiza o outro.',
    'Click Reconnect to resume saving to {0}.': 'Clique em Reconectar para voltar a gravar em {0}.',
  },
  // Contents of "Create board"
  board: '# Meu quadro\n\n## A fazer\n\n## Em andamento\n\n## Concluído\n',
  // Contents of "See an example"; ago(9) is the date nine days ago
  example: (ago) => `# Mudança de casa

<!-- aging: 7, 14, 30 -->

## A fazer

- [ ] Contratar o frete #mudança !high due:${ago(-5)} link:https://example.com/frete since:${ago(1)}
  Pedir orçamento a **três empresas**.
  - [x] Listar os móveis date:${ago(1)} energy:2
  - [ ] Comparar os preços
- [ ] Trocar o endereço no banco #documentos since:${ago(9)}
- [ ] Vender a estante antiga #móveis since:${ago(40)}

## Em andamento (limit: 2)

- [ ] Empacotar os livros #mudança since:${ago(16)}

## Concluído

- [x] Assinar o contrato #documentos energy:4 since:${ago(3)}
`,
  // Help, About and "File format", in HTML, with the same structure as in kanban.html
  pages: {
    'p-help': `
<h1 tabindex="-1">Ajuda</h1>
<p>Como escrever o arquivo Markdown e usar o quadro.</p>

<h2>Um quadro completo</h2>
<p>Copie este exemplo para um arquivo <code>.md</code> e adapte.</p>
<pre><code># Site novo

&lt;!-- aging: 7, 14, 30 --&gt;

## A fazer

- [ ] Configurar o domínio #infra !high due:2027-01-15
  Usar o mesmo registro do **site antigo**.
  - [x] Comprar o domínio
  - [ ] Apontar o DNS

## Em andamento (limit: 2)

- [ ] Layout da página de preços #design

## Concluído

- [x] Escolher a paleta de cores #design</code></pre>

<h2>Quadro e colunas</h2>
<table>
  <thead>
    <tr>
      <th>Escreva</th>
      <th>Para</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code># Título</code></td>
      <td>Dar nome ao quadro. Fica antes das colunas.</td>
    </tr>
    <tr>
      <td><code>## Coluna</code></td>
      <td>Criar uma coluna. A ordem no arquivo é a ordem na tela.</td>
    </tr>
    <tr>
      <td><code>## Coluna (limit: 3)</code></td>
      <td>
        Limitar os cards da coluna. O contador se destaca quando passa do limite, mas nada
        é bloqueado.
      </td>
    </tr>
    <tr>
      <td><code>## Coluna (exit)</code></td>
      <td>Criar uma saída, na faixa abaixo do quadro. Veja “Saídas”.</td>
    </tr>
  </tbody>
</table>
<p>
  Para reordenar, arraste a coluna pelo título ou use Alt + setas com o título em foco.
  Para renomear ou excluir, edite o Markdown.
</p>

<h2>Cards</h2>
<p>
  Cada item de lista sem recuo é um card. Os detalhes vão na mesma linha do título, em
  qualquer ordem, separados por espaço.
</p>
<table>
  <thead>
    <tr>
      <th>Escreva</th>
      <th>Para</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><code>- [ ] Título</code></td>
      <td>Criar um card aberto.</td>
    </tr>
    <tr>
      <td><code>- [x] Título</code></td>
      <td>Marcar o card como concluído.</td>
    </tr>
    <tr>
      <td><code>#design</code></td>
      <td>Pôr uma tag. Pode haver várias; use hífen no lugar de espaço.</td>
    </tr>
    <tr>
      <td><code>!high</code> <code>!medium</code> <code>!low</code></td>
      <td>Definir a prioridade.</td>
    </tr>
    <tr>
      <td><code>due:2027-01-15</code></td>
      <td>Definir o prazo, em ano-mês-dia. Depois dele, o card mostra “Atrasado”.</td>
    </tr>
    <tr>
      <td><code>link:https://example.com</code></td>
      <td>
        Pôr um link, que abre em uma nova aba. Um por card, começando com
        <code>https://</code> ou <code>http://</code>; outros podem ir na descrição.
      </td>
    </tr>
    <tr>
      <td><code>energy:4</code></td>
      <td>
        Avaliar o card de 1 a 5 estrelas: o esforço, a energia gasta e a sensação que ficou, em
        um só número. O que 1 e 5 significam é você quem decide. Funciona também na linha de uma
        subtarefa.
      </td>
    </tr>
    <tr>
      <td><code>date:2026-12-30</code></td>
      <td>
        Mostrar uma data em uma subtarefa, como o dia de uma reunião, em ano-mês-dia. Só para
        subtarefas.
      </td>
    </tr>
    <tr>
      <td><code>since:2026-12-30</code></td>
      <td>
        Registrar quando o card entrou na coluna. O quadro escreve esta data sozinho.
      </td>
    </tr>
    <tr>
      <td><code>from:"Em andamento"</code></td>
      <td>Registrar de que etapa veio um card que está em uma saída. O quadro também escreve.</td>
    </tr>
  </tbody>
</table>

<h2>Descrição e subtarefas</h2>
<p>Recue com dois espaços as linhas abaixo do card.</p>
<pre><code>- [ ] Publicar o site
  Avisar o **suporte** antes. Ver [o roteiro](https://example.com).
  - [x] Testar no celular
  - [ ] Ativar o HTTPS</code></pre>
<p>
  No título, na descrição e nas subtarefas funcionam <code>**negrito**</code>,
  <code>\`código\`</code> e <code>[texto do link](https://example.com)</code>.
  Os links abrem em uma nova aba; o botão ao lado de cada um copia o endereço, para abrir em
  outro navegador.
</p>

<h2>Colunas de conclusão</h2>
<p>
  Colunas com nome iniciado por Concluído, Feito, Pronto ou Done marcam o card com
  <code>[x]</code> quando ele entra e desmarcam quando ele sai. Os nomes em inglês
  Complete e Finished também valem.
</p>

<h2>Saídas</h2>
<p>
  Nem todo trabalho vai direto da primeira à última coluna. Para cards que podem sair em
  qualquer etapa, como os bloqueados ou cancelados, escreva <code>(exit)</code> depois do nome
  da coluna, no Markdown ou em “Nova coluna”: <code>Bloqueado (exit)</code>.
</p>
<p>
  As saídas ficam em uma faixa abaixo do quadro. Solte ali um card de qualquer etapa e
  arraste-o de volta para qualquer etapa quando ele retornar. Clique em uma saída para ver os
  cards. Cada card guarda a etapa de onde saiu, e a saída mostra a contagem. Cards em uma saída
  não envelhecem.
</p>

<h2>Envelhecimento</h2>
<p>
  Um card parado na mesma coluna mostra há quantos dias está ali e fica amarelo, laranja e
  depois vermelho. O padrão é 7, 14 e 30 dias. Cards concluídos não envelhecem.
</p>
<div class="stages">
  <div><span class="o1 sw"></span>Amarelo</div>
  <div><span class="o2 sw"></span>Laranja</div>
  <div><span class="o3 sw"></span>Vermelho</div>
</div>
<p>
  Mude os dias em “Mais”, “Envelhecimento”, ou escreva
  <code>&lt;!-- aging: 7, 14, 30 --&gt;</code> antes da primeira coluna. Com
  <code>off</code> no lugar dos números, ele é desligado.
</p>

<h2>Usar o quadro</h2>
<ul>
  <li>
    <strong>Mover:</strong> arraste o card ou use Alt + setas com ele em foco. No celular,
    ou para chegar a uma saída pelo teclado, abra o card, escolha “Todos os campos” e troque a
    coluna.
  </li>
  <li>
    <strong>Editar ou excluir:</strong> clique no card, ou aperte Enter com ele em foco, e
    escreva o Markdown ali mesmo. Clicar fora salva; Ctrl+Enter também. “Todos os campos”
    abre um formulário com coluna, prioridade, datas, link e energia.
  </li>
  <li>
    <strong>Criar:</strong> escreva no campo “Novo card”, no pé da coluna. O card entra no
    topo dela. Tags, prioridade, prazo, link e energia funcionam ali também.
  </li>
  <li>
    <strong>Filtrar:</strong> digite em “Filtrar cards” ou abra “Tags”, abaixo dos botões,
    e escolha uma ou mais. Aparecem os cards com qualquer uma das tags escolhidas.
  </li>
  <li><strong>Desfazer:</strong> use o botão ou Ctrl+Z (Cmd+Z no Mac).</li>
  <li>
    <strong>Tema e idioma:</strong> escolha em “Mais”. As escolhas ficam neste navegador,
    não no arquivo.
  </li>
</ul>

<h2>Vários quadros</h2>
<p>
  Cada arquivo abre em uma aba própria, abaixo dos botões. “+” começa outro quadro, e
  “Abrir .md” abre outro arquivo. Um ponto na aba indica mudanças que não estão no arquivo
  ou um arquivo que precisa de “Reconectar”.
</p>
<p>
  “×”, ou Delete com a aba em foco, fecha a aba e deixa o arquivo onde está. As abas
  abertas ficam guardadas neste navegador.
</p>
<p>
  Não lembra onde está um arquivo? “Mostrar local do arquivo”, em “Mais”, abre a janela de
  arquivos na pasta dele. O navegador não informa o caminho à página, então o quadro não
  consegue mostrá-lo na tela. Funciona no Chrome e no Edge.
</p>

<h2>Salvar</h2>
<p>
  <strong>Use o Chrome ou o Edge no computador.</strong> Neles, abra o arquivo com “Abrir
  .md” e permita a gravação. Daí em diante, cada mudança é salva sozinha. O nome do
  arquivo e o estado ficam ao lado do título.
</p>
<ul>
  <li>
    <strong>Aparece “Não salvo”:</strong> use o botão ao lado do aviso. “Reconectar” volta
    a gravar no arquivo; “Salvar em arquivo” cria um para um quadro feito aqui. Depois de
    reiniciar o navegador, mais de uma aba pode precisar de “Reconectar”.
  </li>
  <li>
    <strong>No Brave, no Firefox e no Safari:</strong> o navegador não deixa a página
    gravar no arquivo, e o quadro abre uma cópia. Use “Baixar .md”, em “Mais”, e substitua
    o arquivo original.
  </li>
  <li>
    <strong>Atalho no Windows:</strong> se o seu navegador padrão é outro, clique duas
    vezes em <code>create-shortcut.cmd</code>, na pasta do quadro. Ele cria na área de
    trabalho um atalho que abre o quadro no Chrome ou no Edge.
  </li>
  <li>
    <strong>O arquivo mudou em outro programa:</strong> o quadro recarrega. Se também
    houver mudanças não salvas na tela, ele pergunta qual versão manter.
  </li>
</ul>
`,
    'p-about': `
<h1 tabindex="-1">Sobre</h1>
<p>Um quadro Kanban para uso individual, guardado em um único arquivo Markdown.</p>

<h2>Como funciona</h2>
<p>
  O quadro e o texto são duas formas de ver a mesma coisa. Mover um card reescreve o
  arquivo; editar o arquivo redesenha o quadro. Você pode usar esta página, um editor de
  texto ou os dois.
</p>

<h2>Princípios</h2>
<ul>
  <li>
    <strong>O Markdown é a verdade.</strong> Cards, colunas e configurações ficam no
    arquivo, legíveis sem o quadro.
  </li>
  <li>
    <strong>O que é seu fica como está.</strong> Mudar um card altera só as linhas dele.
    Comentários, textos soltos e linhas em branco são mantidos.
  </li>
  <li>
    <strong>Sem complicação.</strong> Não há instalação, conta nem servidor: basta abrir a
    página no navegador.
  </li>
</ul>

<h2>Seus dados</h2>
<p>
  O conteúdo do quadro não é enviado para lugar nenhum. Ele fica no seu arquivo, com um
  rascunho guardado neste navegador. A página só busca na internet as fontes Inter e
  JetBrains Mono, do Google Fonts; sem conexão, usa fontes do sistema.
</p>

<h2>Para começar</h2>
<p>Veja na <a href="#help">Ajuda</a> a sintaxe do arquivo e um exemplo para copiar.</p>
`,
    format: `
<li><code># Título</code> dá nome ao quadro</li>
<li><code>## Coluna (limit: 3)</code> cria uma coluna; o limite é opcional</li>
<li>
  <code>## Coluna (exit)</code> põe a coluna na faixa abaixo do quadro, para cards que saem do
  fluxo principal; <code>from:"A fazer"</code>, anotado pelo quadro, é a etapa de onde saíram
</li>
<li><code>- [ ] Card #tag !high due:2027-01-15</code></li>
<li>
  <code>link:https://example.com</code> põe um link e <code>energy:4</code> uma nota de 1 a 5,
  na linha do card; <code>energy:</code> também funciona em uma subtarefa
</li>
<li>
  <code>date:2026-12-30</code> em uma subtarefa mostra uma data, como o dia em que aconteceu
</li>
<li>
  <code>since:2026-12-30</code> é a entrada na coluna, anotada pelo quadro; sem ela, a
  contagem começa hoje. Cards concluídos não envelhecem
</li>
<li>
  <code>&lt;!-- aging: 7, 14, 30 --&gt;</code> antes da primeira coluna define os dias
  de cada estágio; <code>off</code> desliga. “Envelhecimento”, em “Mais”, edita esta
  linha
</li>
<li>
  Linhas recuadas sob o card são a descrição; <code>- [ ]</code> recuado é subtarefa
</li>
<li>
  Colunas chamadas Concluído, Feito, Pronto ou Done marcam o card com <code>[x]</code>
</li>
`,
  },
};
