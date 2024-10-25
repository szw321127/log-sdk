declare type OnFetchError = {
  url: string;
  status: number;
  statusText: string;
  method: string;
  body: any;
  elapsedTime: number;
};

declare type OnBeforeOptions = {
  url: string;
  method: string;
  options?: RequestInit | string;
};

declare type InterceptFetchType = {
  appId: string;
  pagePath: string;
  onBefore: (data: OnBeforeOptions) => void;
  onAfter: (res: Response) => void;
  onError: (error: OnFetchError) => void;
};
