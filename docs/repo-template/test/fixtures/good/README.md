<div align="center">

<h1>sample-tool</h1>

<p><b>Counts words in a text file.</b><br />For people who want one number without opening an editor.</p>

<img src="../assets/hero.png" alt="Terminal showing sample-tool printing 42 for a file" width="760">

</div>

## What it is

A small command that prints the word count of a file.

## What it is not

Not a linguistic analyzer. It splits on whitespace only.

## Quickstart

```sh
git clone https://github.com/edsoncantuaria/sample-tool
cd sample-tool
./count.sh README.md
```

Expected: a single integer.

## Install

Copy `count.sh` somewhere on your `PATH`.

## How to test

```sh
sh tests/run.sh
```

## Decisions

Plain shell: no dependency to install.

## License

MIT. See [the fixture asset](../assets/hero.png).
