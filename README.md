## Estrutura

- `/src/pages`: Rotas do site (Home e Blog).
- `/src/components`: Componentes reutilizáveis (Hero, Sobre, Especialidades, etc.).
- `/src/layouts`: Estrutura base das páginas.
- `/src/content`: Postagens do blog em arquivos `.md`.
- `/src/styles`: Estilos globais e configurações de tema.

## Como Adicionar Novos Posts

1. Crie um novo arquivo `.md` na pasta `src/content/posts/`.
2. Adicione o cabeçalho (Frontmatter):
   ```yaml
   ---
   title: "Seu Título Aqui"
   description: "Um resumo breve e persuasivo"
   publishDate: 2024-02-17
   image: "/images/seu-card.jpg" (opcional)
   ---

   <CONTEÚDO EM MARKDOWN AQUI>
   ```
3. Escreva seu conteúdo onde indicado.


## Desenvolvimento Local

| Comando           | Ação |
| :---------------- | :--- |
| `npm run dev`     | Inicia o servidor de desenvolvimento local. |
| `npm run build`   | Gera o build de produção em`/dist`. |
| `npm run preview` | Visualiza o site gerado localmente. |
| `npx astro sync`  | Atualiza as definições de tipo do TypeScript. |
