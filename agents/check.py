"""Validate the task catalog against local packages. Run from a trusted checkout."""
import argparse
import json
import os
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parent.parent


def require(ok, message):
    if not ok:
        raise SystemExit(message)


def blood(directory, *args):
    return subprocess.run(
        ["blood", *args], cwd=directory, check=True, stdout=subprocess.PIPE,
        text=True, env={**os.environ, "BLOOD_NO_VERDICT_CACHE": "1"},
    ).stdout


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("group", choices=["examples", "advanced", "all"], default="all", nargs="?")
    group = parser.parse_args().group
    catalog = json.loads((ROOT / "agents/index.json").read_text())
    version = catalog["blood_version"]
    require(blood(ROOT, "--version").split()[1] == version, f"Expected Blood {version}")
    paths = {p.relative_to(ROOT).as_posix() for d in ("examples", "advanced")
             for p in (ROOT / d).glob("*/main.blood")}
    entries = catalog["examples"]
    require({x["source"] for x in entries} == paths, "Catalog and source paths differ")
    require(len(entries) == len(paths) == len({x["package"] for x in entries}), "Duplicate entry")
    checked = 0
    for entry in entries:
        name = entry["package"]
        section, folder, _ = entry["source"].split("/")
        if group not in ("all", section):
            continue
        print(f"Checking {section}/{name}", flush=True)
        require(name == folder and re.fullmatch(r"[a-z][a-z0-9_]*", name), "Invalid package")
        require(entry["intent"] and entry["intent_es"] and entry["concepts"], "Missing metadata")
        path = ROOT / section / name
        cwd = ROOT if section == "examples" else path
        require(entry["cwd"] == cwd.relative_to(ROOT).as_posix(), "Wrong working directory")
        require(entry["verify"] == f"blood test {name}", "Wrong test command")
        require(entry["run"] == f"blood run {name}.main", "Wrong run command")
        if (path / "package.lock").exists():
            blood(cwd, "pkg", "fetch", "--frozen")
        signatures = blood(cwd, "map", "--sig", name + ".*")
        # The package-scoped map prints exported public names without a namespace.
        symbol = re.escape(entry["function"])
        prefix = rf"(?:\bfn {re.escape(name)}\.|\bpub fn )"
        require(re.search(rf"{prefix}{symbol}(?:<[^\n]*>)?\(", signatures),
                f"Unknown function {name}.{entry['function']}")
        blood(cwd, "test", name)
        output = blood(cwd, "run", name + ".main")
        for filename in ("README.md", "README.es.md"):
            guide = (path / filename).read_text()
            require(f"blood test {name}\nblood run {name}.main" in guide or
                    f"blood run {name}.main\nblood test {name}" in guide, f"{filename} commands differ")
            expected = re.search(r"^```text\n(.*?)^```", guide, re.M | re.S)
            require(expected and expected[1] == output, f"{filename} output differs")
        checked += 1
    require(checked, "No packages selected")
    print(f"Verified {checked} packages with Blood {version}")


if __name__ == "__main__":
    main()
