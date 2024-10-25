// 日志类型
declare enum TraceTypes {
  // PV/UV
  PAGE_VIEW = "PageView",
  // 事件
  EVENT = "EVENT",
  // 性能
  PERF = "Performance",
  // 资源
  RESOURCE = "Resource",
  // 动作、行为类型
  ACTION = "Action",
  // 请求类型
  FETCH = "Fetch",
  // 代码错误
  CODE_ERROR = "CodeError",
  // 日志
  CONSOLE = "Console",
  // 其它
  CUSTOMER = "Customer",
}

// 浏览器类型
declare enum BrowserType {
  // 手机端浏览器
  MOBILE = "mobile",
  // PC浏览器
  PC = "pc",
  // webview
  WEBVIEW = "webview",
  // 小程序
  MINI_PROGRAM = "miniProgram",
  // 未知
  UNKNOWN = "unknown",
}

// 日志级别
declare enum TraceLevelType {
  // 告警级别
  error = "error",
  // 预警级别
  warn = "warn",
  // 普通日志
  info = "info",
  // 调试日志
  debug = "debug",
}

// 客户端类型
declare enum TraceClientTypes {
  // 安卓
  ANDROID_H5 = "android",
  // iOS
  IOS_H5 = "ios",
  // PC端
  PC_H5 = "pc",
  // 浏览器
  BROWSER_H5 = "browser",
}

// 全链路日志基类
interface ITraceBase {
  // 唯一ID，用户侧生成
  traceId: string;
  // 日志类型
  type: TraceTypes;
  // 日志产生时间
  createdAt: number;
  // 日志最后更新时间
  updatedAt: number;
}

// 浏览器相关字段基类
interface IBaseBrowserTrace {
  // 当前浏览器的UserAgent
  ua: string;
  // 浏览器类型
  browserType: BrowserType;
}

// 页面相关字段基类
interface IBasePageTrace {
  // 页面ID
  pid: string;
  // 页面标题
  title?: string;
  // 当前页面URL
  url: string;
}

// 用户相关字段基类
interface IBaseUserTrace {
  // 指纹ID，fingerprintId
  fpId: string;
  // 用户ID
  uid?: string | number;
  // 用户名称
  userName?: string;
  // 用户邮箱
  email?: string;
  // 用户手机号
  phone?: string;
}

// 业务相关字段基类
type BaseAppTrace = {
  // 业务ID
  appId: string;
  // 业务名称
  appName?: string;
  // 客户端类型
  clientType: TraceClientTypes;
  // 日志级别
  level: TraceLevelType;
};

// 日志基本类型
interface IBaseTraceInfo extends ITraceBase, IBaseBrowserTrace, IBaseUserTrace, IBasePageTrace, BaseAppTrace {}
