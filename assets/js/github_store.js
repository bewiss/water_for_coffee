// Saves JSON files into the GitHub repo through the GitHub REST API.
// The token is kept only in this browser's localStorage and is sent only to
// api.github.com. It is never written into the repo or the site.
window.WCStore = (function () {
  var cfg = window.WC_STORE_CFG || {};
  var API = "https://api.github.com";
  var KEY = "wc-gh-token";
  var USER_KEY = "wc-gh-user";

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }

  function token() { return get(KEY); }
  function user() { return get(USER_KEY); }
  function connected() { return !!token(); }

  function headers(tok) {
    return {
      "Authorization": "Bearer " + tok,
      "Accept": "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28"
    };
  }

  function explain(status) {
    if (status === 401) return "GitHub did not accept the token. It may be expired, deleted, or mistyped. Disconnect and connect again with a new token.";
    if (status === 403) return "The token is not allowed to write here. Check that it has access to " + cfg.repo + " and that Contents is set to \"Read and write\".";
    if (status === 404) return "GitHub could not find " + cfg.repo + " with this token. Check that the token's repository access includes " + cfg.repo + ".";
    if (status === 409 || status === 422) return "GitHub reported a conflict (the file changed in the meantime). Reload the page and try again.";
    return "GitHub returned an error (" + status + "). Try again in a moment.";
  }

  function fail(status, extra) {
    var e = new Error(explain(status) + (extra ? " " + extra : ""));
    e.status = status;
    return e;
  }

  // Check the token once: is it valid, and can it see the repo?
  // (GitHub has no way to test write permission without writing; that is confirmed on the first save.)
  async function connect(tok) {
    tok = (tok || "").trim();
    if (!tok) throw new Error("Paste the token first.");
    var u = await fetch(API + "/user", { headers: headers(tok), cache: "no-store" });
    if (!u.ok) throw fail(u.status);
    var login = (await u.json()).login;
    var r = await fetch(API + "/repos/" + cfg.repo, { headers: headers(tok), cache: "no-store" });
    if (!r.ok) throw fail(r.status);
    set(KEY, tok);
    set(USER_KEY, login);
    return login;
  }

  function disconnect() { set(KEY, null); set(USER_KEY, null); }

  function toBase64(str) {
    var bytes = new TextEncoder().encode(str), bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function contentsUrl(path) {
    return API + "/repos/" + cfg.repo + "/contents/" + path.split("/").map(encodeURIComponent).join("/");
  }

  // Returns the file's sha, or null when it doesn't exist yet.
  async function sha(path) {
    var r = await fetch(contentsUrl(path) + "?ref=" + encodeURIComponent(cfg.branch), { headers: headers(token()), cache: "no-store" });
    if (r.status === 404) return null;
    if (!r.ok) throw fail(r.status);
    return (await r.json()).sha;
  }

  // Write obj as pretty JSON to path. With opts.mustNotExist, returns {exists:true}
  // instead of overwriting an existing file.
  async function putJson(path, obj, message, opts) {
    opts = opts || {};
    if (!token()) throw new Error("Not connected to GitHub yet. Use \"Connect to GitHub\" first.");
    var existing = await sha(path);
    if (existing && opts.mustNotExist) return { exists: true };
    var body = { message: message, content: toBase64(JSON.stringify(obj, null, 2) + "\n"), branch: cfg.branch };
    if (existing) body.sha = existing;
    var r = await fetch(contentsUrl(path), { method: "PUT", headers: headers(token()), body: JSON.stringify(body) });
    if (!r.ok) throw fail(r.status);
    var j = await r.json();
    return { ok: true, commitUrl: j.commit && j.commit.html_url };
  }

  return { connect: connect, disconnect: disconnect, connected: connected, user: user, putJson: putJson, repo: cfg.repo };
})();
