# GUTOUR · Frontend

Aplicação Next.js do site da GUTOUR. A documentação completa (arquitetura, decisões e deploy) está no [README principal](../../README.md).

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build
npm run test:e2e   # testes end-to-end (Playwright), após o build
```

O conteúdo das viagens fica em [`src/data/trips.ts`](src/data/trips.ts).
