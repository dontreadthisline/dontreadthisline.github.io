# personal-blog 常用命令
#   make run              构建并本地预览，自动打开默认浏览器（静态，不监听源文件）
#   make dev              写作模式：实时监听，改 md 即时生效（Ctrl+C 退出）
#   make push MSG="信息"  提交全部本地变更并推送 GitHub（触发 Pages 自动部署）
#   make stop             停止后台 preview 服务

PORT ?= 4321
MSG ?= 更新 $(shell date +%F)
REPO ?= dontreadthisline/dontreadthisline.github.io

.DEFAULT_GOAL := help
.PHONY: run dev push stop help

run: ## 构建并本地预览（自动打开浏览器）
	npm run build
	@npx astro preview stop >/dev/null 2>&1 || true
	@npx astro preview --background --port $(PORT) --open
	@echo "预览: http://localhost:$(PORT)  （make stop 停止，make push 发布）"

dev: ## 写作模式：dev 实时监听，改 md 即时生效
	@npx astro preview stop >/dev/null 2>&1 || true
	@npx astro dev stop >/dev/null 2>&1 || true
	npx astro dev --port $(PORT) --open

push: ## 提交本地变更并推送 GitHub
	npm run build
	git add -A
	@if git diff --cached --quiet; then \
		echo "没有待提交的变更，仅执行推送"; \
	else \
		git commit -m "$(MSG)"; \
	fi
	git push
	@echo "已推送。Pages 部署进度: https://github.com/$(REPO)/actions"

stop: ## 停止后台 preview 服务
	@npx astro preview stop || true

help: ## 显示本帮助
	@awk 'BEGIN {FS = ":.*## "} /^[a-zA-Z_-]+:.*## / \
		{printf "  \033[36m%-6s\033[0m %s\n", $$1, $$2}' $(MAKEFILE_LIST)
