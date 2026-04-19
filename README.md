# 抽奖转盘 (Lottery Wheel)

一个基于 HarmonyOS Canvas 实现的趣味抽奖转盘，具备可配置的奖项、差异化概率和沉浸式中奖特效，旨在鼓励用户参与和消费。

本项目基于华为 Codelabs 的抽奖转盘示例进行二次开发，所有功能增强均在 AI 辅助下完成。

## 🎯主要功能

- **可配置的奖项体系**：支持消费券（淘宝/京东/拼多多）与多档位现金奖励，奖项顺序可按需调整。

- **差异化概率算法**：抽到消费券的概率高于低额现金，抽到高额现金的概率远低于低额现金，符合“鼓励消费、大奖惊喜”的设计目标。

- **智能中奖交互**：
  - 抽到消费券时，弹窗询问“是否前往平台使用”，选择“是”可跳转至对应移动端页面。
  - 抽到现金时，弹窗提示金额并提供“开心收下”按钮。

- **优化的转盘视觉**：
  - 文字根据扇区大小动态计算字号，长文本自动换行。

- **持续彩带庆祝特效**：中奖弹窗显示期间，彩带粒子持续滚落，营造强烈的中奖氛围。

## 📂项目结构

entry/src/main/ets/
├── common/
│   └── constants/
│       ├── ColorConstants.ets      # 扇区颜色常量
│       ├── CommonConstants.ets     # 奖项列表与权重配置
│       └── StyleConstants.ets      # 样式常量
├── utils/
│   ├── CheckEmptyUtils.ets         # 空值校验工具
│   └── Logger.ets                  # 日志工具
├── entryability/
│   └── EntryAbility.ts             # 应用入口
├── libs/
│   └── canvas-confetti/
│       └── index.ets               # 彩带特效库（本地模拟）
├── pages/
│   ├── CanvasPage.ets              # 转盘主页面
│   └── WebViewPage.ets             # 消费券跳转页面
├── view/
│   ├── ConfettiEffect.ets          # 彩带特效组件
│   └── PrizeDialog.ets             # 中奖弹窗
└── viewmodel/
    ├── DrawModel.ets               # 转盘绘制与抽奖逻辑
    ├── FillArcData.ets             # 扇区数据模型
    └── PrizeData.ets               # 奖项数据模型

## 🚀 如何运行

1. **环境要求**：安装 DevEco Studio（NEXT 版本）。
2. **克隆项目**：
   git clone https://github.com/OSSD-Course-SYSU-2/2026Spring-25307172-Lab1.git
3. **打开项目**：用 DevEco Studio 打开，等待依赖同步完成。
4. **运行**：连接真机或启动模拟器，点击运行按钮即可。

## 📝基于原项目的修改说明（AI 辅助实现）

| 修改项 | 原项目情况 | AI 辅助实现的功能 |
| :--- | :--- | :--- |
| **奖项配置** | 固定奖品列表 | 替换为 3 种消费券 + 5 种现金奖励，并调整为消费券与现金交叉分布 |
| **抽奖概率** | 等概率随机 | 实现权重差异化算法：消费券总权重 60，现金总权重 40，且高额现金权重大于低额现金 |
| **中奖交互** | 简单弹窗提示 | 消费券中奖后增加二次确认弹窗，选择“是”可跳转至淘宝/京东/拼多多移动端页面 |
| **庆祝特效** | 无 | 使用鸿蒙原生 Particle 组件，实现中奖后持续滚落的彩带粒子特效 |
| **指针准确性** | 存在指向偏差 | 统一 Canvas 绘制与获奖索引计算的角度坐标系，确保“先定奖、后转盘”逻辑正确 |

## 💡AI 协作说明

本项目在开发过程中使用了 DevEco Studio 内置的 CodeGenie（AI 编程助手），通过自然语言提示词完成了以下协作：
- 奖项数组与权重配置的批量生成
- 转盘绘制逻辑的优化与 bug 修复
- 彩带特效方案的多次迭代（最终选用原生 Particle 组件）
- README 文档的结构化生成

所有修改均已整合在项目代码中，可通过 Git 提交记录追溯。

## 📄许可证

本项目基于 MIT License 开源。

## 原项目链接

https://developer.huawei.com/consumer/cn/codelabsPortal/carddetails/tutorials_NEXT-CanvasComponent