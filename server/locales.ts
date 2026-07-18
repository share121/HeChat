// Better Auth 错误码 → 简体中文翻译
// 键名来自 @better-auth/core 的 BASE_ERROR_CODES，外加 HIBP 插件的 PASSWORD_COMPROMISED。
// 通过 @better-auth/i18n 插件按 error code 匹配；未覆盖的 code 会回退英文。
export const zhErrors = {
  // —— 用户 / 账号 ——
  USER_NOT_FOUND: "用户不存在",
  USER_ALREADY_EXISTS: "用户已存在",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: "用户已存在，请使用其他邮箱",
  USER_ALREADY_HAS_PASSWORD: "该用户已设置密码，请提供密码后再删除账号",
  USER_EMAIL_NOT_FOUND: "未找到该用户的邮箱",
  INVALID_USER: "无效的用户",
  ACCOUNT_NOT_FOUND: "未找到账号",
  SOCIAL_ACCOUNT_ALREADY_LINKED: "该社交账号已关联到其他用户",
  LINKED_ACCOUNT_ALREADY_EXISTS: "关联账号已存在",
  FAILED_TO_UNLINK_LAST_ACCOUNT: "无法解绑你的最后一个账号",

  // —— 用户名 ——
  INVALID_USERNAME_OR_PASSWORD: "用户名或密码错误",
  USERNAME_IS_ALREADY_TAKEN: "该用户名已被占用",
  USERNAME_TOO_SHORT: "用户名太短（至少 3 个字符）",
  USERNAME_TOO_LONG: "用户名太长（最多 30 个字符）",
  INVALID_USERNAME: "用户名只能包含字母、数字、下划线和点",
  INVALID_DISPLAY_USERNAME: "显示用户名包含非法字符",
  UNEXPECTED_ERROR: "发生意外错误，请稍后重试",

  // —— 邮箱 / 密码 ——
  INVALID_EMAIL: "邮箱格式不正确",
  INVALID_EMAIL_OR_PASSWORD: "邮箱或密码错误",
  INVALID_PASSWORD: "密码错误",
  EMAIL_NOT_VERIFIED: "邮箱尚未验证",
  EMAIL_ALREADY_VERIFIED: "邮箱已验证",
  EMAIL_MISMATCH: "邮箱不匹配",
  EMAIL_CAN_NOT_BE_UPDATED: "邮箱不可更改",
  CHANGE_EMAIL_DISABLED: "已禁用修改邮箱",
  VERIFICATION_EMAIL_NOT_ENABLED: "未启用邮箱验证",
  PASSWORD_TOO_SHORT: "密码太短",
  PASSWORD_TOO_LONG: "密码太长",
  PASSWORD_ALREADY_SET: "用户已设置密码",
  PASSWORD_COMPROMISED: "你输入的密码已在公开泄露库中出现，请更换一个更安全的密码",

  // —— 会话 / Token ——
  SESSION_EXPIRED: "会话已过期，请重新登录",
  SESSION_NOT_FRESH: "会话不是最新的，请重新验证",
  FAILED_TO_GET_SESSION: "获取会话失败",
  FAILED_TO_CREATE_SESSION: "创建会话失败",
  INVALID_TOKEN: "无效的令牌",
  TOKEN_EXPIRED: "令牌已过期",
  ID_TOKEN_NOT_SUPPORTED: "不支持 id_token",

  // —— 第三方登录 ——
  PROVIDER_NOT_FOUND: "未找到该登录方式",
  FAILED_TO_GET_USER_INFO: "获取用户信息失败",
  CREDENTIAL_ACCOUNT_NOT_FOUND: "未找到对应的账号凭据",

  // —— 创建 / 更新 ——
  FAILED_TO_CREATE_USER: "创建用户失败",
  FAILED_TO_UPDATE_USER: "更新用户失败",
  FAILED_TO_CREATE_VERIFICATION: "无法创建验证记录",

  // —— CSRF / 来源 ——
  INVALID_ORIGIN: "无效的来源（Origin）",
  MISSING_OR_NULL_ORIGIN: "缺少或为空来源（Origin）",
  CROSS_SITE_NAVIGATION_LOGIN_BLOCKED: "已拦截跨站登录请求，该请求疑似 CSRF 攻击",

  // —— 回调 URL ——
  INVALID_CALLBACK_URL: "无效的回调地址",
  INVALID_REDIRECT_URL: "无效的重定向地址",
  INVALID_ERROR_CALLBACK_URL: "无效的错误回调地址",
  INVALID_NEW_USER_CALLBACK_URL: "无效的新用户回调地址",
  CALLBACK_URL_REQUIRED: "需要提供回调地址",

  // —— 通用校验 ——
  FIELD_NOT_ALLOWED: "不允许设置该字段",
  ASYNC_VALIDATION_NOT_SUPPORTED: "不支持异步校验",
  VALIDATION_ERROR: "校验错误",
  MISSING_FIELD: "该字段为必填项",
  BODY_MUST_BE_AN_OBJECT: "请求体必须是一个对象",
  METHOD_NOT_ALLOWED_DEFER_SESSION_REQUIRED:
    "POST 请求需要启用会话配置中的 deferSessionRefresh",
} as const;
