import { Metric } from "web-vitals";
import {
  mapMetric,
  onVitals,
  getTimestamp,
  hashCode,
  isResourceTarget,
  dataTypes2BreadcrumbsType,
  dataCategory2BreadcrumbsCategory,
  sendByImg,
  getTraceDataType,
  getPerfLevel,
  getTraceDataLevel,
  uuid,
  generateUniqueId,
  getFingerprintId,
  interceptFetch,
  interceptXHR,
  initNetworkInterceptor,
  // enums
  TraceDataSeverity,
  BreadcrumbTypes,
  BreadcrumbsCategorys,
  TraceDataTypes,
  TraceTypes,
  TraceLevelType,
  getBrowserType,
  getClientType,
} from "@/core";
import { IBaseTrace, TracePerf, TraceAction, TraceBreadcrumbs, TraceData, TraceOptions, TraceTypeData, TraceDataResource, TraceDataLog } from "index";

export class BaseTrace implements IBaseTrace {
  // 上报间隔
  private sendTimer: number = 1000;
  // 等待上报数据队列
  public queue: TraceData[] = [];
  // 日志上报后端API
  private dsn: string = "";
  // 浏览器信息
  public userAgent = navigator.userAgent;
  // 浏览器类型
  public browserType = getBrowserType();
  // 客户端类型
  public clientType = getClientType();
  // fingerprintId
  public fpId: string | undefined = "";
  // 页面ID
  public pageId: string = "";
  // 应用ID
  public appId: string = "";
  // 是否开启debug
  public debug: boolean = false;

  // 性能日志数据
  private perfData: TracePerf = {
    id: "",
  };

  // 资源数据
  private resources: TraceDataResource[] = [];

  // 性能观察者
  public observer: PerformanceObserver;

  // 记录用户行为
  public breadcrumb: TraceBreadcrumbs = [];
  // 最大存储用户行为
  public maxBreadcrumb = 10;

  private constructor(options: TraceOptions) {
    this.pageId = uuid();
    this.dsn = options.dsn || globalThis.location.origin;
    this.appId = options.appId;
    this.debug = !!options.debug;
    this.perfData = {
      id: generateUniqueId(),
    };
    this.fpId = getFingerprintId("TraceCourse");
    // 忽略其它业务逻辑
    this.observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        this.debug && console.debug(`name    : ${entry.name}`);
        this.debug && console.debug(`type    : ${entry.entryType}`);
        this.debug && console.debug(`duration: ${entry.duration}`);
        if (entry.entryType === "resource") {
          this.handleObserverResource(entry as PerformanceResourceTiming);
        }
      });
    });
  }
  public onGlobalError() {
    window.addEventListener("error", (e) => {
      this.saveError(e);
    });
  }
  public onGlobalClick() {
    window.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      const innerHTML = target.innerHTML;
      const bc: TraceAction = {
        name: "click",
        level: TraceDataSeverity.Normal,
        type: BreadcrumbTypes.CLICK,
        category: BreadcrumbsCategorys.User,
        message: innerHTML,
        time: getTimestamp(),
      };
      this.saveBreadcrumb(bc);
    });
  }

  private handleObserverResource(entry: PerformanceResourceTiming) {
    let level = TraceDataSeverity.Info;
    if (entry.duration > 1000 && entry.duration < 1500) {
      level = TraceDataSeverity.Warning;
    } else if (entry.duration > 1500) {
      level = TraceDataSeverity.Error;
    }
    if (entry.duration > 1000) {
      this.resources.push({
        dataId: hashCode(`${entry.entryType}-${entry.name}`),
        url: entry.name,
        name: `${entry.entryType}-duration-${entry.initiatorType}`,
        type: TraceDataTypes.PERF,
        level,
        message: `duration:${Math.round(entry.duration)}`,
        time: getTimestamp(),
      });
    }
  }

  private createPerfReport() {
    const report = (metric: Metric) => {
      this.perfData = { ...this.perfData, ...mapMetric(metric) };
    };

    setTimeout(() => {
      const supportedEntryTypes = (PerformanceObserver && PerformanceObserver.supportedEntryTypes) || [];
      const isLatestVisibilityChangeSupported = supportedEntryTypes.indexOf("layout-shift") !== -1;

      if (isLatestVisibilityChangeSupported) {
        const onVisibilityChange = () => {
          if (document.visibilityState === "hidden") {
            this.debug && console.log("this.send", this.perfData);
            this.send(this.perfData);
          }
        };
        addEventListener("visibilitychange", onVisibilityChange, { capture: true, once: true });
      } else {
        addEventListener(
          "pagehide",
          () => {
            this.debug && console.log("pagehide", this.perfData);
            this.send(this.perfData);
          },
          { capture: true, once: true }
        );
      }
    });
    return report;
  }
  public saveError(event: ErrorEvent) {
    const target = event.target || event.srcElement;
    const isResTarget = isResourceTarget(target as HTMLElement);
    let traceData: TraceTypeData;
    let breadcrumbData: TraceAction;
    if (!isResTarget) {
      traceData = {
        dataId: -1,
        name: "script-error",
        level: TraceDataSeverity.Error,
        message: event.message,
        time: getTimestamp(),
        type: TraceDataTypes.JAVASCRIPT,
        stack: event.error.stack,
      };
      breadcrumbData = {
        name: event.error.name,
        type: BreadcrumbTypes.CODE_ERROR,
        category: BreadcrumbsCategorys.Exception,
        level: TraceDataSeverity.Error,
        message: event.message,
        stack: event.error.stack,
        time: getTimestamp(),
      };
    } else {
      const nodeName = (target as HTMLElement).nodeName;
      const url = (target as HTMLElement).getAttribute("src") || (target as HTMLElement).getAttribute("href");
      const dataId = hashCode(`${nodeName}${event.message}${url}`);
      traceData = {
        dataId,
        name: "resource-load-error",
        level: TraceDataSeverity.Error,
        message: event.message,
        time: getTimestamp(),
        type: TraceDataTypes.RESOURCE,
      };
      breadcrumbData = {
        name: traceData.name,
        type: BreadcrumbTypes.RESOURCE,
        category: BreadcrumbsCategorys.Exception,
        level: TraceDataSeverity.Warning,
        message: event.message,
        time: getTimestamp(),
      };
    }
    this.resources.push(traceData);
    this.breadcrumb.push(breadcrumbData);
    this.queue.push(this.setTraceData(traceData));
  }
  public saveBreadcrumb(data: TraceAction) {
    this.breadcrumb.push(data);
    if (this.breadcrumb.length > this.maxBreadcrumb) {
      this.breadcrumb.shift();
    }
  }

  public setTraceData(data: TraceTypeData | TracePerf) {
    let type = TraceTypes.CONSOLE;
    let level = TraceLevelType.debug;
    let _data;
    let perf;
    if (!!(data as TraceTypeData).dataId) {
      type = getTraceDataType((data as TraceTypeData).type);
      level = getTraceDataLevel((data as TraceTypeData).level);
      _data = data as TraceTypeData;
    }
    if (!!(data as TracePerf).id) {
      type = TraceTypes.PERF;
      level = getPerfLevel(data as TracePerf);
      perf = data as TracePerf;
    }
    const traceData: TraceData = {
      type,
      level,
      createdAt: getTimestamp(),
      updatedAt: getTimestamp(),
      data: _data,
      perf,
      breadcrumbs: this.breadcrumb,
      traceId: uuid(),
      ua: this.userAgent,
      browserType: this.browserType,
      fpId: this.fpId!,
      appId: this.appId,
      clientType: this.clientType,
      url: document.URL,
      pid: this.pageId,
    };
    this.debug && console.log("[setTraceData]traceData: ", traceData);
    return traceData;
  }
  public send(data: TraceTypeData | TracePerf) {
    const traceData = this.setTraceData(data);
    sendByImg(this.dsn, traceData);
  }
  // 日志打印
  public log(log: TraceDataLog) {
    this.saveBreadcrumb({
      name: "customer-log",
      level: log.level,
      type: dataTypes2BreadcrumbsType(log.type),
      category: dataCategory2BreadcrumbsCategory(log.type),
      message: log.message,
      time: getTimestamp(),
    });
    this.debug && console.debug(`log: ${JSON.stringify(log)}`);
    this.send(log);
  }
  // 普通日志
  public info(message: string, tag?: string) {
    this.log({
      name: "customer-log",
      type: TraceDataTypes.LOG,
      level: TraceDataSeverity.Info,
      message,
      time: getTimestamp(),
      dataId: hashCode(`${message}|${tag || ""}`),
      tag,
    });
  }
  // 警告日志
  public warn(message: string, tag?: string) {
    this.log({
      name: "customer-log",
      type: TraceDataTypes.LOG,
      level: TraceDataSeverity.Warning,
      message,
      time: getTimestamp(),
      dataId: hashCode(`${message}|${tag || ""}`),
      tag,
    });
  }
  // 错误日志
  public error(message: string, tag?: string) {
    this.log({
      name: "customer-error",
      type: TraceDataTypes.LOG,
      level: TraceDataSeverity.Error,
      message,
      time: getTimestamp(),
      dataId: hashCode(`${message}|${tag || ""}`),
      tag,
    });
  }
  public static init(options: TraceOptions): IBaseTrace {
    const traceSdk = new BaseTrace(options);
    traceSdk.observer.observe({
      entryTypes: ["resource"],
    });
    // 忽略部分逻辑
    globalThis.$trace = traceSdk;
    globalThis.fetch = interceptFetch(initNetworkInterceptor(traceSdk, "fetch"));
    // @ts-ignore
    globalThis.XMLHttpRequest = interceptXHR(initNetworkInterceptor(traceSdk, "xhr"));
    // 监听页面性能
    onVitals(traceSdk.createPerfReport());

    setInterval(() => {
      const data = traceSdk.queue.shift();
      if (!data) return;
      traceSdk.debug && console.log("[queue] traceSdk.queue: ", traceSdk.queue);
      sendByImg(traceSdk.dsn, data);
      traceSdk.debug && console.log("[queue] data: ", data);
    }, traceSdk.sendTimer);
    return traceSdk as IBaseTrace;
  }
}
