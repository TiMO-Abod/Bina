# t3-rust

Rust sub-project managed by **cargo**.

## Setup

```bash
cargo build --frozen
cargo test
cargo clippy -- -D warnings
cargo audit
```

## Rules

- `Cargo.lock` is committed and MUST be updated for any dependency change.
- `rust-toolchain.toml` pins the toolchain channel and components.
