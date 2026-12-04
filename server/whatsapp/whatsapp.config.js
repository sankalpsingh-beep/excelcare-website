export const whatsappConfig = {
  baseURL: process.env.IIS_CONNECT_BASE_URL || "https://iissms.com/api/v1",
  username: process.env.IIS_CONNECT_USERNAME || process.env.IIS_CONNECT_EMAIL,
  password: process.env.IIS_CONNECT_PASSWORD,
  whatsappNumber: process.env.IIS_CONNECT_WHATSAPP_NUMBER,
  timeout: Number(process.env.IIS_CONNECT_TIMEOUT_MS) || 15000,
  adminToken: process.env.WHATSAPP_ADMIN_TOKEN,
  webhookSecret: process.env.IIS_CONNECT_WEBHOOK_SECRET,
  mockMode: process.env.WHATSAPP_MOCK_MODE !== "false",
};
