.DEFAULT_GOAL := help

.PHONY: help install format format-check lint lint-fix check build test ci

help: ## Show available development commands
	@awk 'BEGIN {FS = ":.*## "; print "Available commands:"} /^[a-zA-Z0-9_-]+:.*## / {printf "  %-14s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## Install dependencies from the package manifest
	npm install

format: ## Format authored files
	npm run format

format-check: ## Check formatting without changing files
	npm run format:check

lint: ## Run ESLint
	npm run lint

lint-fix: ## Apply safe ESLint fixes
	npm run lint:fix

check: ## Run typechecking and the skills audit
	npm run check

build: ## Build the TypeScript package
	npm run build

test: ## Build and run the test suite
	npm test

ci: format-check lint check build test ## Run all local CI checks
