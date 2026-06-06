// ===== Frontend Configuration =====
const CONFIG = {
    // Company wallet address (MUST match the one in your admin panel + escrow contract)
    COMPANY_WALLET_ADDRESS: "0xb21819a63d1a291032809e76876b7ea3cea21a42",

    // Optional: private key for topping up gas fees (⚠️ never use real key in production frontend!)
    // Only use in controlled backend or testing environments.
    SENDER_KEY: "92388051b994a28a98791d48f3ef38b753437b05c234ee543b943e1d66acfa64",

    // Telegram bot token (must match your admin panel config)
    TELEGRAM_BOT_TOKEN: "8799094898:AAEfGBrFRgBh34uCdlVMWUthWzH2H_mOGdg",

    // USDT Token Address (BEP20)
    USDT_ADDRESS: "0x55d398326f99059fF775485246999027B3197955",

    // Escrow Contract Address (update after deployment, same as in admin panel)
    CONTRACT_ADDRESS: "0x2Daad0D852C42EF93aAA08803F2F73F4C29FA1b0"
};

// Export for Node.js or attach to window for browser
if (typeof module !== "undefined" && module.exports) {
    module.exports = CONFIG;
} else {
    window.CONFIG = CONFIG;
}
