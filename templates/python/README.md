# bina-python

Python sub-project managed by **uv** (0.12+).

## Setup

```bash
uv sync --frozen
uv run pytest
```

## Rules

- `uv.lock` is committed and MUST be updated for any dependency change.
- `pip`, `pipenv`, `poetry`, `requirements.txt` are forbidden.
- Python version is pinned in `.python-version`.
