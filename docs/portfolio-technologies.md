# What did I build with that tool?

A portfolio visitor who sees PostgreSQL on my site might want to know what I stored in it. In [Cidadezinha](https://github.com/sthefanoc/cidadezinha), players share a town, trade with each other and vote on projects. PostgreSQL stores the rooms, messages, actions and game state. Socket.IO connects the players to the server that runs the game.

That example gives a reader two places to start exploring the code. Someone interested in persistence can look at the database. Someone curious about multiplayer interactions can follow an action from a browser to the server.

## Give each tool a public example

The portfolio already had a list of tools I use today. I wanted to include things I’ve explored through other projects without suggesting I use all of them every day.

The technology catalog now pairs a tool with a public GitHub repository. A small slice of the mapping looks like this.

```ts
const examples: Record<string, string> = {
  PostgreSQL: 'cidadezinha',
  'Socket.IO': 'cidadezinha',
  FastAPI: 'futverso',
  Celery: 'futverso',
  WebAssembly: 'gif-maker-react-wasm',
};
```

In [Futverso](https://github.com/sthefanoc/futverso), FastAPI handles the API and Celery runs background work with Redis as the broker. In the [video converter](https://github.com/sthefanoc/gif-maker-react-wasm), FFmpeg and WebAssembly put video conversion in the browser. These projects make a useful pair for thinking about where a computation belongs.

## Keep source code and writing independent

A repository can be ready to share while its case study is still a draft. A technology can now appear through an explicit public repository reference. Articles and case studies still go through the site's publication checks.

```ts
return technologies.filter((item) => item.repository || visible.has(item.name));
```

The same link appears on the index and the individual technology page. People can go straight to GitHub or explore the related writing first. The site builds these links from the catalog, so a visitor never has to wait for a GitHub API request.

## What to check when adding another example

1. Check that the repository is public and the implementation or project documentation supports the connection.
2. Pick a project where a reader can find a concrete use for the tool. Skip indirect dependencies.
3. Check the generated route. For example, Socket.IO becomes `/en/technologies/socketio`.
4. Revisit the link if the repository changes names or becomes private. A local test can catch a malformed path, but it cannot tell when access changes on GitHub.

## Where work experience fits

Some tools make more sense in a job description. At E-Deploy, I used Selenium to automate browser tasks while working on self-checkout software. At MasteradIn, I used it for marketing automation. A visitor opening the Selenium page can now see both roles, even though neither example needs a public code link.

The timeline and résumé share dates, employers and technology names. Each role has a title and description in English, Portuguese, Spanish and French. The text download uses the same localized entries as the printable résumé. That keeps a correction to a job date in one place and lets each translation describe the work naturally.
