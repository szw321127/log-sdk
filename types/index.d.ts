// 一份错误信息的类型集合
type TraceTypeData = TraceDataFetch | TractDataCodeError | TraceDataPromise | TraceDataResource | TraceDataLog | TraceDataPageView;

// 操作行为日志集合
type TraceBreadcrumbs = ITraceAction[]

// 性能
type TracePerfs = ITracePerf[]

// 完整日志类型
interface ITraceData extends IBaseTraceInfo {
  // 记录错误信息
  data?: TraceTypeData;
  // 记录操作行为
  breadcrumbs?: TraceBreadcrumbs;
  // 记录性能信息
  perf?: TracePerfs;
}