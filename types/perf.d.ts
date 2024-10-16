
// webVitals性能收集信息接口
interface ITracePerf {
  id: string
  LCP?: number
  // LCPRating?: TracePerfRating
  FID?: number
  // FIDRating?: TracePerfRating
  FCP?: number
  // FCPRating?: TracePerfRating
  TTFB?: number
  // TTFBRating?: TracePerfRating
  CLS?: number
  // CLSRating?: TracePerfRating
  INP?: number
  // INPRating?: TracePerfRating
}