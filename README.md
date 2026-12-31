# Estudo IA

App de estudos em áudio, offline, para a trilha "Engenheiro de IA". Ele é instalável no Android como PWA.

- `content/`: as aulas (Markdown), o quiz e o glossário de cada módulo.
- `content/mXX/*.cenas.txt`: as cenas do vídeo animado de cada aula, desenhadas no app sobre o mesmo áudio (sintaxe em `tools/cenas.py`).
- `video3d/`: as cenas 3D (Three.js), com personagens e objetos modelados por código. `src/index.js` lista as aulas que já têm versão 3D; as outras usam as cenas simples. Depois de mexer: `cd video3d && npm install && npm run build`, e então `tools/build.py`.
- `tools/build.py`: gera os áudios (voz neural pt-BR via `edge-tts`) e os dados do app em `docs/`.
- `docs/`: o site publicado no GitHub Pages.

Para gerar de novo depois de editar o conteúdo:

```
pip install edge-tts
python tools/build.py
```

O material foi criado com IA a partir dos temas da trilha. Não é o conteúdo oficial dos cursos.
