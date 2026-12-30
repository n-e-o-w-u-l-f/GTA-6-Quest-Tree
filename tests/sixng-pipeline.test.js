import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, chmodSync, readFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const runner = join(root, "tools/run_sixng_map_bake.sh");
const installer = join(root, "tools/build_sixng_omarchy.sh");
const planner = join(root, "tools/plan_sixng_aerial.py");
const sha = "9e559a6c09fb6162d47a2f7368bc610582073c5f7cf067f4ce18f4a658e4bad4";

function executable(path, source) {
  writeFileSync(path, source, { mode: 0o755 });
  chmodSync(path, 0o755);
}

function fixture() {
  const dir = mkdtempSync(join(tmpdir(), "gta6-sixng-test-"));
  const bin = join(dir, "bin");
  const game = join(dir, "game");
  const work = join(dir, "work");
  mkdirSync(bin);
  mkdirSync(game);
  mkdirSync(work);
  return { dir, bin, game, work };
}

test("map runner blocks before baking when the full placements index is missing", () => {
  const f = fixture();
  try {
    executable(join(f.bin, "sixng"), `#!/usr/bin/env bash
set -euo pipefail
if [[ "$1" == info ]]; then exit 0; fi
if [[ "$1" == world && "$2" == all ]]; then exit 0; fi
exit 9
`);
    executable(join(f.bin, "sixng-gui"), "#!/usr/bin/env bash\nexit 0\n");
    executable(join(f.bin, "python3"), "#!/usr/bin/env bash\nexit 0\n");
    const result = spawnSync("bash", [runner], {
      encoding: "utf8",
      env: {
        ...process.env,
        PATH: f.bin + ":" + process.env.PATH,
        SIXNG_GAME: f.game,
        SIXNG_WORK: f.work,
        SIXNG_BIN_DIR: f.bin
      }
    });
    assert.equal(result.status, 3);
    assert.match(result.stderr, /required full placements index/);
    assert.equal(readFileSync(join(f.work, "out"), { flag: "a+" }).length, 0);
  } finally {
    rmSync(f.dir, { recursive: true, force: true });
  }
});

test("map runner bakes and hands off only after placements and meta.json exist", () => {
  const f = fixture();
  try {
    executable(join(f.bin, "sixng"), `#!/usr/bin/env bash
set -euo pipefail
if [[ "$1" == info ]]; then exit 0; fi
if [[ "$1" == world && "$2" == all ]]; then
  mkdir -p "$SIXNG_WORK/out/placements/levels"
  printf '{"fixture":true}\\n' > "$SIXNG_WORK/out/placements/levels/index.jsonl"
  exit 0
fi
exit 9
`);
    executable(join(f.bin, "sixng-gui"), `#!/usr/bin/env bash
set -euo pipefail
mkdir -p "$SIXNG_WORK/map"
printf '{"fixture":true}\\n' > "$SIXNG_WORK/map/meta.json"
`);
    const argsFile = join(f.dir, "import-args.txt");
    executable(join(f.bin, "python3"), `#!/usr/bin/env bash
set -euo pipefail
printf '%s\\n' "$*" > "\${IMPORT_ARGS_FILE}"
`);
    const result = spawnSync("bash", [runner], {
      encoding: "utf8",
      env: {
        ...process.env,
        PATH: f.bin + ":" + process.env.PATH,
        SIXNG_GAME: f.game,
        SIXNG_WORK: f.work,
        SIXNG_BIN_DIR: f.bin,
        IMPORT_ARGS_FILE: argsFile
      }
    });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /SIXNG_MAP_IMPORT_OK/);
    assert.match(readFileSync(argsFile, "utf8"), /import_sixng_map\.py/);
  } finally {
    rmSync(f.dir, { recursive: true, force: true });
  }
});

test("installer does not trust pre-existing binaries without the pinned release marker", () => {
  const f = fixture();
  try {
    executable(join(f.bin, "sixng"), "#!/usr/bin/env bash\nexit 0\n");
    executable(join(f.bin, "sixng-gui"), "#!/usr/bin/env bash\nexit 0\n");
    const curl = join(f.dir, "curl-called");
    executable(join(f.bin, "curl"), `#!/usr/bin/env bash
: > "\${CURL_MARKER}"
exit 77
`);
    const result = spawnSync("bash", [installer], {
      encoding: "utf8",
      env: {
        ...process.env,
        PATH: f.bin + ":" + process.env.PATH,
        SIXNG_BIN_DIR: f.bin,
        CURL_MARKER: curl
      }
    });
    assert.equal(result.status, 77);
    assert.match(result.stdout, /Downloading official SixNG/);
  } finally {
    rmSync(f.dir, { recursive: true, force: true });
  }
});

test("installer accepts an existing install only with the exact pinned release marker", () => {
  const f = fixture();
  try {
    executable(join(f.bin, "sixng"), "#!/usr/bin/env bash\nexit 0\n");
    executable(join(f.bin, "sixng-gui"), "#!/usr/bin/env bash\nexit 0\n");
    writeFileSync(join(f.bin, ".sixng-release-sha256"), sha + "\n");
    const curl = join(f.dir, "curl-called");
    executable(join(f.bin, "curl"), `#!/usr/bin/env bash
: > "\${CURL_MARKER}"
exit 77
`);
    const result = spawnSync("bash", [installer], {
      encoding: "utf8",
      env: {
        ...process.env,
        PATH: f.bin + ":" + process.env.PATH,
        SIXNG_BIN_DIR: f.bin,
        CURL_MARKER: curl
      }
    });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /release marker verified/);
    assert.throws(() => readFileSync(curl));
  } finally {
    rmSync(f.dir, { recursive: true, force: true });
  }
});


test("aerial capture planner uses the pinned GUI binary and hides interface overlays", () => {
  const f = fixture();
  try {
    const manifest = {
      status: "ready",
      source: { tool: "SixNG" },
      maxZoom: 6,
      world: { x0: -10240, y1: 10496, widthMeters: 15872, heightMeters: 19200 }
    };
    const manifestPath = join(f.dir, "manifest.json");
    const planPath = join(f.dir, "aerial-plan.json");
    const pinnedBin = join(f.dir, "pinned-sixng");
    mkdirSync(pinnedBin);
    writeFileSync(manifestPath, JSON.stringify(manifest));
    const result = spawnSync("python3", [
      planner, "--manifest", manifestPath, "--output", planPath, "--mpp", "1.0", "--size", "1024"
    ], {
      encoding: "utf8",
      env: { ...process.env, SIXNG_BIN_DIR: pinnedBin }
    });
    assert.equal(result.status, 0, result.stderr);
    const plan = JSON.parse(readFileSync(planPath, "utf8"));
    assert.equal(plan.captures[0].command[0], join(pinnedBin, "sixng-gui"));
    assert.ok(plan.captures[0].command.includes("--no-windows"));
    assert.equal(plan.status, "planned_not_calibrated");
  } finally {
    rmSync(f.dir, { recursive: true, force: true });
  }
});


test("installer writes the pinned checksum marker as one exact line", () => {
  const f = fixture();
  try {
    executable(join(f.bin, "curl"), [
      "#!/usr/bin/env bash",
      "set -euo pipefail",
      "while (($#)); do",
      "  if [[ \"$1\" == --output ]]; then",
      "    shift",
      "    : > \"$1\"",
      "    exit 0",
      "  fi",
      "  shift",
      "done",
      "exit 2"
    ].join("\\n"));
    executable(join(f.bin, "sha256sum"), "#!/usr/bin/env bash\\nexit 0\\n");
    executable(join(f.bin, "tar"), [
      "#!/usr/bin/env bash",
      "set -euo pipefail",
      "dest=\"\"",
      "while (($#)); do",
      "  if [[ \"$1\" == -C ]]; then",
      "    shift",
      "    dest=\"$1\"",
      "  fi",
      "  shift",
      "done",
      "mkdir -p \"$dest/release\"",
      "printf '#!/usr/bin/env bash\\nexit 0\\n' > \"$dest/release/sixng\"",
      "printf '#!/usr/bin/env bash\\nexit 0\\n' > \"$dest/release/sixng-gui\"",
      "chmod +x \"$dest/release/sixng\" \"$dest/release/sixng-gui\""
    ].join("\\n"));
    const result = spawnSync("bash", [installer], {
      encoding: "utf8",
      env: {
        ...process.env,
        PATH: f.bin + ":" + process.env.PATH,
        SIXNG_BIN_DIR: f.bin
      }
    });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(readFileSync(join(f.bin, ".sixng-release-sha256"), "utf8"), sha + "\\n");

    const curlMarker = join(f.dir, "curl-called");
    executable(join(f.bin, "curl"), "#!/usr/bin/env bash\\n: > \"$CURL_MARKER\"\\nexit 77\\n");
    const secondRun = spawnSync("bash", [installer], {
      encoding: "utf8",
      env: {
        ...process.env,
        PATH: f.bin + ":" + process.env.PATH,
        SIXNG_BIN_DIR: f.bin,
        CURL_MARKER: curlMarker
      }
    });
    assert.equal(secondRun.status, 0, secondRun.stderr);
    assert.match(secondRun.stdout, /release marker verified/);
    assert.equal(existsSync(curlMarker), false);
  } finally {
    rmSync(f.dir, { recursive: true, force: true });
  }
});
