import { encode } from "js-base64";
import { safeStringify } from "lib/core";

export function sendByImg(url: string, data: TraceData) {
  const spliceStr = url.indexOf("?") === -1 ? "?" : "&";
  const imageUrl = `${url}${spliceStr}data=${encode(safeStringify(data))}`;
  let img: HTMLImageElement | null = new Image();
  img.src = imageUrl;
  img.onload = function () {
    console.log("Tracking data sent successfully!");
    img = null;
  };
  img.onerror = function () {
    console.error("Failed to send tracking data.");
    img = null;
  };
}

export function sendBeacon(url: string, data: TraceData) {
  if (typeof navigator === "undefined") return;
  navigator.sendBeacon && navigator.sendBeacon(url, JSON.stringify(data));
}

export function sendByXHR(url: string, data: TraceData) {
  const xhr = new XMLHttpRequest();
  xhr.open("post", url);
  xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
  xhr.withCredentials = true;
  xhr.send(safeStringify(data));
}

export function sendByFetch(url: string, data: TraceData) {
  fetch(url, {
    method: "POST",
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json;charset=UTF-8" },
    credentials: "include",
  });
}
