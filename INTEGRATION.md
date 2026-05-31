# OASISBIO 系统智能分析与“磨砂玻璃”视觉模组对接文档

本篇文档旨在针对 OasisBio 的架构进行系统盘点，定位各模块的设计与交互机制，并为技术团队提供一份详实的、面向实际功能拓展的开发对接手册。

---

## 一、 系统现状与健康度检查 (System Health Assessment)

我们在部署完全新的 **Frosted Glass (磨砂玻璃与高透双点散色)** 视觉视觉模组后对整条链路进行了全面排查：

1. **编译与类型安全验证（Lint & Compile）**
   - 排除任何 TypeScript 隐式类型转换、加法隐式运算错误（如：`hash += strName.charCodeAt(i)` 表达式类型断言已闭合）。
   - 主流程无编译堵塞及渲染闭环问题，线上容器集成完全正常。
2. **API 容错与无密钥本地退避结构 (Graceful Falling-back)**
   - 全面验证：未加载 `GEMINI_API_KEY` 时，全流程运行在“离线本地沙箱 (Local Matching Fallback)”机制上。运用了可预测性高的字符哈希映射及词根概率分析，模拟出极具思想深度的科幻感三维特征属性值，确保即使用户未接入云端也能取得完整的、可导出的预览。
3. **性能与重负载适配 (Performance Check)**
   - 动态双点模糊渲染（Radial Gradient Highlights + Box Shadows）不依赖外源大图或耗电库，纯用高度优化的原生 Tailwind CSS 4 及 CSS custom variables 实现硬件加速，确保 Canvas 缩放时每帧渲染不丢帧。

---

## 二、 视觉设计契约：“磨砂玻璃 (Frosted Glass)”标准

团队在扩充新页面、新增分享图卡模板时，**必须严格遵循**以下视觉物理模型，以维持全站高档细腻的暗黑科技感：

### 1. 核心容器与布局比例
- **金标尺寸**：`1200px` × `630px` (完全符合 Open Graph 与 Twitter Cards 官方社交分享预览的最佳比例：1200×630)。
- **布局分包**：
  - 外边距（Padding）统一采用 `80px`（以维持高档设计特有的“呼吸美学 (Generous negative space)”）。
  - 内附轻型亚克力质感衬框（`inner-border`），定位在 `absolute inset-[40px]`，用极其微弱的 `white/[0.02]`（2%不透明度白）渲染，并在四个折角加饰长宽为 `16px` (4rpx) 的直角框（不透明型 `white/[0.12]`）。

### 2. 双相冷色斑驳折射 (Dual-Point Glows)
- **卡片底层背景**：`#000000` (100% 纯黑)，其衬映出的玻璃反射至关重要。
- **动态折射公式**：
  - 核心散色点一是坐标在 `(20%, 30%)` 的高明度色，用于突出局部（例：翡翠绿 `rgba(16, 185, 129, 0.08)`）。
  - 核心散色点二是坐标在 `(80%, 70%)` 的辅配色，用于构建环境交织（例：青色 `rgba(6, 182, 212, 0.07)` ）。
  - 配置极微弱的纯正线性光扫描：`linear-gradient` (4px 为周期，4% 透明度) 渲染出微型晶格。

### 3. 万类互联：随机渐变款式算法 (Randomized Black-Base Gradients)
为了增加系统的艺术差异性与玩家高定质感，模组引入了 **黑色主体 + 高保真双点随机渐变算法**。在维持底色绝对纯黑 (`#000000`) 的前提下，通过数学公式自动生成优雅、不乱色、不刺眼的冷淡系双相散色：
- **色相过渡保护 (Hue Shift Shift-Transition)**：
  - 第一色相 $H_1$ 于区间 $[0, 360)$ 随机拾取。
  - 第二色相 $H_2$ 在 $H_1$ 的基础上强制偏移 $80^\circ \sim 200^\circ$（即 $H_2 = (H_1 + 80 + \text{Random}(120)) \pmod{360}$），从几何学上锁死了互补色或邻近优雅过渡色，杜绝出现灰脏死色。
- **饱和度与亮度约束**：
  - 饱和度限制于较为饱满的 $80\% \sim 100\%$。
  - 亮度控制在 $50\% \sim 60\%$（高雅冷光波段）。
- **微克级透明度注入**：
  - 左上角斑斑点色彩透明度限定在 `0.08` ($8\%$)，右下角限定在 `0.07` ($7\%$)。此公式确保了即使有霓虹色彩爆发，卡片整体绝大部分区域依然保留神圣的 **100% 纯黑色泽**，避免画面坍塌为彩色泥沼。
- **对应 JSON 状态树变量**：
  ```typescript
  interface CustomGlow {
    g1: string;     // 左上角带透明度散色：rgba(...)
    g2: string;     // 右下角带透明度散色：rgba(...)
    accent: string; // 主光标/标题高亮文字十六进制色码值：#hex
    name: string;   // 由算法命名的量子态标识，例如 "Neural Aura #4928"
  }
  ```

---

## 三、 接口对接规范 (API Documentation)

团队用于接入用户回答，分析生成多维人格标识的主要服务器接口信息如下：

### 1. 简要说明
- **服务路径**：`POST /api/profile/analyze`
- **控制类型**：极简高吞吐，无环境依赖，自动处理 Gemini 断连、频率受限、密钥缺失等。
- **请求内容类型**：`application/json`

### 2. 请求报文 (Request Payloads)

```json
{
  "name": "CEASER ZHAO",
  "answers": {
    "greatest-fear": "Becoming someone I can no longer recognize.",
    "perfect-happiness": "A timeless state in a quiet observatory.",
    "main-characteristic": "Infinite philosophical skepticism."
  }
}
```

- **参数限制**：
  - `name`: 字符串，选填。默认备用值为 `"ANONYMOUS"`。
  - `answers`: 对象。必须。键为各问卷 ID（支持内置 Preset 如 `greatest-fear`，亦支持自定义自定义文本键名），值为深度解答文字。

### 3. 响应报文 (Response Payloads)

```json
{
  "fragmentId": "Identity Fragment #0281",
  "signals": [
    { "name": "CURIOSITY", "value": 91 },
    { "name": "AMBITION", "value": 87 },
    { "name": "ROMANTICISM", "value": 73 }
  ],
  "assessment": "A preserved consciousness exhibiting a strong tension between analytical observation and poetic resignation.",
  "isMock": false
}
```

- **字段约束**：
  - `fragmentId`: 格式一致的 sci-fi 身份编号，符合 `Identity Fragment #0[four-digit-number]` 规则。
  - `signals`: 恰好 3 个元素的数组，每个条目内包含 `name` (特征维度名词，严寒高级感) 与 `value` (介于 `30` 至 `99` 的比率整数)。
  - `assessment`: 1 至 2 句的高维哲学思辨评估句。
  - `isMock`: 布尔值，用于指示本次运行是由本地哈希内核模拟而出，还是通过了生产网络调用。

---

## 四、 本地与云端双核开发指南 (Double-Engine Strategy)

### 1. 服务初始化与密钥守护
本模块通过 Node.js 原生加载服务器。对于安全性极高的 `GEMINI_API_KEY`，项目在 `server.ts` 底层使用了标准的**惰性动态初始化模式 (Lazy-loading Pattern)**：

```typescript
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null; // 若环境变量为空或未改写，直接退避至本内核处理，防止后端强崩。
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: apiKey });
  }
  return aiClient;
}
```
*提示：切勿使用带有 `VITE_` 前缀的密钥注入给前端代码，所有的大模型智能算力均由该后台中继代转，阻断泄露风险。*

### 2. 人格信号大模型提示工程调参 (Highly Curated Prompt)
作为冷淡感、精工制造级 AI 档案平台，在向 Gemini 发起识别时，通过结构化返回参数（`Structure JSON Schema`）使模型返回质量高度可控，避免出现常见的“热情客服”、“HR 鸡汤评分”：

- **温度限制 (Temperature)**: `0.25`。调低温标是为了增强相同输入下的决定论返回度。
- **形容词库约定**: 采用高级冷淡科研词汇（例：*Rational Solitude, Stoic Sincerity, Tempered Ambition* 等），严格摒弃类似 *Team Player* 等带有温情色彩的世俗标签。

---

## 五、 脚手架执行与集成指令 (Dev & Deploy Tools)

在生产和开发流中，请使用以下指令进行管理：

```bash
# 1. 运行本地开发调试服务 (带热编译后端支持)
npm run dev

# 2. 对 TypeScript 底层执行全面的类型健康校验 (集成进 CI 流)
npm run lint

# 3. 将 Express + Vite 联合打包为高内聚、秒热启的独立分发包
npm run build

# 4. 在生产或 Cloud 容器极简化启动
npm start
```

### 构建打包机制原理解析
执行 `npm run build` 时，系统将：
1. 调用 `vite build` 压缩前端纯 SPA 静态页面代码，输出至 `/dist`。
2. 使用高能 CJS 编译器 `esbuild` 将 `server.ts` 以及其引用的服务器模块合并、规范化。把 TypeScript 转成极轻质、绝对寻址的自闭合 `dist/server.cjs` 代码。
3. 团队无需在宿主环境重装一大堆零散包，极快冷启动。
