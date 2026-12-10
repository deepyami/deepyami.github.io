"""Build Pages from the owner's open content issues using the pinned Gmeek CLI."""
import html
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
from html.parser import HTMLParser

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "_site"
LEGACY = {2: "shadow", 3: "forest", 4: "cities", 5: "field-notes", 6: "canopy-notes", 7: "blank-page"}
SECTIONS = {"about", "projects", "journal"}


class PlainText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []

    def handle_data(self, data):
        self.parts.append(data)


def run_gmeek(work):
    # Gmeek's full rebuild writes its own docs, backups and README in its workspace.
    # Isolate it so the custom site and repo README are never overwritten.
    source = ROOT / ".gmeek"
    cli = (source / "Gmeek.py").read_text()
    cli = cli.replace("issues=self.repo.get_issues()", """issues=(i for i in self.repo.get_issues() if not i.pull_request
                  and i.user.login == self.repo.owner.login
                  and any(label.name in {'about','projects','journal'} for label in i.labels))""")
    # Numbered backups keep two issues with the same title independent.
    cli = cli.replace('self.backup_dir+mdFileName+".md"', 'self.backup_dir+issue["postUrl"].split("/")[-1].split(".")[0]+".md"', 1)
    cli = cli.replace('self.backup_dir+mdFileName+".md"', 'self.backup_dir+str(issue.number)+".md"')
    (work / "Gmeek.py").write_text(cli)
    shutil.copytree(source / "templates", work / "templates")
    (work / "templates/post.html").write_text("{{ blogBase.postBody }}")
    shutil.copy(ROOT / "config.json", work)
    # Use Popen without echoing the token-bearing command line on failure.
    result = subprocess.run([sys.executable, "Gmeek.py", os.environ["GH_TOKEN"], os.environ["GITHUB_REPOSITORY"]],
                            cwd=work, env={**os.environ, "GITHUB_WORKSPACE": str(work)})
    if result.returncode:
        raise SystemExit("Gmeek build failed")


def build(work):
    run_gmeek(work)
    posts = json.loads((work / "blogBase.json").read_text())["postListJson"]
    catalog = {"projects": [], "journal": []}
    about_body = ""
    about_title = "关于我"
    for key in sorted(posts, key=lambda k: int(k[1:])):
        post = posts[key]
        number = int(key[1:])
        section, = SECTIONS.intersection(post["labels"])
        body = (work / post["htmlDir"]).read_text()
        if section == "about":
            about_body, about_title = body, html.escape(post["postTitle"])
            continue
        markdown = (work / f"backup/{number}.md").read_text()
        marker = re.search(r"<!--\s*field-notes\s+(\{.*?\})\s*-->", markdown, re.S)
        meta = json.loads(marker[1]) if marker else {}
        paragraph = re.search(r"<p>(.*?)</p>", body, re.S)
        summary = PlainText()
        if paragraph:
            summary.feed(paragraph[1])
        item = dict(id=LEGACY.get(number, str(number)), title=post["postTitle"],
                    en=meta.get("en", ""), summary="".join(summary.parts)[:180],
                    tags=meta.get("tags", []), color=meta.get("color", "#1E3A5F" if section == "projects" else "#4A1C26"),
                    foil=meta.get("foil", "#F2E9D6" if section == "projects" else "#E9B3C6"),
                    html=body, sections=[])
        for field in ("image", "caption", "source", "demo"):
            if field in meta:
                item[field] = meta[field]
        if section == "journal":
            item["date"] = meta.get("date", post["createdDate"])
        catalog[section].append(item)
    catalog_path = work / "catalog.json"
    catalog_path.write_text(json.dumps(catalog, ensure_ascii=False))
    SITE.mkdir(exist_ok=False)
    for name in ("css", "js", "images"):
        shutil.copytree(ROOT / name, SITE / name)
    for name in ("index.html", "DESIGN.md"):
        shutil.copy(ROOT / name, SITE)
    about = (ROOT / "about.html").read_text()
    about = re.sub(r"<article>.*?</article>", lambda _: "<article>" + about_body + "</article>", about, flags=re.S)
    about = about.replace("<h1>关于我</h1>", f"<h1>{about_title}</h1>")
    (SITE / "about.html").write_text(about)
    subprocess.run(["node", "scripts/build-site.cjs"], cwd=ROOT, check=True,
                   env={**os.environ, "SITE_OUT": str(SITE), "SITE_CATALOG": str(catalog_path)})
    print(f"Generated {len(posts)} issues")


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as tmp:
        build(Path(tmp))
