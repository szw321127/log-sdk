import { Metric } from "web-vitals";
import { mapMetric, IBaseTraceAction, onVitals } from "./core";

export type TraceOptions = {
  perfOnSend: () => void;
  perfBeforeSend: () => void;
  dsn: string;
  debug?: boolean;
  appId: string;
}

export class BaseTrace implements IBaseTraceAction {
  // 性能日志数据
  public perfData: ITracePerf = {
    id: "",
  };
  createPerfReport() {
    const report = (metric: Metric) => {
      this.perfData = { ...this.perfData, ...mapMetric(metric) };
    };
    return report;
  }

  public static init(options: TraceOptions): BaseTrace {
    const traceSdk = new BaseTrace(options);
    // 监听页面性能
    onVitals(traceSdk.createPerfReport());
    globalThis.traceSdk = traceSdk;
    return traceSdk;
  }
}
