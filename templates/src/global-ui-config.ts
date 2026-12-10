import React from "react";
import { message } from "@dm/dmui-v4";

/**
 * Tailwind 作用域锚点：App 挂载后由 Portal 容器读取；未挂载时回退 body，兼容首帧弹层。
 * 锚点定义留在本模块，App 与全局配置共用同一个 ref；放到 App 会与本模块的 side-effect import 形成循环依赖。
 */
export const anchorRef = React.createRef<HTMLDivElement>();
export function getAnchorContainer(): HTMLElement {
  return anchorRef.current ?? document.body;
}

// 宿主 Page.tsx 全局将 message 限制为单条；duration 显式设为 3 秒，避免被其他页面的全局配置改写。
// getContainer 让 message 的 Portal 落在 Tailwind 作用域锚点内，否则 utility 无法命中弹层内容。
message.config({ maxCount: 1, duration: 3, getContainer: getAnchorContainer });
