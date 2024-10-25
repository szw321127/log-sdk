// 行为分类
declare enum BreadcrumbsCategorys {
  // 网络请求
  Http = "http",
  // 用户操作
  User = "user",
  // 调试
  Debug = "debug",
  // 抛异常
  Exception = "exception",
  // 生命周期
  Lifecycle = "lifecycle",
}

// 日志类型
declare enum BreadcrumbTypes {
  // 路由跳转
  ROUTE = "Route",
  // 用户点击
  CLICK = "UI.Click",
  // 控制台打印
  CONSOLE = "Console",
  // 网络请求
  FETCH = "Fetch",
  // 未处理异常
  UNHANDLEDREJECTION = "Unhandledrejection",
  // 资源
  RESOURCE = "Resource",
  // 代码错误
  CODE_ERROR = "Code Error",
  // 其他
  CUSTOMER = "Customer",
}

/** 以下是业务数据类型 */

interface ITraceBaseAction {
  // 动作名称
  name?: string;
  // 动作参数
  level: TraceDataSeverity;
  // 动作时间
  time: number;
  // 日志类型
  type: BreadcrumbTypes;
  // 行为分类
  category: BreadcrumbsCategorys;
}

// 行为日志
interface ITraceAction extends ITraceBaseAction {
  // 行为动作相关的信息，可以是DOM，可以是错误信息，可以是自定义信息
  message?: string;
  // 请求参数
  request?: any;
  // 请求结果内容
  response?: any;
  // 错误堆栈信息
  stack?: string;
}
