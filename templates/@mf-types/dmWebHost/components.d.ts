// 宿主 components 类型桶的最小类型占位，供生成产物通过 type-check。
// dev 启动时 preset 会从宿主拉取真实 @mf-types.zip 覆盖这里的声明。
import type * as React from "react";

export declare const HostRuntimeProvider: React.ComponentType<{
  children?: React.ReactNode;
  renderGlobalStyles?: boolean;
}>;
