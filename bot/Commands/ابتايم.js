const os = require("os");

function formatDuration(totalSeconds) {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  const parts = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  parts.push(`${remainingSeconds}s`);
  return parts.join(" ");
}

module.exports = {
  name: "ابتايم",

  async execute(api, event) {
    const threadID = String(event.threadID);

    // البينج: الفرق بين وقت إرسال الرسالة ووقت وصولها للبوت
    const sentAt = Number(event.timestamp);
    const ping = sentAt ? Math.max(0, Date.now() - sentAt) : "N/A";

    const uptime = formatDuration(process.uptime());
    const botRam = Math.floor(process.memoryUsage().rss / 1024 / 1024);
    const systemRam = Math.floor(os.totalmem() / 1024 / 1024);
    const load = os.loadavg()[0].toFixed(2);

    const message = [
      `✦ 𝗠𝗼𝗻𝘀𝘁𝗲𝗿 𝗕𝗼𝘁 ✦ 𝗢𝗡𝗟𝗜𝗡𝗘 • 𝗣𝗶𝗻𝗴: ${ping}ms • 𝗨𝗽: ${uptime}`,
      `◈ 𝗥𝗔𝗠: ${botRam}/${systemRam} MB • 𝗟𝗼𝗮𝗱: ${load}`,
      `✧ 𝗕𝘆 𝗠𝗼𝗻𝘀𝘁𝗲𝗿 👑`,
    ].join("\n");

    await api.sendMessage(message, threadID);
  },
};
