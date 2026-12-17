# syntax=docker/dockerfile:1.7
#
# Backend FastAPI (services/api). Build from the repo root:
#   docker build -f services/Dockerfile \
#     --build-context root=. -t nexova-api services
#
# The named context "root" supplies the application source (src/) and the
# local nexova-incidents package, which live outside services/.

FROM python:3.14-slim

COPY --from=ghcr.io/astral-sh/uv:0.12.19 /uv /usr/local/bin/uv

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PYTHONPATH=/app/src \
    TINYDB_PATH=/app/data/auth.json

WORKDIR /app

COPY requirements.txt ./requirements.txt
COPY --from=root packages/shared/python ./nexova-incidents
RUN uv pip install --system -r requirements.txt \
    && rm -rf /app/nexova-incidents/tests

COPY --from=root src ./src
COPY . ./services
RUN mkdir -p /app/data

EXPOSE 8000

CMD ["uvicorn", "services.api.main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]
