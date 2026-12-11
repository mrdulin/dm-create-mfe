import React from "react";
import type { History } from "history";
import { Link, Route, Router, Switch } from "react-router-dom";

/**
 * 示例路由：路径为宿主完整路径，前缀由生成时的 routeBase 决定。
 * 迁移业务代码时替换示例页面，保留 Router 与 history 透传契约。
 */
const ExamplePage: React.FC = () => (
  <div style={{ padding: 16 }}>请迁移业务代码到 src/Page.tsx</div>
);

const ExampleDetailPage: React.FC = () => (
  <div style={{ padding: 16 }}>示例详情页</div>
);

const Page: React.FC<{ history: History }> = ({ history }) => (
  <Router history={history}>
    <div style={{ padding: 16 }}>
      <nav>
        <Link to="{{routeBase}}/example">示例列表</Link>
        {" | "}
        <Link to="{{routeBase}}/example/detail">示例详情</Link>
      </nav>
      <Switch>
        <Route path="{{routeBase}}/example/detail" component={ExampleDetailPage} />
        <Route exact path="{{routeBase}}/example" component={ExamplePage} />
      </Switch>
    </div>
  </Router>
);

export default Page;
