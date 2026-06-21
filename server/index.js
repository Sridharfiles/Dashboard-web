const express = require('express');
const cors    = require('cors');
const { Pool } = require('pg');

const app  = express();
app.use(cors());

const pool = new Pool({
  host:     'localhost',
  port:     5432,
  database: 'postgres',
  user:     'postgres',
  password: 'qwertyuiop',
});

// ── SSE client registry ───────────────────────────────────────────────────────
const clients = new Set();

function broadcast(event, data) {
  const msg = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  clients.forEach(res => res.write(msg));
}

// ── Fetch helpers ─────────────────────────────────────────────────────────────
async function fetchTickets()  { const { rows } = await pool.query('SELECT * FROM tickets ORDER BY due_date'); return rows; }
async function fetchPipeline() { const { rows } = await pool.query('SELECT * FROM pipeline');                  return rows; }
async function fetchQuotes()   { const { rows } = await pool.query('SELECT * FROM quotes');                    return rows; }

// ── REST endpoints ────────────────────────────────────────────────────────────
app.get('/api/tickets',  async (req, res) => res.json(await fetchTickets()));
app.get('/api/pipeline', async (req, res) => res.json(await fetchPipeline()));
app.get('/api/quotes',   async (req, res) => res.json(await fetchQuotes()));

// ── SSE endpoint ──────────────────────────────────────────────────────────────
app.get('/api/events', async (req, res) => {
  res.set({
    'Content-Type':  'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection':    'keep-alive',
  });
  res.flushHeaders();

  // Send current snapshot immediately on connect
  res.write(`event: tickets\ndata:  ${JSON.stringify(await fetchTickets())}\n\n`);
  res.write(`event: pipeline\ndata: ${JSON.stringify(await fetchPipeline())}\n\n`);
  res.write(`event: quotes\ndata:   ${JSON.stringify(await fetchQuotes())}\n\n`);

  // Keep-alive ping every 25s to prevent proxy timeouts
  const ping = setInterval(() => res.write(': ping\n\n'), 25000);

  clients.add(res);
  req.on('close', () => { clearInterval(ping); clients.delete(res); });
});

// ── PostgreSQL LISTEN/NOTIFY ───────────────────────────────────────────────────
// Each table needs a trigger that calls NOTIFY.
// Run this once in psql to set up triggers:
//
//   CREATE OR REPLACE FUNCTION notify_change() RETURNS trigger AS $$
//   BEGIN
//     PERFORM pg_notify(TG_TABLE_NAME, '');
//     RETURN NEW;
//   END;
//   $$ LANGUAGE plpgsql;
//
//   CREATE TRIGGER tickets_notify  AFTER INSERT OR UPDATE OR DELETE ON tickets  FOR EACH ROW EXECUTE FUNCTION notify_change();
//   CREATE TRIGGER pipeline_notify AFTER INSERT OR UPDATE OR DELETE ON pipeline FOR EACH ROW EXECUTE FUNCTION notify_change();
//   CREATE TRIGGER quotes_notify   AFTER INSERT OR UPDATE OR DELETE ON quotes   FOR EACH ROW EXECUTE FUNCTION notify_change();

(async () => {
  const listener = await pool.connect();

  await listener.query('LISTEN tickets');
  await listener.query('LISTEN pipeline');
  await listener.query('LISTEN quotes');

  listener.on('notification', async ({ channel }) => {
    if (channel === 'tickets')  broadcast('tickets',  await fetchTickets());
    if (channel === 'pipeline') broadcast('pipeline', await fetchPipeline());
    if (channel === 'quotes')   broadcast('quotes',   await fetchQuotes());
  });

  console.log('Listening for PostgreSQL notifications on: tickets, pipeline, quotes');
})();

app.listen(5000, () => console.log('Server running on port 5000'));
