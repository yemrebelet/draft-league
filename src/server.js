// Online sunucu: statik dosyalar + WebSocket odaları. Çalıştır: node server.mjs
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { networkInterfaces } from 'node:os'; import { randomBytes } from 'node:crypto';
import { WebSocketServer } from 'ws'; import { Room } from './engine.js';
const PUB = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public'), PORT = process.env.PORT || 3000, MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
const srv = http.createServer((q, r) => {
  const u = q.url.split('?')[0]; if (u === '/saglik') return r.end('ok');
  const f = u === '/' ? 'index.html' : path.basename(u);
  fs.readFile(path.join(PUB, f), (e, b) => { if (e) { r.writeHead(404); return r.end('Bulunamadı'); }
    if (f === 'index.html') b = b.toString().replace('data-online="0"', 'data-online="1"');
    r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache' }); r.end(b); });
});
const rooms = new Map(), ABC = 'ABCDEFGHJKLMNPRSTUVYZ23456789';
const newCode = () => { let c; do c = Array.from(randomBytes(5), b => ABC[b % ABC.length]).join(''); while (rooms.has(c)); return c; };
const wss = new WebSocketServer({ server: srv, path: '/ws', maxPayload: 8192 });
const tx = (ws, m) => ws.readyState === 1 && ws.send(JSON.stringify(m));
wss.on('connection', ws => {
  let R = null, me = null, n = 0, t0 = Date.now(); ws.alive = true; ws.on('pong', () => ws.alive = true); ws.on('error', () => {});
  const out = hard => { if (!R) return; if (R.socks.get(me) === ws) { R.socks.delete(me); R.room.leave(me, hard); } R = null; };
  ws.on('message', raw => {
    if (Date.now() - t0 > 1000) { t0 = Date.now(); n = 0; } if (++n > 40) return;
    let m; try { m = JSON.parse(raw); } catch { return; } if (!m || typeof m !== 'object') return;
    if (m.a === 'create' || m.a === 'join') {
      out(true); const key = String(m.key || '').slice(0, 40); if (key.length < 8) return; let code = String(m.code || '').toUpperCase().slice(0, 5);
      if (m.a === 'create') { if (rooms.size > 500) return tx(ws, { t: 'err', x: 'Sunucu şu an dolu. Biraz sonra tekrar dene.' }); code = newCode(); const socks = new Map(); rooms.set(code, { socks, seen: Date.now(), room: new Room(code, (id, msg) => id == null ? socks.forEach(s => tx(s, msg)) : socks.has(id) && tx(socks.get(id), msg)) }); }
      const r = rooms.get(code); if (!r) return tx(ws, { t: 'err', x: 'Bu kodla açık bir oda yok. Kodu kontrol et.' });
      const t = r.room.join(m.p, key); if (t.error) return tx(ws, { t: 'err', x: t.error });
      R = r; me = t.id; const old = r.socks.get(me); r.socks.set(me, ws); if (old && old !== ws) { tx(old, { t: 'err', x: 'Bu takım başka bir sekmede açıldı.' }); old.close(); }
      return tx(ws, { t: 'joined', code, me });
    }
    if (m.a === 'leave') return out(true);
    if (R) try { R.room.act(me, m, Date.now()); } catch (e) { console.error(e); }
  });
  ws.on('close', () => out(R?.room.phase === 'lobby' && false));
});
setInterval(() => { const now = Date.now(); for (const [c, r] of rooms) { if (r.socks.size) r.seen = now; else if (now - r.seen > 3 * 3600e3) { rooms.delete(c); continue; } if (r.socks.size) try { r.room.tick(now); } catch (e) { console.error(e); } } }, 150);
setInterval(() => wss.clients.forEach(w => { if (!w.alive) return w.terminate(); w.alive = false; w.ping(); }), 20000);
srv.listen(PORT, () => { console.log(`\n  Draft Ligi hazır!\n  Bu bilgisayarda:   http://localhost:${PORT}`); for (const l of Object.values(networkInterfaces()).flat()) if (l.family === 'IPv4' && !l.internal) console.log(`  Aynı Wi-Fi'dakiler: http://${l.address}:${PORT}`); console.log(''); });
