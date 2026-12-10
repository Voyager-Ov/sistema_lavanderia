#!/usr/bin/env python3
"""
generate_graph.py
Escanea los nodos Markdown en docs/cerebro/nodos/, extrae el frontmatter YAML y los enlaces,
valida aristas, calcula conectividad y genera diagramas Mermaid para el Segundo Cerebro
de Alquimia Lavandería (sin dependencias externas).
"""

import os
import re
import sys
from collections import defaultdict


def parse_simple_yaml(yaml_text):
    data = {}
    current_key = None

    for line in yaml_text.splitlines():
        line_clean = line.strip()
        if not line_clean or line_clean.startswith("#"):
            continue

        if line_clean.startswith("- "):
            val = line_clean[2:].strip().strip('"').strip("'")
            if current_key:
                if not isinstance(data.get(current_key), list):
                    data[current_key] = []
                data[current_key].append(val)
            continue

        if ":" in line_clean:
            key, val = line_clean.split(":", 1)
            key = key.strip()
            val = val.strip()
            current_key = key

            if not val:
                data[key] = []
            elif val.startswith("[") and val.endswith("]"):
                items = [
                    x.strip().strip('"').strip("'")
                    for x in val[1:-1].split(",")
                    if x.strip()
                ]
                data[key] = items
            else:
                clean_val = val.strip('"').strip("'")
                if clean_val.lower() == "true":
                    clean_val = True
                elif clean_val.lower() == "false":
                    clean_val = False
                elif clean_val.isdigit():
                    clean_val = int(clean_val)
                data[key] = clean_val

    return data


def parse_markdown_node(filepath):
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    match = re.match(r"^---\s*\n(.*?)\n---\s*\n(.*)$", content, re.DOTALL)
    if not match:
        return None, content

    yaml_block = match.group(1)
    body = match.group(2)
    return parse_simple_yaml(yaml_block), body


def build_graph(nodes_dir):
    nodes = {}
    edges = []

    if not os.path.exists(nodes_dir):
        return nodes, edges

    for fname in sorted(os.listdir(nodes_dir)):
        if not fname.endswith(".md"):
            continue
        fpath = os.path.join(nodes_dir, fname)
        meta, _ = parse_markdown_node(fpath)
        if not meta or "id" not in meta:
            continue

        node_id = str(meta["id"])
        nodes[node_id] = {"meta": meta, "file": fname, "path": fpath}

    for node_id, data in nodes.items():
        meta = data["meta"]
        for target in meta.get("depende_de", []) or []:
            edges.append(
                {
                    "source": node_id,
                    "target": str(target),
                    "type": "depende_de",
                    "label": "depende de",
                }
            )
        for target in meta.get("conectado_con", []) or []:
            edges.append(
                {
                    "source": node_id,
                    "target": str(target),
                    "type": "conectado_con",
                    "label": "conecta con",
                }
            )

    return nodes, edges


def sanitize_mermaid_id(raw_id):
    return re.sub(r"[^A-Za-z0-9_]", "_", str(raw_id))


def sanitize_label(text):
    return str(text).replace('"', "'").replace("[", "(").replace("]", ")")


def get_node_style(meta):
    tipo = str(meta.get("tipo", "")).lower()
    if tipo in ("objetivo", "estudio-inicial"):
        return "inicio"
    if tipo in ("subdominio", "arquitectura"):
        return "arquitectura"
    return "historia"


def generate_mermaid_diagram(nodes, edges, sprint_filter=None):
    lines = [
        "flowchart TD",
        "    classDef inicio fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#92400e;",
        "    classDef arquitectura fill:#dbeafe,stroke:#2563eb,stroke-width:2px,color:#1e40af;",
        "    classDef historia fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#166534;",
        "    classDef external fill:#f8fafc,stroke:#94a3b8,stroke-dasharray: 4 4,color:#475569;",
    ]

    filtered_nodes = {
        nid: ndata
        for nid, ndata in nodes.items()
        if sprint_filter is None or ndata["meta"].get("sprint") == sprint_filter
    }

    for nid, ndata in filtered_nodes.items():
        meta = ndata["meta"]
        sid = sanitize_mermaid_id(nid)
        title = sanitize_label(meta.get("titulo", nid))
        status = sanitize_label(meta.get("estado", "Pendiente"))
        style = get_node_style(meta)
        lines.append(f'    node_{sid}["{nid}: {title} - {status}"]:::{style}')

    drawn_edges = set()
    external_drawn = set()
    for edge in edges:
        s, t = edge["source"], edge["target"]
        if s not in filtered_nodes:
            continue
        edge_key = f"{s}->{t}:{edge['type']}"
        if edge_key in drawn_edges:
            continue
        drawn_edges.add(edge_key)

        s_id = sanitize_mermaid_id(s)
        t_id = sanitize_mermaid_id(t)
        label = sanitize_label(edge["label"])

        if t in filtered_nodes:
            arrow = "-->" if edge["type"] == "depende_de" else "-.->"
            lines.append(f'    node_{s_id} {arrow}|"{label}"| node_{t_id}')
        else:
            if t_id not in external_drawn:
                external_drawn.add(t_id)
                t_title = sanitize_label(nodes[t]["meta"].get("titulo", t) if t in nodes else f"{t} (Pendiente)")
                lines.append(f'    ext_{t_id}["{t}: {t_title}"]:::external')
            lines.append(f'    node_{s_id} -.->|"{label}"| ext_{t_id}')

    return "\n".join(lines)


def compute_metrics(nodes, edges):
    degree = defaultdict(int)
    missing_targets = []
    for edge in edges:
        degree[edge["source"]] += 1
        if edge["target"] in nodes:
            degree[edge["target"]] += 1
        else:
            missing_targets.append((edge["source"], edge["target"], edge["type"]))

    orphans = [nid for nid in nodes if degree[nid] == 0]
    sprints = sorted(
        {
            ndata["meta"].get("sprint")
            for ndata in nodes.values()
            if isinstance(ndata["meta"].get("sprint"), int)
        }
    )
    return degree, orphans, missing_targets, sprints


def find_repo_base():
    cwd = os.getcwd()
    if os.path.exists(os.path.join(cwd, "docs", "cerebro", "nodos")):
        return cwd
    curr = os.path.dirname(os.path.abspath(__file__))
    while curr:
        if os.path.exists(os.path.join(curr, "docs", "cerebro", "nodos")):
            return curr
        parent = os.path.dirname(curr)
        if parent == curr:
            break
        curr = parent
    return cwd


def main():
    base_dir = find_repo_base()
    cerebro_dir = os.path.join(base_dir, "docs", "cerebro")
    nodes_dir = os.path.join(cerebro_dir, "nodos")
    output_md = os.path.join(cerebro_dir, "grafo-conectividad.md")

    nodes, edges = build_graph(nodes_dir)
    degree, orphans, missing_targets, sprints = compute_metrics(nodes, edges)

    print("==========================================================")
    print("Segundo Cerebro - Alquimia Lavanderia")
    print("==========================================================")
    print(f"Nodos indexados: {len(nodes)}")
    print(f"Aristas indexadas: {len(edges)}")
    print(f"Sprints detectados: {sprints}")
    print(f"Nodos aislados (grado 0): {orphans}")
    print(f"Referencias faltantes: {missing_targets}")

    for nid, d in nodes.items():
        m = d["meta"]
        print(
            f" - [{nid}] {m.get('titulo')} | Tipo: {m.get('tipo')} | Sprint: {m.get('sprint')} | Grado: {degree[nid]}"
        )

    mermaid_all = generate_mermaid_diagram(nodes, edges, sprint_filter=None)

    if "--write" in sys.argv:
        md_parts = [
            "# Grafo de Conectividad - Segundo Cerebro (Alquimia Lavandería)",
            "",
            f"- **Nodos indexados:** {len(nodes)}",
            f"- **Aristas indexadas:** {len(edges)}",
            f"- **Nodos aislados:** {len(orphans)}",
            f"- **Referencias rotas:** {len(missing_targets)}",
            "",
            "## Vista Global del Grafo",
            "",
            "```mermaid",
            mermaid_all,
            "```",
            "",
        ]
        for sp in sprints:
            sp_diagram = generate_mermaid_diagram(nodes, edges, sprint_filter=sp)
            md_parts.extend(
                [
                    f"## Vista Sprint {sp}",
                    "",
                    "```mermaid",
                    sp_diagram,
                    "```",
                    "",
                ]
            )

        with open(output_md, "w", encoding="utf-8") as f:
            f.write("\n".join(md_parts))
        print(f"\nArchivo actualizado: {output_md}")

    if missing_targets:
        sys.exit(1)


if __name__ == "__main__":
    main()
