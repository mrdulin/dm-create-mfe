import React from "react";
// remote 构建会排除 tailwindcss/tailwind.css（宿主已提供全局样式）。
// 只引入 utilities，让 tailwind.config.js 的 important 锚点生效，且不重复注入 base/preflight。
import "tailwindcss/utilities.css";
import { ConfigProvider as DmuiConfigProvider } from "@dm/dmui-v4";
import { Provider } from "react-redux";
// antdV4 保留仅为 dmui-v4 提供 antd 4 中文 locale，不引入 antd v3 的 ConfigProvider 与样式。
import zh_CN_dmuiv4 from "antdV4/lib/locale-provider/zh_CN";

import { Empty } from "@/components/antd/empty";
import { ReducerKey } from "@/enums/reducerKey";
import { reducer } from "@/store/reducer";
import Page from "@/Page";
import { anchorRef, getAnchorContainer } from "./global-ui-config";
import { injectReducer, store } from "dmWebHost/common/store";
import { history } from "dmWebHost/common/history";

/**
 * Bridge 与 standalone 共用的 App props：只有业务参数，无工程依赖 prop。
 * store/injectReducer/history 均经 realm 单例注册表直连 expose（见 ADR 0062）。
 */
export type AppProps = Record<string, never>;

const App: React.FC<AppProps> = () => {
  // 宿主 store 首次挂载时可能尚未注册 slice，需在渲染前同步注入。slice 生命周期归宿主页签管理：
  // 仅切换路由而卸载子应用时不能移除 slice，否则宿主 closeTab 之前状态就被清掉。
  injectReducer(ReducerKey.Placeholder, reducer);

  return (
    // 锚点容器供 Tailwind important 选择器与 Portal 共用；relative 作为弹层定位基准，height 保持原高度链。
    <div ref={anchorRef} className="{{mfName}}" style={{ height: "100%", position: "relative" }}>
      <Provider store={store}>
        <DmuiConfigProvider
          locale={zh_CN_dmuiv4}
          autoInsertSpaceInButton={false}
          renderEmpty={() => <Empty />}
          getPopupContainer={getAnchorContainer}
        >
          <Page history={history} />
        </DmuiConfigProvider>
      </Provider>
    </div>
  );
};

export default App;
