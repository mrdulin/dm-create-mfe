import React from "react";
import { createBridgeComponent } from "@module-federation/bridge-react/base";
import { HostRuntimeProvider } from "dmWebHost/components/host-runtime/HostRuntimeProvider";

import App from "@/App";
import type { AppProps } from "@/App";

/**
 * 自有路由应用组件经 Bridge 暴露给宿主：宿主用 createRemoteAppComponent 消费；
 * store/history 由 App 直连 dmWebHost expose 获取（realm 单例），不接收工程依赖 props。
 * 本模块只负责渲染页面。
 * Bridge 的独立 root 内同步宿主主题，但不重复注入全局样式；Redux Provider 由 App 挂载。
 */
export default createBridgeComponent({
  rootComponent: (props: AppProps) => (
    <HostRuntimeProvider renderGlobalStyles={false}>
      <App {...props} />
    </HostRuntimeProvider>
  ),
});
