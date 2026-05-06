export const ERROR_MESSAGES: Record<string, string> = {
  INPUT_TOO_SHORT: "信息有点少，建议补充目标用户、场景或已有想法。",
  AI_TIMEOUT: "诊断生成超时，请稍后重试。",
  AI_SCHEMA_ERROR: "AI 输出格式不稳定，系统正在重试。",
  PROJECT_NOT_FOUND: "没有找到这个诊断项目。",
  UNKNOWN: "暂时无法完成请求，请稍后重试。",
};

export function getErrorMessage(code?: string) {
  if (!code) return ERROR_MESSAGES.UNKNOWN;
  return ERROR_MESSAGES[code] ?? ERROR_MESSAGES.UNKNOWN;
}

