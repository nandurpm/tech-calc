# Tech Calc

**Tech Calc** is a portable, browser-local technical calculator workbench. A single calculator registry drives each calculator’s category, exact input units, formula, validation, result, explanation, worked example, and assumptions in both the CLI and local browser report.

> **Unit and safety boundary:** Enter values only in the exact units shown beside each field. Tech Calc does **not** perform hidden unit conversion. Its simplified formulas are educational aids, not a substitute for approved design analysis, measurement, equipment limits, documentation, standards, or qualified review.

## Calculator coverage

| Category | Included calculators | Important boundary |
|---|---|---|
| Electrical | Ohm’s-law voltage | DC or resistive AC magnitude relationship only. |
| Electronics | Resistor-divider output | Ideal, unloaded divider. |
| Power | Balanced three-phase real, apparent, and reactive power; line current from real power; three-phase voltage-drop estimate | Balanced sinusoidal approximations. Voltage-drop output is **not** a conductor-sizing or compliance decision. |
| Harmonics | Entered-order current THD-I; RMS current with entered harmonics | Uses only 3rd, 5th, 7th, and 9th RMS components supplied by the user. It is not a full-spectrum measurement, power-quality compliance assessment, or instrument replacement. |
| Energy | kWh from stated power and runtime | Constant-power assumption. |
| Motors | Synchronous speed | Ideal rotating-field speed; slip excluded. |
| Networking | Traditional IPv4 usable hosts | `/0` through `/30` traditional convention. |
| Components | Capacitor reactance | Ideal sinusoidal steady-state model. |
| Unit conversion | Celsius to Fahrenheit | Scale conversion only. |

## Local Linux and Windows use

Install **Node.js 22+** and pnpm. This is a portable local application, not a hosted service or native installer, and has no public website URL.

| Task | Linux / macOS shell | Windows PowerShell or Command Prompt |
|---|---|---|
| List calculators | `./run-local.sh list` | `run-local.cmd list` |
| Run apparent-power example | `./run-local.sh calculate threePhaseApparentPower --lineVoltage 400 --lineCurrent 10` | `run-local.cmd calculate threePhaseApparentPower --lineVoltage 400 --lineCurrent 10` |
| Generate the local browser workbench | `./run-local.sh demo --out reports/demo` | `run-local.cmd demo --out reports\demo` |
| Serve locally | `./run-local.sh serve reports/demo --port=4077` | `run-local.cmd serve reports\demo --port=4077` |

The preview server binds only to `127.0.0.1`; choose any available port by changing `--port`. The responsive browser workbench includes a persisted light/dark theme control, keyboard-reachable controls, explicit units, favorites, recents, local history, copy, and reset actions.

## Local-first data and optional encrypted synchronization

Favorites and the most recent 30 calculations stay in this browser’s `localStorage` by default. Tech Calc neither creates an account nor sends data automatically. The synchronization panel offers both of the following user-controlled paths.

| Option | What happens | Privacy and setup boundary |
|---|---|---|
| **Encrypted package export/import** | The browser creates or reads a JSON package encrypted with AES-GCM. You may manually place the file in any cloud drive you choose. | A passphrase of at least 12 characters is required. The passphrase is not stored. Cloud-drive sharing, retention, and access controls remain your responsibility. |
| **Explicit HTTPS endpoint push/pull** | The browser sends or retrieves the same encrypted package using a manually entered HTTPS endpoint. | The endpoint must support browser CORS plus `GET` and `PUT`; any token stays only in page memory. No endpoint, token, or passphrase is retained in `localStorage`. |

Before an export, push, or pull, the user must tick the displayed confirmation box. The package contains only calculator favorites and up to 30 saved calculation records; it does not include application credentials. A wrong passphrase or an unsupported package is rejected. Use a unique passphrase and an endpoint you administer or trust. Tech Calc does not provide identity management, endpoint provisioning, account recovery, conflict resolution, or a guarantee that a third-party cloud endpoint is secure.

## Validation

```bash
pnpm install
pnpm test
pnpm check
pnpm demo
```

The automated suite covers calculator categories, formulas, units, invalid input guardrails, advanced three-phase results, entered-harmonic THD/RMS calculations, and the local workbench’s theme/sync contract. `notes/visual-verification.md` records desktop, dark-theme, mobile, and consent-guardrail checks.

## License

MIT.

## Live Render Demo

A responsive, synthetic/demo report is available at [https://tech-calc.onrender.com](https://tech-calc.onrender.com). The hosted view is read-only and preserves the repository's documented local-first boundaries.

<!-- render-live-url:https://tech-calc.onrender.com -->

<!-- clear-use-guide -->
## Clear use guide

### Install

Use Node.js 22 or newer, clone this repository, and install its dependencies:

```bash
git clone https://github.com/nandurpm/tech-calc.git
cd tech-calc
pnpm install
```

### Open it locally

Start the local web/report server:

```bash
pnpm start
```

Then open the URL printed by the terminal. The production report hosts use http://localhost:4080 unless a different PORT value is set. To choose another port, use PORT=5050 pnpm start on Linux/macOS or set PORT=5050 && pnpm start in Windows Command Prompt.


### Use the hosted version

**Live URL:** [https://tech-calc.onrender.com](https://tech-calc.onrender.com)

The hosted version is a browser-friendly report or application view. It runs on Render’s free tier, so the first request after inactivity can take longer while the instance starts.

### Windows and Linux

The same Node.js commands work in Windows PowerShell, Windows Command Prompt, and a Linux terminal. Use the platform-specific port command above only when you need a non-default local port.

### Important scope

This project follows its existing local-first and read-only boundaries. Demo/report content is generated or supplied through the documented local workflow; a hosted page does not provide hidden access to your device, private files, hardware, accounts, or network.

## Project structure

| Path | Responsibility |
|---|---|
| [`notes/`](notes/README.md) | Contains design verification notes and screenshots that support maintainers but are not loaded by the application at runtime. |
| [`src/`](src/README.md) | Contains the production implementation of Tech Calc: command handling, domain rules, storage, reports, and local serving as applicable. |
| [`tests/`](tests/README.md) | Contains automated regression tests for Tech Calc's public behavior and important safety constraints. |

Important root files include `package.json` for supported commands, `run-local.sh` and `run-local.cmd` where present for platform launchers, and this README as the primary developer entry point.

## Documentation map

- [`notes/README.md`](notes/README.md) — Contains design verification notes and screenshots that support maintainers but are not loaded by the application at runtime.
- [`src/README.md`](src/README.md) — Contains the production implementation of Tech Calc: command handling, domain rules, storage, reports, and local serving as applicable.
- [`tests/README.md`](tests/README.md) — Contains automated regression tests for Tech Calc's public behavior and important safety constraints.

