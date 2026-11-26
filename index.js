const config = require("./config");

const PREFIX = config.prefix || ".";
const BOT_NAME = config.botName || "FERDI BOT";

function getMenu() {
  return `
╭─『 ${BOT_NAME} 』
│
│  ⚔ COMMAND CENTER
│
├─ GENERAL
│  ├ ${PREFIX}menu
│  ├ ${PREFIX}ping
│  ├ ${PREFIX}alive
│  └ ${PREFIX}owner
│
├─ GROUP
│  ├ ${PREFIX}kick
│  ├ ${PREFIX}promote
│  ├ ${PREFIX}demote
│  └ ${PREFIX}tagall
│
├─ AUTOMATION
│  ├ ${PREFIX}welcome
│  ├ ${PREFIX}goodbye
│  └ ${PREFIX}autoreply
│
├─ PROTECTION
│  ├ ${PREFIX}antilink
│  ├ ${PREFIX}antisticker
│  └ ${PREFIX}antiimage
│
╰─ MORE COMMANDS COMING
`;
}

async function handleCommand(sock, message) {
  const jid = message.key.remoteJid;
  const text =
    message.message?.conversation ||
    message.message?.extendedTextMessage?.text ||
    "";

  if (!text.startsWith(PREFIX)) return;

  const args = text.slice(PREFIX.length).trim().split(/\s+/);
  const command = args.shift()?.toLowerCase();

  switch (command) {
    case "menu":
    case "help":
      await sock.sendMessage(jid, { text: getMenu() });
      break;

    case "ping":
      await sock.sendMessage(jid, { text: "🏓 Pong!" });
      break;

    case "alive":
      await sock.sendMessage(jid, {
        text: `✅ ${BOT_NAME} is online and running.`
      });
      break;

    case "owner":
      await sock.sendMessage(jid, {
        text: "Bot owner: " + (config.ownerName || "Owner")
      });
      break;
  }
}

module.exports = { handleCommand, getMenu };
