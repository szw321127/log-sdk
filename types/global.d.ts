declare global {
  var $trace: IBaseTraceAction;
  var $traceInit: (options: TraceOptions) => IBaseTraceAction;
}
export {};
