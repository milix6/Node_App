# From the Other Side

**Kratki opis**

"From the Other Side" je mala Node.js aplikacija za prikupljanje i prikaz prijava paranormalnih viđenja. Aplikacija služi statične stranice i ima jednostavan REST API te "Live News" feed putem Server-Sent Events (SSE).

## Što radi
- Prikazuje statične stranice iz mape `public/`
- Omogućava slanje i čitanje prijava preko API-ja
- Pruža jednostavan "Live News" feed (SSE) na ruti `/api/news`

## Tehnologije
- Node.js (ESM)
- Built-in `http` modul
- Server-Sent Events (SSE)
- EventEmitter

---
