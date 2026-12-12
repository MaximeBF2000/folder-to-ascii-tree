# folder-to-ascii-tree

Prints a folder's structure as an ASCII tree, ready to paste into a README, an issue or an LLM prompt.

```
├─ backend/
│  ├─ package.json
│  └─ src/
│     └─ index.ts
├─ frontend/
│  └─ ...
└─ README.md
```

## Usage

Requires Node.js and pnpm.

```bash
pnpm install
npx tsx cli.ts /path/to/folder
```

Save it to a file:

```bash
npx tsx cli.ts /path/to/folder > tree.txt
```

Or write it to `result_folder_to_ascii_code_tree.txt` (defaults to the current folder):

```bash
npx tsx main.ts /path/to/folder
```

[`result_folder_to_ascii_code_tree.txt`](result_folder_to_ascii_code_tree.txt) is this repository, generated that way.

Folders end with `/`. The contents of these folders are skipped (the folder itself is still listed): `node_modules`, `dist`, `build`, `.next`, `.git`, `.vscode`, `.cursor`, `.perso`, `icons`, `images`, `fonts`. Edit the list at the bottom of `cli.ts` to change it.
