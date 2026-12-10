const plugin = require("tailwindcss/plugin");

/** @type {import('tailwindcss').Config} */
module.exports = {
  // important 锚点与 MF name 同名：utility 只在该子树内生效，且特异性高于宿主同名类，不受 CSS 注入顺序影响。
  important: ".{{mfName}}",
  corePlugins: {
    // 全局 reset 由宿主负责，子应用不重复注入。
    preflight: false,
  },
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontSize: {
        base: "14px",
        small: "12px",
        mini: "10px",
        // 兼容 chrome 48，不使用响应式 clamp 函数（chrome 79+）；固定值由宿主同名字号兜底。
        globalMarket: "14px",
        globalMarketSmall: "12px",
        17: "17px",
        18: "18px",
        19: "19px",
        middle: "16px",
        large: "20px",
      },
      lineHeight: {
        14: "14px",
        middle: "24px",
        16: "16px",
        20: "20px",
        22: "22px",
        24: "24px",
        28: "28px",
      },
      colors: {
        primary: "#222B38",
        /** 字段颜色上升 */
        up: "#FF4719",
        down: "#34C713",
        zero: "#A6ACB8",
        // 评级颜色
        rating: "#F0BB0E",
        white: "#FFFFFF",
        /** table中高亮 */
        highlightTextInTable: "#F0BB0E",
        textYellow: "#FFE2C2",
        textGrey: "#B8CAE6",
        buttonBlue: "#4D94FF",
        // 主题变量由宿主 CSS 提供；此处只引用变量，不再重复硬编码一份覆盖值。
        main: "var(--dmi-bg-main)",
        module: "var(--dmi-bg-module)",
        "module-highlight": "var(--dmi-bg-module-highlight)",
        transparent: "transparent",
        plus: "#FE6619",
        minus: "#34C734",
      },
      spacing: {
        1: "1px",
        2: "2px",
        4: "4px",
        5: "5px",
        6: "6px",
        7: "7px",
        8: "8px",
        9: "9px",
        10: "10px",
        12: "12px",
        14: "14px",
        16: "16px",
        20: "20px",
        21: "21px",
        22: "22px",
        24: "24px",
        30: "30px",
        38: "38px",
        40: "40px",
      },
      borderRadius: {
        2: "2px",
        3: "3px",
        4: "4px",
        8: "8px",
        11: "11px",
        13: "13px",
      },
      flex: {
        2: "2 2 0%",
        3: "3 3 0%",
        9: "9 9 0%",
        11: "11 11 0%",
      },
    },
  },
  plugins: [
    plugin(({ addUtilities }) => {
      addUtilities({
        ".scrollbar-x-hide": {
          "&::-webkit-scrollbar": {
            height: "0",
          },
        },
        ".scrollbar-y-hide": {
          "&::-webkit-scrollbar": {
            width: "0",
          },
        },
      });
    }),
  ],
};
