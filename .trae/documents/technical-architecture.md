# 技术架构文档

## 1. 架构设计

采用纯前端单页应用架构，无需后端服务，数据静态托管。

```mermaid
graph TB
    subgraph "前端层"
        A[React应用] --> B[组件库]
        A --> C[样式系统]
        A --> D[动画库]
    end

    subgraph "数据层"
        E[静态数据]
    end

    A --> E
```

## 2. 技术说明

- **前端框架**：React@18 + Vite
- **样式方案**：Tailwind CSS@3
- **初始化工具**：Vite
- **后端服务**：无（纯静态页面）
- **数据存储**：静态JSON数据

## 3. 路由定义

| 路由 | 用途 |
|-----|------|
| / | 首页（单页应用，所有内容在一个页面） |

## 4. 组件架构

```mermaid
graph TD
    App[App] --> Header[Header/导航栏]
    App --> Hero[Hero区域]
    App --> About[关于我]
    App --> Courses[课程学习]
    App --> Skills[技能展示]
    App --> Footer[页脚]

    Hero --> AnimatedBackground[动态背景]
    About --> ProfileCard[个人卡片]
    Courses --> CourseCard[课程卡片]
    Skills --> SkillBar[技能进度条]
```

## 5. 数据模型

### 5.1 个人信息数据结构

```typescript
interface PersonalInfo {
  name: string;
  title: string;
  school: string;
  college: string;
  major: string;
  description: string;
  email?: string;
  phone?: string;
}

interface Course {
  name: string;
  description: string;
  icon: string;
}

interface Skill {
  name: string;
  level: number;
  category: string;
}
```

### 5.2 静态数据示例

```json
{
  "personalInfo": {
    "name": "李卓婷",
    "title": "商务数据分析专业学生",
    "school": "广东科学技术职业学院",
    "college": "商学院",
    "major": "商务数据分析与应用",
    "description": "热爱数据分析，善于从数据中发现价值和规律"
  },
  "courses": [
    {
      "name": "商务数据分析",
      "description": "掌握商务数据收集、处理与分析方法",
      "icon": "chart"
    },
    {
      "name": "消费者行为分析",
      "description": "深入理解消费者决策过程与行为模式",
      "icon": "users"
    },
    {
      "name": "市场数据分析",
      "description": "市场调研与数据分析实践应用",
      "icon": "trending"
    }
  ]
}
```

## 6. 性能优化

- 使用Vite进行快速构建和热更新
- 图片懒加载
- 代码分割
- CSS动画使用transform和opacity优化性能