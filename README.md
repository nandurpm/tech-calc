# Tech Calc

**Tech Calc** is a portable, browser-local engineering calculator platform. Calculator definitions drive their category, inputs, units, formula, validation, result, explanation, worked example, and assumptions consistently.

> **Unit and safety boundary:** Enter values only in the exact units shown beside each field. The platform does **not** perform hidden unit conversion. Simplified formulas are educational aids, not a substitute for approved design analysis, measurement, equipment limits, documentation, standards, or qualified review.

| Category | Included calculator |
|---|---|
| Electrical | Ohm’s law voltage |
| Electronics | Resistor-divider output |
| Power | Balanced three-phase real power |
| Energy | kWh from stated power and runtime |
| Motors | Synchronous speed |
| Networking | Traditional IPv4 usable hosts |
| Components | Capacitor reactance |
| Unit conversion | Celsius to Fahrenheit |

## Local Linux and Windows use

Install **Node.js 22+** and pnpm. This is a portable local application, not a hosted service or native installer, and has no public website URL.

| Task | Linux / macOS shell | Windows PowerShell or Command Prompt |
|---|---|---|
| List calculators | `./run-local.sh list` | `run-local.cmd list` |
| Run Ohm’s law example | `./run-local.sh calculate ohmsVoltage --current 2 --resistance 12` | `run-local.cmd calculate ohmsVoltage --current 2 --resistance 12` |
| Generate the local browser workbench | `./run-local.sh demo --out reports/demo` | `run-local.cmd demo --out reports\demo` |
| Serve locally | `./run-local.sh serve reports/demo --port=4077` | `run-local.cmd serve reports\demo --port=4077` |

The preview server binds only to `127.0.0.1`. Favorites, recents, and history use browser `localStorage`; no calculation history is sent to a server.

## Validation

```bash
pnpm install
pnpm test
pnpm check
pnpm demo
```

Tests cover every calculator’s formula and output unit, invalid values, category coverage, and the local workbench contract.

## License

MIT.
