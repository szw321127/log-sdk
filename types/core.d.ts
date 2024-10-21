type FingerprintOptions = {
  font?: string;
  reactStyle?: string | CanvasGradient | CanvasPattern;
  contentStyle?: string | CanvasGradient | CanvasPattern;
  textBaseline?: CanvasTextBaseline;
  content?: string;
};

type Quotas = "FCP" | "TTFB" | "LCP" | "CLS" | "FID" | "INP";