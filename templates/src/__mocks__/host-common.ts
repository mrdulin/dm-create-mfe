import { configureStore } from "@reduxjs/toolkit";
import React from "react";
import { vi } from "vitest";

// dmWebHost/<type> 五个类型桶在测试环境不可解析，统一指向本 stub；具体用例用 vi.mock 覆写。
// 导出按成员实际类型分区（common / components / hooks）；迁移时按本子应用真实用到的成员补齐，
// hook 参数类型优先从宿主类型声明派生（Parameters<typeof import("dmWebHost/hooks").xxx>[0]）。

// common 类型桶
export const store = configureStore({ reducer: () => ({}) });
export const injectReducer = vi.fn();
export const removeReducer = vi.fn();
export const history = {
  listen: vi.fn(() => () => undefined),
  push: vi.fn(),
  replace: vi.fn(),
  location: { pathname: "/", search: "", hash: "" },
};

// components 类型桶
export const HostRuntimeProvider: React.FC<{ renderGlobalStyles?: boolean }> = ({ children }) =>
  React.createElement(React.Fragment, null, children);

// hooks 类型桶（按需补充）
export function useRequestId(): symbol {
  return Symbol();
}
