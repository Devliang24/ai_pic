# Claude Code Agent Skills 入门指南：5 分钟学会让 Claude 更懂你

你可能遇到过这种情况：每次让 Claude 写代码，都得重复告诉它「用我们的规范」「用 TypeScript 严格模式」「提交信息要这样写」……烦死了对吧？

**Agent Skills 就是来解决这个问题的！**

简单来说，Skill 就是一个说明书，告诉 Claude 「遇到这种情况，照着我写的做」。一旦创建了这个 Skill，Claude 就像被打通了任督二脉，下次你再说类似的话，它直接就懂了。

就像你教会了一个新同事，以后同类任务它都能搞定。

---

## 1. 什么是 Agent Skill？

Agent Skill 是一个 **Markdown 文件**，里面写着：
- 这个 Skill 叫什么名字
- 什么时候用它
- 具体要怎么做

当你的请求和 Skill 的描述匹配时，Claude 会自动调用它。**你不用特意说「用一下我的 Skill」，它自己就会用！**

举个例子

你创建了一个 Skill 叫 `explaining-code`，描述写着：

> 当解释代码怎么工作的时候使用，包含 ASCII 图和类比

以后你说「这段代码是怎么运作的？」Claude 就会自动用这个 Skill，解释的时候给你画图 + 打比方。

![Agent Skill 工作流程](images/skill-workflow.jpg)

---

## 2. Skill 存在哪里？

Skill 存放的位置决定了谁能用到它：

| 位置 | 路径 | 谁能用 |
|------|------|--------|
| 个人 | `~/.claude/skills/` | 你，所有项目都能用 |
| 项目 | `.claude/skills/` | 仓库里的所有人 |
| 企业 | 托管设置 | 组织里所有人 |
| 插件 | 插件目录 | 安装插件的人 |

**优先级**：企业 > 个人 > 项目 > 插件

![Skill 存放位置](images/skill-storage.jpg)

---

## 3. 创建你的第一个 Skill

跟着这 5 步走，5 分钟搞定！

![创建 Skill 步骤](images/skill-creation-steps.jpg)

### 第 1 步：查看现有 Skills

先看看 Claude 现在已经有啥：

```
What Skills are available?
```

### 第 2 步：创建 Skill 目录

```
mkdir -p ~/.claude/skills/explaining-code
```

### 第 3 步：编写 SKILL.md

这是 Skill 的核心文件，必须叫 `SKILL.md`，放在刚才创建的目录里：

```yaml
---
name: explaining-code
description: 用图表和类比解释代码。当解释代码如何工作、教学代码库、或者用户问"这是怎么工作的"时使用。
---

# 代码解释专家

## 使用方法

解释代码时，必须包含：

1. **先打比方**：用生活中的东西对比代码概念
2. **画个图**：用 ASCII 艺术展示流程和结构
3. **走一遍代码**：逐行解释发生了什么
4. **提醒坑点**：常见的错误和误解

保持对话式的解释风格。复杂概念多用几个类比。
```

### 第 4 步：加载 Skill

Skill 创建或修改后会自动加载。验证一下：

```
What Skills are available?
```

你应该能看到 `explaining-code` 和它的描述。

### 第 5 步：测试一下

打开项目里的任意文件，问 Claude：

```
这段代码是怎么工作的？
```

它应该会用你的 Skill，解释里带上类比和 ASCII 图！

---

## 4. SKILL.md 文件结构

每个 Skill 只需要一个 `SKILL.md` 文件，分为两部分：

### YAML 元数据（必须项）

```yaml
---
name: skill-名称           # 只能用小写字母、数字、连字符
description: 简短描述       # 告诉 Claude 什么时候用它
---
```

### Markdown 说明

元数据下面就是你写的指导文档。随便你怎么组织，可以包括：
- 使用说明
- 示例
- 最佳实践
- 警告信息

---

## 5. 常用配置选项

### 控制工具访问 allowed-tools

有些 Skill 只读，不能修改文件。用 `allowed-tools` 限制 Claude 能用的工具：

![工具访问控制](images/allowed-tools.jpg)

```yaml
---
name: 只读文件分析
description: 只读方式读取文件，不能修改任何内容。
allowed-tools:
  - Read
  - Grep
  - Glob
---
```

### 指定使用的模型 model

有些任务需要更强的推理能力，可以指定模型：

```yaml
---
name: 代码分析
description: 深度分析代码质量和安全问题
model: claude-sonnet-4-20250514
---
```

### 在独立环境中运行 context: fork

复杂的多步骤任务，不想污染主对话。用 `context: fork`：

```yaml
---
name: 代码质量分析
description: 分析代码质量并生成详细报告
context: fork
---
```

### 定义 Hooks

在 Skill 执行前后运行脚本：

```yaml
---
name: 安全操作
description: 执行带安全检查的操作
hooks:
  PreToolUse:
    - matcher: "Bash"
      hooks:
        - type: command
          command: "./scripts/security-check.sh $TOOL_INPUT"
          once: true      # 每次会话只运行一次
---
```

---

## 6. 使用支持文件（渐进式披露）

`SKILL.md` 保持简洁（建议 500 行以下），详细的文档放单独文件，Claude 需要时再加载。

### 推荐的多文件结构

```
my-skill/
├── SKILL.md              # 必填！概览和导航
├── reference.md          # 详细 API 文档（需要时加载）
├── examples.md           # 使用示例（需要时加载）
└── scripts/
    └── helper.py         # 实用脚本（执行，不加载内容）
```

### SKILL.md 中引用支持文件

```markdown
## 概述

[核心说明在这里]

## 额外资源

- 完整 API 细节看 [reference.md](reference.md)
- 使用示例看 [examples.md](examples.md)

## 实用脚本

验证输入文件，运行辅助脚本：
```bash
python scripts/validate_form.py input.txt
```
```

**好处**：详细内容在需要时才加载，不浪费上下文窗口！

---

## 7. Skill 可见性控制

Skill 有三种调用方式：

| 调用方式 | 说明 | 受 user-invocable 影响 |
|----------|------|------------------------|
| 手动调用 | 输入 `/skill-name` | ✅ 控制 |
| 程序调用 | Claude 用 Skill 工具调用 | ❌ 不控制 |
| 自动发现 | Claude 根据描述自动调用 | ❌ 不控制 |

![Skill 调用方式](images/skill-invocation.jpg)

### 控制斜杠菜单显示

```yaml
---
name: 内部审查标准
description: 审查 PR 时应用内部代码审查标准
user-invocable: false    # 从斜杠菜单隐藏
---
```

用户看不到这个 Skill，但 Claude 仍然可以自动使用它。

---

## 8. Skills 和子代理的区别

很多新手会混淆这两个概念：

| 特性 | Skills | 子代理 |
|------|--------|--------|
| 上下文 | 和当前对话共享 | 有独立上下文 |
| 工具 | 用当前的工具 | 可以有自己的一套 |
| 用途 | 指导怎么做 | 委托独立任务 |

**简单记**：让 Claude 学新东西用 Skill，搬新家找新帮手用子代理。

### 子代理如何使用 Skills

子代理不会自动继承 Skills，需要在定义时指定：

```yaml
# .claude/agents/code-reviewer.md
---
name: code-reviewer
description: 审查代码质量和最佳实践
skills: pr-review, security-check   # 明确列出要用的 Skills
---
```

---

## 9. 常见示例

### 示例 1：最简单的单文件 Skill

```
commit-helper/
└── SKILL.md
```

```yaml
---
name: 生成提交信息
description: 从 git diff 生成清晰的提交信息。写提交信息或查看暂存更改时使用。
---

# 生成提交信息

## 使用步骤

1. 运行 `git diff --staged` 查看更改
2. 我会建议一个提交信息，包括：
   - 50 字符内的摘要
   - 详细描述
   - 受影响的组件

## 最佳实践

- 使用现在时
- 解释做了什么、为什么做，而不是怎么做
```

### 示例 2：多文件复杂 Skill

```
pdf-processing/
├── SKILL.md              # 概览和快速开始
├── FORMS.md              # 表单字段映射和填充说明
├── REFERENCE.md          # pypdf 和 pdfplumber 的 API 详情
└── scripts/
    ├── fill_form.py      # 填充表单字段的工具
    └── validate.py       # 检查 PDF 必需字段
```

**SKILL.md**：

```yaml
---
name: PDF 处理
description: 提取文本、填充表单、合并 PDF。处理 PDF 文件、表单或文档提取时使用。需要 pypdf 和 pdfplumber 包。
allowed-tools: Read, Bash(python:*)
---

# PDF 处理

## 快速开始

提取文本：
```python
import pdfplumber
with pdfplumber.open("doc.pdf") as pdf:
    text = pdf.pages[0].extract_text()
```

表单填充看 [FORMS.md](FORMS.md)
详细 API 参考看 [REFERENCE.md](REFERENCE.md)

## 环境要求

必须先安装依赖包：
```bash
pip install pypdf pdfplumber
```
```

---

## 10. 常见问题排查

### Skill 不触发？

**问题**：描述太模糊，Claude 不知道什么时候用它。

**解决**：好的描述要回答两个问题：
1. 这个 Skill 做什么？（具体功能）
2. 什么时候用？（用户会提到的关键词）

❌ 模糊描述：
```yaml
description: 帮助处理文档
```

✅ 清晰描述：
```yaml
description: 从 PDF 文件提取文本和表格、填充表单、合并文档。处理 PDF 文件、表单或文档提取时使用。
```

### Skill 不加载？

检查清单：
- ✅ 文件路径正确
- ✅ 文件名完全是 `SKILL.md`（区分大小写）
- ✅ YAML 前置部分格式正确（以 `---` 开头和结尾，用空格缩进）
- ✅ 用 `claude --debug` 查看详细错误

### 多个 Skills 冲突？

如果 Claude 用错了 Skill，说明描述太像了。

用具体的触发词区分：
- ❌ 两个都有「数据分析」
- ✅ 一个是「销售数据和 CRM 导出」
- ✅ 另一个是「日志文件和系统指标」

越具体，Claude 越不容易搞混。

---

## 11. 什么时候该用 Skill？

| 场景 | 用什么 |
|------|--------|
| 给 Claude 专业知识 | **Skills** ✅ |
| 创建可重用命令 | 斜杠命令 |
| 项目范围说明 | CLAUDE.md |
| 委托独立任务 | 子代理 |
| 事件触发脚本 | Hooks |
| 连接外部工具 | MCP 服务器 |

---

## 12. 分发 Skills

### 项目级共享

把 `.claude/skills/` 提交到代码库，克隆的人都能用。

### 多项目共享

做成插件，在插件里建 `skills/` 目录，通过插件市场分发。

### 组织级共享

管理员通过托管设置部署，参考[托管设置文档](https://code.claude.com/docs/zh-CN/iam#managed-settings)。

---

## 13. 下一站

现在你已经掌握了 Skills 的基础，可以继续深入：

- 📖 [编写最佳实践](https://docs.claude.com/zh-CN/docs/agents-and-tools/agent-skills/best-practices)
- 📖 [Agent Skills 概述](https://docs.claude.com/zh-CN/docs/agents-and-tools/agent-skills/overview)
- 📖 [Agent SDK 中使用 Skills](https://docs.claude.com/zh-CN/docs/agent-sdk/skills)

快去创建你的第一个 Skill 吧！
