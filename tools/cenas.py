"""Lê as cenas do vídeo animado de uma aula (content/mXX/NN-slug.cenas.txt).

O vídeo usa o MESMO áudio da aula. No .md, uma marca {nome} diz em que palavra a cena
começa; a marca não é falada nem mostrada. No .cenas.txt, cada marca vira um passo:

  == nome fundo     começa uma cena nova (limpa o palco). Fundos: quente azul verde noite rosa
  -- nome           continua na mesma cena
  == auto           volta para os cartões automáticos (frase atual em letra grande)

Comandos de cada passo (x e y em % do palco, medidos no centro do item; tam em % da largura):
  + id emoji x y tam "rótulo"          mostra um emoji
  + id caixa|texto|balao x y larg "texto"
  + id carta x y larg "título|nome nota|nome nota"
  + id barra x y larg "nome|valor de 0 a 100"
  + id nevoa x y tam "emoji|quantidade de ruído de 0 a 100"
  + id seta de para espessura "rótulo" liga dois itens
  > id x y [tam]    move          = id "texto"   troca o texto (aceita !cor nova)
  * id              destaca       / id           apaga um pouco       - id   tira
Enfeites no fim da linha: !ok !ruim !cor !pula !treme !pulsa !gira
"""
import re

FUNDOS = {"quente", "azul", "verde", "noite", "rosa"}
TIPOS = {"caixa", "texto", "balao", "carta", "barra", "nevoa", "seta"}
FLAGS = {"ok", "ruim", "cor", "pula", "treme", "pulsa", "gira"}
MARCA = re.compile(r"\{([a-z0-9-]+)\}")


def num(s):
    f = float(s)
    return int(f) if f == int(f) else f


def parse_cenas(path):
    passos, vivos = [], {}
    for n, raw in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        onde = f"{path.name}:{n}"
        texto = None
        m = re.search(r'"(.*)"', line)
        if m:
            texto = m.group(1)
            line = line[:m.start()] + line[m.end():]
        toks = line.split()
        flags = [t[1:] for t in toks if t.startswith("!")]
        toks = [t for t in toks if not t.startswith("!")]
        assert set(flags) <= FLAGS, f"{onde}: enfeite desconhecido {flags}"
        op, args = toks[0], toks[1:]
        if op in ("==", "--"):
            p = {"m": args[0], "ops": []}
            if op == "==":
                p["n"] = 1
                vivos = {}
                if len(args) > 1:
                    assert args[1] in FUNDOS, f"{onde}: fundo {args[1]}"
                    p["bg"] = args[1]
            if args[0].startswith("auto"):
                p["auto"] = 1
            passos.append(p)
            continue
        ops = passos[-1]["ops"]
        i = args[0]
        if op == "+":
            k = args[1]
            if k == "seta":
                assert args[2] in vivos and args[3] in vivos, f"{onde}: seta liga item que não existe"
                o = {"o": "+", "i": i, "k": k, "a": args[2], "b": args[3], "s": num(args[4]) if len(args) > 4 else 2}
            else:
                o = {"o": "+", "i": i, "k": k if k in TIPOS else "emoji", "x": num(args[2]), "y": num(args[3]), "s": num(args[4])}
                assert 0 <= o["x"] <= 100 and 0 <= o["y"] <= 100, f"{onde}: fora do palco"
                if o["k"] == "emoji":
                    o["e"] = k
                elif o["k"] != "nevoa":
                    assert o["x"] - o["s"] / 2 >= 0 and o["x"] + o["s"] / 2 <= 100, f"{onde}: '{i}' passa da borda"
            vivos[i] = 1
        else:
            assert i in vivos, f"{onde}: '{i}' não está no palco"
            o = {"o": op, "i": i}
            if op == ">":
                o["x"], o["y"] = num(args[1]), num(args[2])
                if len(args) > 3:
                    o["s"] = num(args[3])
            elif op == "-":
                del vivos[i]
            else:
                assert op in "=*/", f"{onde}: comando {op}"
        if texto is not None:
            o["t"] = texto
        if flags:
            o["f"] = flags
        ops.append(o)
    nomes = [p["m"] for p in passos]
    assert len(nomes) == len(set(nomes)), f"{path.name}: marca repetida"
    return passos
