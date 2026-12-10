import React from "react";

/**
 * 占位页面：仅用于让生成产物可编译。迁移业务代码时替换本文件。
 * pageType / type / id 与宿主挂载契约保持一致，不可删减。
 */
export type PageProps = {
  pageType: "independent" | "f9";
  type?: string;
  id?: string;
};

const Page: React.FC<PageProps> = () => (
  <div style={{ padding: 16 }}>请迁移业务代码到 src/Page.tsx</div>
);

export default Page;
