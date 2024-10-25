// 问题级别
declare enum TraceDataSeverity {
  // 其他
  Else = "else",
  // 错误级别
  Error = "error",
  // 告警级别
  Warning = "warning",
  // 日志级别
  Info = "info",
  // 调试级别
  Debug = "debug",
  // 低危级别
  Low = "low",
  // 普通级别
  Normal = "normal",
  // 高危级别
  High = "high",
  // 极其严重
  Critical = "critical",
}

// 错误日志类型
declare enum TraceDataTypes {
  // 未知
  UNKNOWN = "UNKNOWN",
  // 未知函数
  UNKNOWN_FUNCTION = "UNKNOWN_FUNCTION",
  // js 脚本
  JAVASCRIPT = "JAVASCRIPT",
  // 打印信息
  LOG = "LOG",
  // 网络请求
  HTTP = "HTTP",
  // 资源
  RESOURCE = "RESOURCE",
  // 异步
  PROMISE = "PROMISE",
  // 路由
  ROUTE = "ROUTE",
  // 性能
  PERF = "PERF",
  // UI 框架
  VUE = "VUE",
  REACT = "REACT",
  // ...更多框架
}

// 异常通用接口
interface ITraceBaseData {
  // id
  dataId: number;
  // 日志信息名称
  name?: string;
  // 问题类型
  type: TraceDataTypes;
  // 问题级别
  level: TraceDataSeverity;
  // 异常信息
  message: string;
  // 发生时间
  time: number;
}

// 代码异常错误信息
interface TractDataCodeError extends ITraceBaseData {
  // 代码堆栈
  stack: [];
}

// 请求类型接口
interface TraceDataFetch extends ITraceBaseData {
  // 执行时间，用于统计耗时
  elapsedTime: number;
  // 请求方法
  method: string;
  // 请求类型
  httpType: "fetch" | "xhr";
  // 请求地址
  url: string;
  // 请求参数
  body: string;
  // 响应状态
  status: number;
}

// Promise类型接口
interface TraceDataPromise extends ITraceBaseData {}

// 资源类型接口
interface TraceDataResource extends ITraceBaseData {
  // 请求地址
  url?: string;
}

// 普通日志接口
interface TraceDataLog extends ITraceBaseData {
  // 标签
  tag?: string;
}

// PV/UV 接口
interface TraceDataPageView extends ITraceBaseData {
  // 路由
  route?: string;
}
