const DEF = {
  allow: ["pw.live","physicswallah.live","youtube.com","youtu.be","khanacademy.org","ncert.nic.in"],
  block: ["instagram.com","facebook.com","x.com","twitter.com","tiktok.com","snapchat.com","reddit.com","discord.com","web.whatsapp.com","web.telegram.org","netflix.com","primevideo.com","hotstar.com","twitch.tv","pinterest.com","9gag.com"],
  trusted: ["claude.ai","claude.com","claudeusercontent.com","anthropic.com"],
  strict: true,
  appUrl: "https://claude.ai/artifact/BjArtJ22qvUuRjszzDhc8H"
};
const AUTH = ["accounts.google.com","accounts.youtube.com","myaccount.google.com"];
const PRESETS = [["Physics Wallah",["pw.live","physicswallah.live"]],["YouTube",["youtube.com","youtu.be"]],["Khan Academy",["khanacademy.org"]],["NCERT",["ncert.nic.in"]],["Wikipedia",["wikipedia.org"]],["Desmos",["desmos.com"]],["Wolfram Alpha",["wolframalpha.com"]],["Google Search",["google.com"]]];
const dom = (x) => String(x || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/[\/?#:].*$/, "").replace(/[^a-z0-9.\-]/g, "");
const hostOk = (h, l) => !!h && l.some((d) => h === d || h.endsWith("." + d));
