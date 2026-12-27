(() => {
  const REPO = "awesome-spain";
  const HOSTS = [
    "go.geiser.cloud", "hostinger.com", "railway.com", "cloudways.com",
    "webdock.io", "betterstack.com", "vultr.com", "adguard.com",
    "adguard-vpn.com", "adguard-dns.io", "dantelabs.com", "unraid.net",
    "raycast.com", "pcloud.com", "amazon.es", "ledger.com", "bitbox.swiss",
    "keyst.one", "safepal.com", "koinly.io", "cointracking.info",
    "coinledger.io", "racknerd.com", "monovm.com", "rapidseedbox.com",
    "vast.ai", "packetstream.io", "deeper.network", "bitaxe.de",
    "freshminers.com", "seeedstudio.com", "buymeacoffee.com",
  ];
  const match = (h) => HOSTS.some((d) => h === d || h.endsWith("." + d));
  const handle = (e) => {
    if (e.type === "auxclick" && e.button !== 1) return;
    const t = e.target instanceof Element ? e.target : e.target?.parentElement;
    const a = t?.closest("a[href]");
    if (!a) return;
    try {
      const u = new URL(a.href, location.href);
      if (u.protocol !== "https:" && u.protocol !== "http:") return;
      const host = u.hostname.toLowerCase().replace(/^www\./, "");
      const ref =
        host === "geiserx.github.io" && u.pathname.startsWith("/referrals");
      if (!ref && !match(host)) return;
      window.umami?.track?.("outbound-ref", {
        provider: ref ? "geiserx.github.io/referrals" : host,
        repo: REPO,
        path: location.pathname,
      });
    } catch {
      /* ignore */
    }
  };
  document.addEventListener("click", handle, { capture: true, passive: true });
  document.addEventListener("auxclick", handle, { capture: true, passive: true });
})();
