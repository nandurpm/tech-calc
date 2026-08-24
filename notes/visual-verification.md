# Local visual verification

The local workbench at `http://127.0.0.1:4078` rendered all eight categories with search, category filter, favorite, recent-calculation, calculation-history, example, reset, and copy controls. The default Ohm’s law configuration displayed `2 A`, `12 Ω`, `V = I × R`, and `24 V`.

Selecting the balanced three-phase calculator changed the same configuration-driven panel to line-to-line voltage, line current, and power-factor inputs with explicit units. The stated example produced `5.54256258 kW`, showed the formula, and exposed its balanced-system assumptions.

On 2026-08-24, the regenerated report at `http://127.0.0.1:4091` rendered the expanded calculator library, including apparent/reactive power, line-current, voltage-drop, THD-I, and harmonic RMS entries. Selecting balanced three-phase apparent power presented the two explicit inputs, the stated `S = √3 × VL × IL` formula, the balanced-system limitation, and the expected `6.92820323 kVA` result for `400 V` and `10 A`.

The persisted dark-mode control switched the full desktop workbench to a dark surface while retaining readable text, field borders, action controls, assumptions, and result contrast. The optional encrypted synchronization panel clearly states that local data remains the default, passwords/tokens are not saved, and no transfer is automatic.

A `390 × 844` narrow-viewport capture saved as `notes/screenshots/mobile-390.png` confirmed that the hero, theme control, warning, search/category controls, and favorite filter stack cleanly without horizontal clipping. The calculator form and action controls use the same mobile breakpoint and are configured to collapse to one column or wrap as necessary.

The local browser check also attempted an encrypted export with the confirmation checkbox cleared. It returned `Confirm the explicit transfer notice before continuing.` before a package could be created, confirming the explicit-consent guardrail.

Using a disposable in-memory test passphrase and explicit consent, the same export control completed with `Encrypted package downloaded. Upload it to a cloud provider only if you choose.` This verified browser-side package generation without configuring or contacting a remote endpoint.
