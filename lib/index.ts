import { BaseTrace } from "@/core";
import { IBaseTrace, TraceOptions } from "index";

let instance: IBaseTrace;

export const init = (options: TraceOptions) => {
  if (!options.appId) {
    return console.error(new Error("appId is required"));
  }
  if (instance && instance.appId === options.appId) {
    return instance;
  }
  instance = BaseTrace.init(options);
  options.debug && console.log("instance: ", instance);
  return instance;
};

globalThis.$traceInit = init;
