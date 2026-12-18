# bina-go

Go sub-project managed by **go modules**.

## Setup

```bash
go mod verify
go test ./...
govulncheck ./...
```

## Rules

- `go.sum` is committed and MUST be updated for any dependency change.
- `replace` directives require review and justification in the PR.
