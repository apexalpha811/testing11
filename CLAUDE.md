# Claude Instructions

## Token Efficiency

Always prefer the most token-efficient tool for the job:

- Use `playwright` CLI (available at `/opt/node22/bin/playwright`) for screenshots, DOM inspection, navigation checks, and any scripted browser interaction — do NOT use browser/Chrome tools for these
- Only fall back to interactive browser tools when the task genuinely requires real-time visual judgment that cannot be scripted
