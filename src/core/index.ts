export * from "./webvitals";
export * from "./interface";

/**
 * 帆布指纹识别技术。它是一种利用帆布纹理特征进行身份验证的方法。
 * 具体实现的思路，就是利用 HTML5 的画布的 Canvas 特性，通过 Canvas 生成的图片，然后转换成哈希码，从而形成用户指纹。
 */
export const getFingerprintId = (options?: FingerprintOptions) => {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const txt = options?.content || "log-sdk";
  ctx.textBaseline = options?.textBaseline ?? "top";
  ctx.font = options?.font ?? "14px 'Arial'";
  ctx.fillStyle = options?.reactStyle ?? "#f60";
  // 先画一个100x20矩形内容
  ctx.fillRect(10, 10, 100, 20);
  ctx.fillStyle = options?.contentStyle ?? "#069";
  // 把字填充到矩形内
  ctx.fillText(txt, 2, 15);
  const b64 = canvas.toDataURL().replace("data:image/png;base64,", "");
  const bin = globalThis.atob(b64);
  const crc = bin2hex(bin.slice(-16, -12));
  return crc;
};

export const bin2hex = (bin: string) => {
  // 填充二进制字符串，使其长度成为4的倍数
  while (bin.length % 4 !== 0) {
    bin = "0" + bin;
  }

  let hex = "";
  for (let i = 0; i < bin.length; i += 4) {
    let chunk = bin.slice(i, i + 4);
    let decimal = parseInt(chunk, 2);
    hex += decimal.toString(16).toUpperCase();
  }
  return hex;
};

export const getFetchStatusLevel = (status: number): TraceDataSeverity => {
  if (status >= 500) {
    return TraceDataSeverity.Critical;
  } else if (status >= 400) {
    return TraceDataSeverity.Error;
  } else if (status >= 300) {
    return TraceDataSeverity.Warning;
  } else if (status >= 200) {
    return TraceDataSeverity.Info;
  } else {
    return TraceDataSeverity.Else;
  }
};

// 获取时间
export const getTimestamp = (): number => Date.now()
