// webVitals性能收集信息接口

declare enum TracePerfRating {
  GOOD = "good",
  NEEDS_IMPROVEMENT = "needs improvement",
  POOR = "poor",
}

interface ITracePerf {
  id: string;
  // 指标值
  LCP?: number;
  // 指标衡量值
  LCPRating?: TracePerfRating;
  FID?: number;
  FIDRating?: TracePerfRating;
  FCP?: number;
  FCPRating?: TracePerfRating;
  TTFB?: number;
  TTFBRating?: TracePerfRating;
  CLS?: number;
  CLSRating?: TracePerfRating;
  INP?: number;
  INPRating?: TracePerfRating;
}
