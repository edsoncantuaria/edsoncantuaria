# Variantes do README

Acrescentam ou trocam blocos do `README.template.md`. Copie só a variante que se aplica.

## CLI

Depois do Quickstart:

````markdown
## Usage

```sh
project search "./src" --pattern "needle"
```

Expected: a short, real snippet of stdout (redact paths from your home directory).

## Why this, and why not

**Use it when** three bullets you can defend.

**Do not use it when** the honest counterpart: a POSIX tool is enough, a feature is missing.

## Comparison

Only if you measured it yourself: machine, corpus, exact commands, and the note that one run is not a benchmark suite.

| Tool | Command | Result | Notes |
| --- | --- | --- | --- |
````

Com binários: link para a página de Releases no Install.

## App mobile (Flutter, React Native / Expo)

````markdown
## Screenshots

| Home (en) | Home (pt-BR) | Home (es) |
| --- | --- | --- |
| ![Home in English](docs/screenshots/home-en.png) | ![Home in Portuguese](docs/screenshots/home-pt-BR.png) | ![Home in Spanish](docs/screenshots/home-es.png) |

## Run on a device or emulator

```sh
flutter pub get && flutter test && flutter run   # Flutter
npx expo start                                   # Expo / React Native
```

Expected: the app opens on the emulator; the first screen matches the hero.

## Permissions and privacy

Which permissions, why, and how the user turns the feature off.
````

Não afirmar publicação em loja só porque o CI compilou; não usar badge Expo Go se o app não roda nele.

## API / serviço

O Quickstart vira três subseções:

````markdown
## Quickstart

### Create it

A minimal route in a fenced block.

### Run it

```sh
# e.g. npm run dev | wrangler dev | uv run fastapi dev
```

Expected: the real "listening on http://127.0.0.1:..." line.

### Check it

```sh
curl -s http://127.0.0.1:8000/health
```

Expected: `{"ok": true}`, plus a real screenshot of the interactive docs page you ship.
````

O que a API não persiste entra em What it is not / Privacy.

## Biblioteca / SDK / MCP

````markdown
## Quickstart

```sh
# package install
```

```ts
// 10-20 lines that compile: import, one call, the value you get back
```

## Examples

Link a folder of runnable examples.

## API shape

A short table or a few signatures; the full reference lives in docs.
````
