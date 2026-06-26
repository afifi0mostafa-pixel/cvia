FROM node:20-alpine

WORKDIR /app

COPY package.json ./
COPY app.js ./
COPY server.mjs ./
COPY index.html ./
COPY styles.css ./
COPY data-contracts.json ./
COPY n8n-workflow-design.json ./
COPY pilot-instructions.md ./
COPY prompt-templates.md ./
COPY README.md ./
COPY RENDER_ENV_CHECKLIST.md ./

RUN mkdir -p /app/data

ENV HOST=0.0.0.0
ENV PORT=4173

EXPOSE 4173

VOLUME ["/app/data"]

CMD ["node", "server.mjs"]
