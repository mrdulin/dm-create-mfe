import React from "react";

/**
 * Tailwind 作用域锚点：App 挂载后由 Portal 容器读取；未挂载时回退 body，兼容首帧弹层。
 * 锚点定义留在本模块，App 与全局配置共用同一个 ref；放到 App 会与本模块的 side-effect import 形成循环依赖。
 */
export const anchorRef = React.createRef<HTMLDivElement>();
export function getAnchorContainer(): HTMLElement {
  return anchorRef.current ?? document.body;
}

// 不在模块顶层调用 message.config / notification.config：@dm/dmui-v4 的 message 是 singleton 全局配置，
// 改写 maxCount / duration / getContainer 会连带影响宿主与其他子应用；message 沿用宿主全局配置与库默认容器。
