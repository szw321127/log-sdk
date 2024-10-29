/// <reference path="./typings">

export declare global {
  var $trace: IBaseTrace;
  var $traceInit: (options: TraceOptions) => void | IBaseTrace;
}

// 一份错误信息的类型集合
export type TraceTypeData =
  | TraceDataFetch
  | TractDataCodeError
  | TraceDataPromise
  | TraceDataResource
  | TraceDataLog
  | TraceDataPageView;

// 操作行为日志集合
export type TraceBreadcrumbs = ITraceAction[];

// 性能
export type TracePerfs = ITracePerf[];

// 完整日志类型
export interface TraceData extends IBaseTraceInfo {
  // 记录错误信息
  data?: TraceTypeData;
  // 记录操作行为
  breadcrumbs?: TraceBreadcrumbs;
  // 记录性能信息
  perf?: ITracePerf;
}

export interface IBaseTrace {
  // 等待上报数据队列
  queue: TraceData[];
  // 浏览器信息
  userAgent: string;
  // 浏览器类型
  browserType: string;
  // 客户端类型
  clientType: string;
  // fingerprintId
  fpId: string | undefined;
  // 页面ID
  pageId: string;
  // 应用ID
  appId: string = "";
  // 是否开启debug
  debug: boolean;
  // 记录用户行为
  breadcrumb: TraceBreadcrumbs = [];
  // 最大存储用户行为
  maxBreadcrumb: number;
  onGlobalError(): void;
  onGlobalClick(): void;
  saveError(event: ErrorEvent): void;
  saveBreadcrumb(data: ITraceAction): void;
  setTraceData(data: TraceTypeData | ITracePerf): TraceData;
  send(data: TraceTypeData | ITracePerf): void;
  // 日志打印
  log(log: TraceDataLog): void;
  // 普通日志
  info(message: string, tag?: string): void;
  // 警告日志
  warn(message: string, tag?: string): void;
  // 错误日志
  error(message: string, tag?: string): void;
}

export type TraceOptions = {
  perfOnSend?: () => void;
  perfBeforeSend?: () => void;
  debug?: boolean;
  dsn: string;
  appId: string;
};

export const init: (options: TraceOptions) => IBaseTrace;
