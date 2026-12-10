import React from "react";
import "tailwindcss/tailwind.css";
import { ConfigProvider as DmuiConfigProvider } from "@dm/dmui-v4";
import { Provider } from "react-redux";
// antdV4 保留仅为 dmui-v4 提供 antd 4 中文 locale，不引入 antd v3 的 ConfigProvider 与样式。
import zh_CN_dmuiv4 from "antdV4/lib/locale-provider/zh_CN";

import { Empty } from "@/components/antd/empty";
import { PageType } from "@/utils/handle";
import { ReducerKey } from "@/enums/reducerKey";
import { reducer as institutionPositionReducer } from "@/store/reducer";
import InstitutionPositionPage from "@/Page";
import { anchorRef, getAnchorContainer } from "./global-ui-config";

type HostStoreModule = typeof import("dmWebHost/common/store");

/**
 * Bridge 与 standalone 共用的 App props。
 * store 与 injectReducer 的签名直接取自宿主生成类型，不在子应用维护窄副本。
 */
export type AppProps = {
  pageType?: "independent" | "f9";
  type?: string;
  id?: string;
  /** 宿主主 runtime 的 store，与写权限的 store 必须是同一个实例。 */
  store: HostStoreModule["store"];
  injectReducer: HostStoreModule["injectReducer"];
};

const App: React.FC<AppProps> = (props) => {
  const { pageType, type, id, store, injectReducer } = props;
  // 宿主 store 首次挂载时可能尚未注册 slice，需在渲染前同步注入。slice 生命周期归宿主页签管理：
  // 仅切换路由而卸载子应用时不能移除 slice，否则宿主 closeTab 之前状态就被清掉。
  injectReducer(ReducerKey.Bond_InstitutionPosition, institutionPositionReducer);

  const resolvedPageType = pageType === "f9" ? PageType.F9 : PageType.Independent;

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
          <InstitutionPositionPage pageType={resolvedPageType} type={type} id={id} />
        </DmuiConfigProvider>
      </Provider>
    </div>
  );
};

export default App;
