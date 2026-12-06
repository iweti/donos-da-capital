.DEFAULT_GOAL := dev

.PHONY: install dev check build clean

install:
	bun install

dev:
	bun run dev

check:
	bun run check

build:
	bun run build

clean:
	rm -rf -- node_modules
