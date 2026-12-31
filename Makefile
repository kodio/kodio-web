.PHONY: dev down build logs sh-web sh-cms restart-web restart-cms

# Start web (localhost:4321) + Sanity Studio (localhost:3333) together
dev:
	docker compose up --build

# Stop and remove the containers
down:
	docker compose down

# Rebuild images (e.g. after a dependency change)
build:
	docker compose build

# Follow logs from both services
logs:
	docker compose logs -f

# Shell into the running web container
sh-web:
	docker compose exec web sh

# Shell into the running cms container
sh-cms:
	docker compose exec cms sh

# Restart just the web service (picks up new Sanity content / .env changes)
restart-web:
	docker compose restart web

# Restart just the cms service
restart-cms:
	docker compose restart cms
