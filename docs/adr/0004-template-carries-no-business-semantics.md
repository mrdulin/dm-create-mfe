# 模板不承载业务语义

内置模板只保留通用模板代码：`Page` 零 props，`App` 只接收宿主的 `store` / `injectReducer` 并以 `ReducerKey.Placeholder` 注入占位 reducer，不声明 `pageType` / `type` / `id`，不保留业务枚举或业务命名。此前模板以机构持仓子应用为基线，把它的挂载契约与占位枚举一起复制，导致每个生成产物都带上一套与自身无关的 `pageType="independent" | "f9"` 和机构持仓命名——平安利顺迁移后 `pageType` 成了从未被读取的死 prop 就是实例。现在用「只给通用骨架」替代「复制可用基线」：业务侧迁移时自行声明所需 props 与 slice key。代价是业务侧要多写几行入口接线；收益是模板不再把某个业务的契约固化为所有子应用的默认值。
