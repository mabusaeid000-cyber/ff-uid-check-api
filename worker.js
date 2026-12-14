// FF UID Check API — Free Fire UID -> nickname checker
// Deploy on Cloudflare Workers (free). No API key needed.
//
// Endpoints:
//   GET /                          -> API info
//   GET /api/check?uid=2519760429  -> nickname + region for a UID
//
// Method: Garena Shop2Game player ID login (same method top-up sites use).
// NOTE: Garena may block datacenter IPs with a captcha. If that happens,
// paste a fresh Shop2Game cookie below (from your browser) and redeploy.
const SHOP2GAME_COOKIE = ""; // <-- paste cookie here if check stops working

const HOSTS = ["shop2game.com", "shop.garena.my", "shop.garena.co.id", "shop.garena.pk", "shop.garena.com.bd"];

async function checkUid(uid) {
  let data = null;
  for (const host of HOSTS) {
    try {
      const res = await fetch(`https://${host}/api/auth/player_id_login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Mozilla/5.0 (Linux; Android 15) AppleWebKit/537.36 Chrome/130 Mobile Safari/537.36",
          "Origin": `https://${host}`,
          "Referer": `https://${host}/app/100067/idlogin`,
          ...(SHOP2GAME_COOKIE ? { "Cookie": SHOP2GAME_COOKIE } : {}),
        },
        body: JSON.stringify({ app_id: 100067, login_id: uid }),
      });
      data = await res.json().catch(() => null);
      if (data && data.nickname) break;
    } catch (e) { /* try next host */ }
  }
  if (!data) return { uid, error: "no response from Garena" };
  if (data.url) return { uid, error: "captcha blocked by Garena - cookie needed", captcha: true };
  if (data.nickname) return { uid, nickname: data.nickname, region: data.region || null, valid: true };
  return { uid, valid: false, error: data.msg || "UID not found" };
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/" || url.pathname === "") {
      return json({
        api: "FF UID Check API",
        version: "1.0.0",
        endpoints: {
          "/api/check?uid=2519760429": "Free Fire UID -> nickname check",
        },
        website: "https://freefirebio.pages.dev",
      });
    }
    if (url.pathname === "/api/check") {
      const uid = (url.searchParams.get("uid") || "").trim();
      if (!/^\d{5,15}$/.test(uid)) return json({ error: "valid uid required, e.g. /api/check?uid=2519760429" }, 400);
      return json(await checkUid(uid));
    }
    return json({ error: "not found" }, 404);
  },
};
