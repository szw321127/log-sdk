import { getTimestamp } from "./index";
const { fetch: originFetch } = window;

export type OnFetchError = {
  url: string;
  status: number;
  statusText: string;
  method: "POST" | "GET";
  body: any;
  elapsedTime: number;
};

export type InterceptFetchType = {
  onError: (error: OnFetchError) => void;
};

// 拦截fetch
const interceptFetch = ({ onError }: InterceptFetchType) => {
  return async (...args: any) => {
    const [url, options] = args;
    const startTime = getTimestamp();
    let res;
    try {
      res = await originFetch(url, options);
    } catch (err) {}
    if (!res) return;
    if (!(res.ok && res.status >= 200 && res.status < 300)) {
      onError({
        url,
        status: res.status,
        statusText: res.statusText,
        method: options.method,
        body: options.body,
        elapsedTime: getTimestamp() - startTime,
      });
    }

    return res;
  };
};

export default interceptFetch;
