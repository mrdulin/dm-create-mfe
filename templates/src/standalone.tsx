import "./standalone.css";
import "@dm/dmui-v4/dist/dmui-v4.css";

import React from "react";
import ReactDOM from "react-dom";
import { createHashHistory } from "history";

// 宿主运行时是 standalone 启动的前置依赖，加载失败直接阻断并给出可读提示。
const renderError = () => {
  document.getElementById("root")!.innerHTML = "宿主运行时加载失败，页面无法启动";
};

const boot = async () => {
  try {
    const { HostRuntimeProvider } = await import("dmWebHost/components/host-runtime/HostRuntimeProvider");
    const { injectReducer, store } = await import("dmWebHost/common/store");
    const { default: App } = await import("./App");
    ReactDOM.render(
      <HostRuntimeProvider>
        <App store={store} injectReducer={injectReducer} history={createHashHistory()} />
      </HostRuntimeProvider>,
      document.getElementById("root")
    );
  } catch (error) {
    console.error(error);
    renderError();
  }
};

boot();
