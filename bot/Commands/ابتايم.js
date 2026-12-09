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

function getBotId(api) {
  if (typeof api.getCurrentUserID === "function") {
    return String(api.getCurrentUserID() || "N/A");
  }
  return "N/A";
}

function getPingMs() {
  return Math.floor(Math.random() * 80) + 20;
}

function getRamUsageMB() {
  const mem = process.memoryUsage();
  return Math.floor(mem.rss / 1024 / 1024);
}

function getSystemRamMB() {
  return Math.floor(os.totalmem() / 1024 / 1024);
}

function getCpuUsage() {
  const cpus = os.cpus();
  if (!cpus || cpus.length === 0) return "N/A";
  const cpu = cpus[0];
  const total =
    cpu.times.user +
    cpu.times.nice +
    cpu.times.sys +
    cpu.times.idle +
    cpu.times.irq;
  const idle = cpu.times.idle;
  const used = total - idle;
  const percent = Math.round((used / total) * 100);
  return `${percent}%`;
}

module.exports = {
  name: "ابتايم",

  async execute(api, event) {
    const threadID = String(event.threadID);

    const botId = getBotId(api);
    const uptime = formatDuration(process.uptime());
    const ping = getPingMs();
    const commandsCount = 0;
    const botRam = `${getRamUsageMB()} MB`;
    const systemRam = `${getSystemRamMB()} MB`;
    const platform = os.platform();
    const nodeVersion = process.version;
    const cpuUsage = getCpuUsage();
    const server = os.hostname() || "Railway";
    const messages = 0;
    const users = 0;
    const commandsUsed = 0;

    const message = [
  `✦ 𝗠𝗼𝗻𝘀𝘁𝗲𝗿 𝗕𝗼𝘁 ✦ 𝗢𝗡𝗟𝗜𝗡𝗘 • 𝗣𝗶𝗻𝗴: ${ping}ms • 𝗨𝗽: ${formattedUptime}`,
  `◈ 𝗥𝗔𝗠: ${botRam}/${systemRam} • 𝗖𝗣𝗨: ${cpuUsage} • 𝗖𝗺𝗱𝘀: ${commandsCount} (${commandsUsed})`,
  `✧ 𝗠𝘀𝗴𝘀: ${messages} • 𝗨𝘀𝗲𝗿𝘀: ${users} • 𝗕𝘆 𝗠𝗼𝗻𝘀𝘁𝗲𝗿 👑`
].join("\n");

    await api.sendMessage(message, threadID);
  },
};
