# Harbor Starter — React

A starter template for apps built on [Harbor](https://github.com/harbor-baas/harbor-auth-agent). Includes authentication, database CRUD, and a todo list example.

## How it works

This template is downloaded automatically when you run:

```bash
harbor bootstrap
```

The CLI injects your backend config and installs dependencies. You get a working app with sign-in and database access out of the box.

## What's included

- **Vite + React** — fast dev server, instant HMR
- **HarborProvider** — authentication and database wired in `main.jsx`
- **LoginButton + LoginModal** — sign-in UI ready to go
- **Todo list example** — full CRUD with per-user Row-Level Security

## Manual setup

If you want to use this template without the CLI:

```bash
git clone https://github.com/harbor-baas/starter-react.git my-app
cd my-app
npm install
```

Then update `src/main.jsx` — replace `__HARBOR_CONFIG_PATH__` with the path to your `harbor.config.json`.

## Customizing

This is your app. Edit `src/App.jsx` to build whatever you want. The Harbor imports you need:

```jsx
import { useHarbor, LoginButton, LoginModal } from '@harbor-baas/react'

const { user, db } = useHarbor()

// Read
const todos = await db.from('todos').select()

// Create
const [todo] = await db.from('todos').insert({ title: 'Buy milk' })

// Update
await db.from('todos').update({ completed: true }, { id: todo.id })

// Delete
await db.from('todos').delete({ id: todo.id })
```

## License

MIT
