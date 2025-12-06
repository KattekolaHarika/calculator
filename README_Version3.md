# Calculator Project

A simple, beginner-friendly calculator project with three implementations:

- Python (console)
- Node.js (console)
- Web (HTML + JavaScript)

Each implementation supports basic arithmetic (addition, subtraction, multiplication, division) and more (power, modulus, integer division where available). The project includes input validation and a small, safe expression evaluator for the Python version.

Short description (one-liner):
A lightweight calculator project with Python, Node.js, and browser implementations — great for learning parsing, validation, and UI.

Features
- Evaluate arithmetic expressions (e.g., 2+3*4, (1+2)**3)
- Input validation to prevent accidental code execution
- Console interfaces (Python & Node) and an interactive web UI
- Easy to extend with scientific functions, history, themes, or keyboard shortcuts

Included files
- README.md (this file)
- .gitignore
- LICENSE (MIT)
- python/calculator.py
- node/index.js
- node/package.json
- web/index.html
- web/style.css
- web/script.js

Run instructions
- Python: Requires Python 3.7+. Run python/python3 python/calculator.py
- Node.js: Requires Node 14+. From the node/ folder: node index.js
- Web: Open web/index.html in a browser or serve the web/ folder with a static server

Next steps you might want
- Add scientific functions (sin, cos, log) via a math library
- Add persistent history or memory (M+, M-)
- Add tests and CI workflow
- Package as a Git repository and push to GitHub

License: MIT