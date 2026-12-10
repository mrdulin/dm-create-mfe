import type * as React from "react";

// 宿主运行时 Provider 的最小类型占位，供生成产物通过 type-check。
// dev 启动时 preset 会从宿主拉取真实 @mf-types.zip 覆盖这里的声明。
export declare const HostRuntimeProvider: React.ComponentType<{
  children?: React.ReactNode;
  renderGlobalStyles?: boolean;
}>;
