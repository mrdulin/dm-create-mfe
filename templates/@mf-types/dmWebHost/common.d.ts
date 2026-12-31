// 宿主 common 类型桶的最小类型占位，供生成产物通过 type-check。
// dev 启动时 preset 会从宿主拉取真实 @mf-types.zip 覆盖这里的声明。
import type { History } from "history";
import type { Reducer, Store } from "redux";

export declare const store: Store;
export declare function injectReducer(key: string, reducer: Reducer, replace?: boolean): void;
export declare const history: History;
