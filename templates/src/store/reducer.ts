// 占位 reducer：App.tsx 在渲染前调用 injectReducer，迁移业务 slice 时替换本文件。
import { combineReducers } from "redux";

const placeholder = (state: Record<string, unknown> = {}) => state;

export const reducer = combineReducers({ placeholder });
