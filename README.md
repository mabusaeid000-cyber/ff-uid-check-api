# 🔍 FF UID Check API

Free **Free Fire UID → nickname** checker API. Enter a player UID, get the in-game nickname and region — the same check top-up websites use. No API key needed.

🌐 Website: [freefirebio.pages.dev](https://freefirebio.pages.dev) — 650+ bio codes & 2,200+ name styles
🎨 Name styles API: [ff-name-style-api](https://github.com/mabusaeid000-cyber/ff-name-style-api)

## 🚀 Deploy (2 minutes, free)

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Start with Hello World!**
2. Name it, e.g. `ff-uid-check-api`, click **Deploy**
3. Click **Edit code**, delete everything, paste the code from [`worker.js`](worker.js), click **Deploy**
4. Your API is live at `https://ff-uid-check-api.<your-subdomain>.workers.dev`

## 📖 API Endpoints

| Endpoint | Description |
|---|---|
| `GET /` | API info |
| `GET /api/check?uid=2519760429` | Nickname + region for a UID |

### Example response

```json
{
  "uid": "2519760429",
  "nickname": "ᴍʜㅤᴍᴀꜰᴜᴢㅤ⸙",
  "region": "BD",
  "valid": true
}
```

### Use in JavaScript

```js
const res = await fetch("https://ff-uid-check-api.<your-subdomain>.workers.dev/api/check?uid=2519760429");
const data = await res.json();
console.log(data.nickname);
```

## ⚠️ Note

This uses Garena's Shop2Game player-ID lookup (unofficial). Garena may occasionally block server IPs with a captcha — if that happens, paste a fresh Shop2Game cookie into `SHOP2GAME_COOKIE` in `worker.js` and redeploy.

## 📄 License

MIT — free to use, modify and share. A ⭐ star is appreciated!
