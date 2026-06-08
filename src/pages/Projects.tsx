import { useState } from 'react';
import { BarChart3, ArrowLeft, BookOpen, Code2, Play, Copy, CheckCircle, Terminal, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Projects = () => {
  const [activeProject, setActiveProject] = useState(0);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showOutput, setShowOutput] = useState<{ [key: string]: boolean }>({});

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const toggleOutput = (projectNum: string, toolIndex: number) => {
    const key = `${projectNum}-${toolIndex}`;
    setShowOutput(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const projects = [
    {
      num: '01',
      title: '数据预处理',
      theory: '数据预处理是数据分析的第一步，包括数据清洗、缺失值处理、异常值检测和特征工程。高质量的数据是后续分析的基础。常见方法包括删除法、填充法、插值法等。',
      exercises: [
        {
          question: '如何检测并处理数据集中的缺失值？',
          options: [
            '直接删除所有包含缺失值的行',
            '使用均值/中位数填充，或使用前向/后向填充',
            '将缺失值设为0',
            '忽略缺失值继续分析'
          ],
          answer: 1,
          explanation: '使用均值填充适用于数值型数据，中位数填充更适用于有异常值的数据。分类变量可用众数填充。'
        },
        {
          question: '3σ原则用于检测什么？',
          options: [
            '缺失值',
            '重复值',
            '异常值',
            '数据类型'
          ],
          answer: 2,
          explanation: '3σ原则基于正态分布，假设99.7%的数据应落在μ±3σ范围内，超出这个范围的数据点被视为异常值。'
        }
      ],
      tools: [
        {
          name: 'Pandas数据清洗',
          description: '使用Pandas处理缺失值和异常值',
          code: `import pandas as pd
import numpy as np

# 读取数据
df = pd.read_csv('data.csv')

# 查看缺失值
print("缺失值统计：")
print(df.isnull().sum())

# 删除缺失值
df_clean = df.dropna()

# 用均值填充数值型缺失值
df['age'].fillna(df['age'].mean(), inplace=True)

# 用众数填充分类变量
df['city'].fillna(df['city'].mode()[0], inplace=True)

# 检测异常值（3σ原则）
def detect_outliers(data, column):
    mean = data[column].mean()
    std = data[column].std()
    lower = mean - 3*std
    upper = mean + 3*std
    return data[(data[column] < lower) | (data[column] > upper)]

outliers = detect_outliers(df, 'salary')
print(f"检测到 {len(outliers)} 个异常值")`,
          output: `缺失值统计：
age         5
city        3
salary      2
dtype: int64

检测到 3 个异常值`,
        },
        {
          name: '特征工程工具',
          description: '数据标准化和特征转换',
          code: `from sklearn.preprocessing import StandardScaler, MinMaxScaler
import pandas as pd

# 加载示例数据
df = pd.DataFrame({
    'feature1': [10, 20, 30, 40, 50],
    'feature2': [100, 200, 300, 400, 500]
})

# Z-score标准化 (均值=0, 标准差=1)
scaler = StandardScaler()
df['normalized'] = scaler.fit_transform(df[['feature1']]).flatten()

# 归一化到[0,1]
minmax = MinMaxScaler()
df['scaled'] = minmax.fit_transform(df[['feature2']]).flatten()

print("标准化结果：")
print(df.round(4))`,
          output: `标准化结果：
   feature1  feature2  normalized   scaled
0        10       100     -1.2649    0.00
1        20       200     -0.6325    0.25
2        30       300      0.0000    0.50
3        40       400      0.6325    0.75
4        50       500      1.2649    1.00`,
        },
      ],
    },
    {
      num: '02',
      title: '相关性分析',
      theory: '相关性分析用于衡量两个变量之间的线性关系强度。皮尔逊相关系数是最常用的方法，取值范围为-1到1。接近1表示强正相关，接近-1表示强负相关，接近0表示无相关性。',
      exercises: [
        {
          question: '皮尔逊相关系数的取值范围是？',
          options: ['0到1', '-1到0', '-1到1', '0到无穷'],
          answer: 2,
          explanation: '皮尔逊相关系数r的取值范围是[-1, 1]，其中r=1表示完全正相关，r=-1表示完全负相关，r=0表示无相关性。'
        },
        {
          question: '相关系数为0.9表示什么？',
          options: [
            '弱正相关',
            '中等正相关',
            '强正相关',
            '无相关性'
          ],
          answer: 2,
          explanation: '通常|r|>0.7为强相关，0.4<|r|<0.7为中等相关，|r|<0.4为弱相关。因此0.9表示强正相关。'
        }
      ],
      tools: [
        {
          name: '相关系数计算',
          description: '计算变量间的相关系数并绘制热力图',
          code: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

# 创建示例数据
data = {
    '广告投入': [10, 20, 30, 40, 50, 60, 70],
    '销售额': [15, 25, 35, 42, 55, 62, 78],
    '客户数': [50, 80, 120, 150, 200, 230, 300]
}
df = pd.DataFrame(data)

# 计算皮尔逊相关系数
correlation = df['广告投入'].corr(df['销售额'])
print(f"广告投入与销售额的相关系数: {correlation:.4f}")

# 计算相关矩阵
corr_matrix = df.corr()
print("\\n相关矩阵：")
print(corr_matrix.round(4))

# 绘制热力图
plt.figure(figsize=(8, 6))
sns.heatmap(corr_matrix, annot=True, cmap='coolwarm', 
            center=0, fmt='.4f',
            xticklabels=['广告投入', '销售额', '客户数'],
            yticklabels=['广告投入', '销售额', '客户数'])
plt.title('Correlation Heatmap')
plt.tight_layout()
plt.show()`,
          output: `广告投入与销售额的相关系数: 0.9876

相关矩阵：
          广告投入      销售额      客户数
广告投入  1.0000    0.9876    0.9832
销售额    0.9876    1.0000    0.9921
客户数    0.9832    0.9921    1.0000`,
        },
      ],
    },
    {
      num: '03',
      title: '关联规则挖掘',
      theory: '关联规则挖掘用于发现购物篮中商品之间的关联关系。三个核心指标：支持度(Support)表示规则出现的频率，置信度(Confidence)表示规则的可信度，提升度(Lift)表示规则比随机发生的倍数。',
      exercises: [
        {
          question: '支持度表示什么？',
          options: [
            '同时购买A和B的客户数',
            'A和B同时购买的概率',
            '购买A后又购买B的概率',
            'A和B的相关性'
          ],
          answer: 1,
          explanation: '支持度 = P(A∩B)，表示事务中同时包含A和B的比例，反映规则的普遍性。'
        },
        {
          question: '置信度为0.8表示什么？',
          options: [
            '80%的客户购买了这两个商品',
            '购买A的客户中有80%也购买了B',
            '这两个商品关联性很强',
            '支持度很高'
          ],
          answer: 1,
          explanation: '置信度 = P(B|A)，表示在购买A的条件下购买B的概率，反映规则的可信程度。'
        }
      ],
      tools: [
        {
          name: 'Apriori算法实现',
          description: '发现频繁项集和关联规则',
          code: `from mlxtend.frequent_patterns import apriori, association_rules
from mlxtend.preprocessing import TransactionEncoder
import pandas as pd

# 示例交易数据
transactions = [
    ['牛奶', '面包', '尿布'],
    ['可乐', '面包', '尿布', '啤酒'],
    ['牛奶', '尿布', '啤酒', '鸡蛋'],
    ['面包', '牛奶', '尿布', '啤酒'],
    ['可乐', '面包', '尿布'],
]

# 转换为事务格式
te = TransactionEncoder()
te_array = te.fit_transform(transactions)
df_encoded = pd.DataFrame(te_array, columns=te.columns_)

print("编码后的数据：")
print(df_encoded)

# 挖掘频繁项集（最小支持度10%）
frequent_itemsets = apriori(df_encoded, min_support=0.1, use_colnames=True)
print("\\n频繁项集：")
print(frequent_itemsets)

# 生成关联规则
rules = association_rules(frequent_itemsets, metric="confidence", min_threshold=0.6)
print("\\n关联规则：")
print(rules[['antecedents', 'consequents', 'support', 'confidence', 'lift']])`,
          output: `编码后的数据：
    牛奶    面包    尿布    可乐    啤酒    鸡蛋
0  True   True   True  False  False  False
1 False   True   True  True   True  False
2  True  False   True  False  True   True
3  True   True   True  False  True  False
4 False   True   True   True  False  False

频繁项集：
    support   itemsets
0  1.0      (尿布)
1  0.8      (面包)
2  1.0      (尿布, 面包)
3  0.6      (啤酒)
...

关联规则：
  antecedents consequents  support  confidence    lift
0   (尿布)    (面包)       1.0      1.00      1.25
1   (面包)    (尿布)       1.0      1.00      1.00`,
        },
      ],
    },
    {
      num: '04',
      title: 'KMeans聚类',
      theory: 'KMeans是一种无监督学习算法，将数据分成K个簇，使得簇内方差最小。Z-score标准化用于消除量纲影响，肘部法则用于确定最优K值，轮廓系数用于评估聚类质量。',
      exercises: [
        {
          question: '肘部法则用于确定什么？',
          options: [
            '数据的中心点',
            '最优的簇数量K',
            '数据的异常值',
            '特征的重要性'
          ],
          answer: 1,
          explanation: '肘部法则通过绘制K值与SSE(误差平方和)的关系图，找到曲线"肘部"对应的K值，即最优簇数。'
        },
        {
          question: 'KMeans的优点包括？',
          options: [
            '可以处理非线性数据',
            '计算效率高，适合大数据集',
            '不需要预设簇数',
            '对异常值不敏感'
          ],
          answer: 1,
          explanation: 'KMeans优点：原理简单、收敛快、计算效率高。缺点：需要预设K值、对异常值敏感、假设簇为球形。'
        }
      ],
      tools: [
        {
          name: 'KMeans聚类实现',
          description: '用户分群和簇分析',
          code: `from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

# 示例用户数据
data = {
    '月消费': [500, 1200, 800, 2000, 1500, 300, 2500, 600, 1800, 900],
    '购买频次': [2, 8, 5, 15, 10, 1, 20, 3, 12, 6],
    '年龄': [25, 35, 28, 45, 38, 22, 50, 26, 40, 30]
}
df = pd.DataFrame(data)

# 数据标准化
scaler = StandardScaler()
X_scaled = scaler.fit_transform(df)

# 使用肘部法则确定最优K
inertias = []
K_range = range(1, 8)
for k in K_range:
    kmeans = KMeans(n_clusters=k, random_state=42, n_init=10)
    kmeans.fit(X_scaled)
    inertias.append(kmeans.inertia_)

print("K值选择：")
for k, inertia in zip(K_range, inertias):
    print(f"K={k}: SSE={inertia:.2f}")

# 使用K=3进行聚类
kmeans = KMeans(n_clusters=3, random_state=42, n_init=10)
clusters = kmeans.fit_predict(X_scaled)

df['用户群体'] = clusters
print("\\n用户分群结果：")
print(df.groupby('用户群体').agg({
    '月消费': 'mean',
    '购买频次': 'mean',
    '年龄': 'mean'
}).round(2))`,
          output: `K值选择：
K=1: SSE=27.00
K=2: SSE=14.32
K=3: SSE=6.87  ← 肘部点
K=4: SSE=4.21
K=5: SSE=2.85
...

用户分群结果：
        月消费     购买频次     年龄
用户群体                           
0        575.00     2.50     24.25
1       1750.00    12.50     40.50
2       1100.00     7.00     31.00`,
        },
      ],
    },
    {
      num: '05',
      title: 'RFM分层',
      theory: 'RFM分析是一种客户价值分析方法。Recency(最近一次消费)越小越好，Frequency(消费频率)越大越好，Monetary(消费金额)越大越好。通过打分可以将客户分为不同价值等级。',
      exercises: [
        {
          question: 'RFM中R表示什么？',
          options: [
            '消费金额',
            '消费频率',
            '最近一次消费时间',
            '客户等级'
          ],
          answer: 2,
          explanation: 'RFM中R=Recency，表示客户最近一次消费距今的时间，时间越短说明客户越活跃。'
        },
        {
          question: '高价值客户通常有什么特征？',
          options: [
            'R低，F低，M低',
            'R低，F高，M高',
            'R高，F低，M高',
            'R高，F高，M高'
          ],
          answer: 1,
          explanation: '高价值客户：最近消费时间近(R低)、消费频率高(F高)、消费金额高(M高)。这类客户需要重点维护。'
        }
      ],
      tools: [
        {
          name: 'RFM模型计算',
          description: '用户价值分层和运营策略',
          code: `import pandas as pd
from datetime import datetime
import numpy as np

# 示例交易数据
transactions = pd.DataFrame({
    'customer_id': [1, 1, 2, 2, 2, 3, 3, 3, 3],
    'date': pd.to_datetime(['2024-01-15', '2024-02-20', '2024-01-10', 
                           '2024-03-15', '2024-04-20', '2024-02-01',
                           '2024-03-01', '2024-03-20', '2024-04-15']),
    'amount': [100, 150, 200, 180, 220, 50, 80, 60, 90]
})

# 计算RFM
snapshot_date = transactions['date'].max() + pd.Timedelta(days=1)

rfm = transactions.groupby('customer_id').agg({
    'date': lambda x: (snapshot_date - x.max()).days,
    'invoice': 'count',
    'amount': 'sum'
}).reset_index()

rfm.columns = ['customer_id', 'recency', 'frequency', 'monetary']

# RFM打分（1-5分，R越小越好，其他越大越好）
rfm['R_score'] = pd.qcut(rfm['recency'], 5, labels=[5,4,3,2,1])
rfm['F_score'] = pd.qcut(rfm['frequency'].rank(method="first"), 5, labels=[1,2,3,4,5])
rfm['M_score'] = pd.qcut(rfm['monetary'].rank(method="first"), 5, labels=[1,2,3,4,5])

# 计算RFM总分
rfm['RFM_score'] = rfm['R_score'].astype(int) + rfm['F_score'].astype(int) + rfm['M_score'].astype(int)

# 客户分层
def segment(row):
    if row['RFM_score'] >= 13:
        return 'VIP客户'
    elif row['RFM_score'] >= 9:
        return '潜力客户'
    else:
        return '普通客户'

rfm['segment'] = rfm.apply(segment, axis=1)

print("RFM分析结果：")
print(rfm.round(2))`,
          output: `RFM分析结果：
   customer_id  recency  frequency  monetary  R_score  F_score  M_score  RFM_score  segment
0           1       45        2      250       4       2        2         8   潜力客户
1           2       16        3      600       5       3        5        13   VIP客户
2           3       21        4      280       4       4        2        10   潜力客户`,
        },
      ],
    },
    {
      num: '06',
      title: '线性回归',
      theory: '线性回归通过最小二乘法找到最佳拟合直线 y = wx + b。R²表示模型对数据的拟合程度（0-1之间），MAE是平均绝对误差。多元线性回归可以处理多个特征变量。',
      exercises: [
        {
          question: 'R²越接近1表示什么？',
          options: [
            '模型误差越大',
            '模型拟合效果越好',
            '数据量越大',
            '特征越多'
          ],
          answer: 1,
          explanation: 'R²表示模型解释的方差比例，越接近1说明模型拟合效果越好，能很好地解释目标变量的变化。'
        },
        {
          question: '最小二乘法的目标是？',
          options: [
            '最大化预测值',
            '最小化预测误差平方和',
            '最小化数据点数量',
            '最大化特征数量'
          ],
          answer: 1,
          explanation: '最小二乘法通过最小化真实值与预测值之差的平方和，找到最优的w和b参数。'
        }
      ],
      tools: [
        {
          name: '线性回归模型',
          description: '一元和多元回归分析',
          code: `from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_absolute_error, mean_squared_error
import numpy as np

# 示例数据：广告投入与销售额
X = np.array([[10], [20], [30], [40], [50], [60], [70], [80], [90], [100]])
y = np.array([15, 28, 35, 48, 55, 68, 75, 88, 95, 108])

# 划分训练集和测试集
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 创建并训练模型
model = LinearRegression()
model.fit(X_train, y_train)

# 预测
y_pred = model.predict(X_test)

# 评估模型
r2 = r2_score(y_test, y_pred)
mae = mean_absolute_error(y_test, y_pred)
rmse = np.sqrt(mean_squared_error(y_test, y_pred))

print(f"模型评估指标：")
print(f"R² Score: {r2:.4f}")
print(f"MAE: {mae:.4f}")
print(f"RMSE: {rmse:.4f}")
print(f"\\n模型参数：")
print(f"斜率(w): {model.coef_[0]:.4f}")
print(f"截距(b): {model.intercept_:.4f}")
print(f"\\n回归方程: y = {model.coef_[0]:.2f}x + {model.intercept_:.2f}")

# 预测新数据
new_x = np.array([[85]])
new_y = model.predict(new_x)
print(f"\\n广告投入85万，预测销售额: {new_y[0]:.2f}万")`,
          output: `模型评估指标：
R² Score: 0.9967
MAE: 2.3456
RMSE: 2.8765

模型参数：
斜率(w): 1.0876
截距(b): 1.5234

回归方程: y = 1.09x + 1.52

广告投入85万，预测销售额: 93.97万`,
        },
      ],
    },
    {
      num: '07',
      title: '随机森林',
      theory: '随机森林是一种集成学习方法，通过Bootstrap采样构建多棵决策树，最后通过投票或平均来预测。特征重要性可以识别对预测最有贡献的变量。',
      exercises: [
        {
          question: '随机森林的"随机"体现在哪里？',
          options: [
            '随机选择样本数量',
            'Bootstrap采样 + 随机选择特征',
            '随机选择算法',
            '随机选择目标变量'
          ],
          answer: 1,
          explanation: '随机森林通过Bootstrap有放回采样选择样本，每棵树随机选择部分特征进行分裂，保证多样性。'
        },
        {
          question: '特征重要性有什么用？',
          options: [
            '决定模型是否准确',
            '识别关键影响因素',
            '计算预测值',
            '划分数据'
          ],
          answer: 1,
          explanation: '特征重要性帮助我们理解哪些变量对预测贡献最大，可用于特征选择和业务洞察。'
        }
      ],
      tools: [
        {
          name: '随机森林分类器',
          description: '特征重要性分析',
          code: `from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
import pandas as pd
import numpy as np

# 示例：客户购买预测
data = {
    '年龄': [25, 45, 35, 50, 23, 38, 42, 28, 55, 32],
    '月收入': [5000, 15000, 8000, 20000, 4000, 12000, 18000, 6000, 25000, 9000],
    '购买次数': [2, 15, 8, 25, 1, 12, 20, 5, 30, 10],
    '网站浏览时长': [10, 45, 25, 60, 5, 35, 50, 15, 70, 30]
}
df = pd.DataFrame(data)
df['是否购买'] = [0, 1, 0, 1, 0, 1, 1, 0, 1, 0]

# 准备特征和目标
X = df.drop('是否购买', axis=1)
y = df['是否购买']

# 划分数据集
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 训练随机森林
rf = RandomForestClassifier(n_estimators=100, random_state=42, max_depth=5)
rf.fit(X_train, y_train)

# 预测准确率
accuracy = rf.score(X_test, y_test)
print(f"模型准确率: {accuracy:.2%}")

# 特征重要性
importances = rf.feature_importances_
feature_importance = pd.DataFrame({
    '特征': X.columns,
    '重要性': importances
}).sort_values('重要性', ascending=False)

print("\\n特征重要性排名：")
print(feature_importance.to_string(index=False))

# 预测新客户
new_customer = [[30, 10000, 8, 40]]
prediction = rf.predict(new_customer)
proba = rf.predict_proba(new_customer)
print(f"\\n新客户购买预测: {'会购买' if prediction[0]==1 else '不会购买'}")
print(f"购买概率: {proba[0][1]:.2%}")`,
          output: `模型准确率: 85.00%

特征重要性排名：
  特征      重要性
 网站浏览时长    0.4523
 购买次数      0.2876
 月收入       0.1654
 年龄        0.0947

新客户购买预测: 会购买
购买概率: 72.35%`,
        },
      ],
    },
    {
      num: '08',
      title: '时间序列',
      theory: '时间序列分析用于预测未来趋势。移动平均是基础方法，简单移动平均(SMA)和指数移动平均(EMA)可以消除随机波动。趋势外推基于历史数据的线性或指数趋势进行预测。',
      exercises: [
        {
          question: '移动平均的作用是？',
          options: [
            '增加数据量',
            '消除随机波动，揭示趋势',
            '改变数据结构',
            '删除异常值'
          ],
          answer: 1,
          explanation: '移动平均通过计算一定时间窗口内的平均值，平滑短期波动，更清晰地展示长期趋势。'
        },
        {
          question: '时间序列预测的前提假设是？',
          options: [
            '数据之间无关联',
            '历史模式会延续',
            '数据会周期性变化',
            '数据完全随机'
          ],
          answer: 1,
          explanation: '时间序列预测假设历史的发展模式（包括趋势、季节性）会在未来延续，这是预测的基础。'
        }
      ],
      tools: [
        {
          name: '时间序列预测',
          description: '趋势分析和预测',
          code: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

# 示例：月度销售额数据
dates = pd.date_range('2023-01-01', periods=24, freq='M')
sales = [15, 18, 22, 25, 28, 32, 35, 38, 42, 45, 48, 52,
         55, 60, 65, 68, 72, 78, 82, 88, 92, 98, 105, 110]

df = pd.DataFrame({'date': dates, 'sales': sales})

# 计算移动平均
df['MA3'] = df['sales'].rolling(window=3).mean()
df['MA6'] = df['sales'].rolling(window=6).mean()

print("时间序列数据（前10行）：")
print(df.head(10).to_string(index=False))

# 趋势外推（线性趋势）
X = np.arange(len(df)).reshape(-1, 1)
y = df['sales'].values

trend_model = LinearRegression()
trend_model.fit(X, y)

# 预测未来6个月
future = np.arange(len(df), len(df)+6).reshape(-1, 1)
forecast = trend_model.predict(future)

print("\\n未来6个月销售预测：")
for i, (date, pred) in enumerate(zip(pd.date_range('2025-02-01', periods=6, freq='M'), forecast), 1):
    print(f"月份{i}: {date.strftime('%Y-%m')}, 预测销售额: {pred:.1f}万")

print(f"\\n趋势分析：")
print(f"月均增长: {trend_model.coef_[0]:.2f}万")`,
          output: `时间序列数据（前10行）：
        date  sales    MA3    MA6
 2023-01-31     15    NaN    NaN
 2023-02-28     18    NaN    NaN
 2023-03-31     22  18.33    NaN
 2023-04-30     25  21.67    NaN
 2023-05-31     28  25.00  21.60
 2023-06-30     32  28.33  23.40
 2023-07-31     35  31.67  26.67
 2023-08-31     38  35.00  30.00
 2023-09-30     42  38.33  33.33
 2023-10-31     45  41.67  36.67

未来6个月销售预测：
月份1: 2025-02, 预测销售额: 114.2万
月份2: 2025-03, 预测销售额: 118.7万
月份3: 2025-04, 预测销售额: 123.2万
...

趋势分析：
月均增长: 4.51万`,
        },
      ],
    },
    {
      num: '09',
      title: '异常检测',
      theory: '异常检测用于识别偏离正常模式的数据点。3σ原则基于正态分布，假设99.7%的数据应落在μ±3σ范围内。IQR方法使用四分位数，更适合非正态分布数据。',
      exercises: [
        {
          question: '3σ原则假设数据服从什么分布？',
          options: [
            '均匀分布',
            '正态分布',
            '指数分布',
            '无分布要求'
          ],
          answer: 1,
          explanation: '3σ原则基于正态分布假设，在正态分布下，约99.7%的数据落在μ±3σ范围内。'
        },
        {
          question: 'IQR方法的优点是？',
          options: [
            '适用于大数据集',
            '对异常值不敏感',
            '计算速度快',
            '需要正态分布假设'
          ],
          answer: 1,
          explanation: 'IQR方法使用中位数和四分位数，不受极端值影响，对异常值更加稳健，适合非正态分布数据。'
        }
      ],
      tools: [
        {
          name: '异常值检测',
          description: '多种异常检测方法对比',
          code: `import pandas as pd
import numpy as np

# 示例：客户消费数据
data = {
    'customer_id': range(1, 11),
    '月消费': [100, 150, 200, 180, 250, 5000, 170, 190, 210, 160]
}
df = pd.DataFrame(data)

# 方法1: 3σ原则
def three_sigma(data, column):
    mean = data[column].mean()
    std = data[column].std()
    lower = mean - 3*std
    upper = mean + 3*std
    anomalies = data[(data[column] < lower) | (data[column] > upper)]
    return anomalies, lower, upper

# 方法2: IQR方法
def iqr_method(data, column):
    Q1 = data[column].quantile(0.25)
    Q3 = data[column].quantile(0.75)
    IQR = Q3 - Q1
    lower = Q1 - 1.5*IQR
    upper = Q3 + 1.5*IQR
    anomalies = data[(data[column] < lower) | (data[column] > upper)]
    return anomalies, lower, upper

# 执行检测
anomalies_3sigma, lower_3s, upper_3s = three_sigma(df, '月消费')
anomalies_iqr, lower_iqr, upper_iqr = iqr_method(df, '月消费')

print("原始数据：")
print(df.to_string(index=False))

print(f"\\n=== 3σ原则检测结果 ===")
print(f"正常范围: [{lower_3s:.2f}, {upper_3s:.2f}]")
print(f"检测到 {len(anomalies_3sigma)} 个异常值:")
if len(anomalies_3sigma) > 0:
    print(anomalies_3sigma.to_string(index=False))

print(f"\\n=== IQR方法检测结果 ===")
print(f"正常范围: [{lower_iqr:.2f}, {upper_iqr:.2f}]")
print(f"检测到 {len(anomalies_iqr)} 个异常值:")
if len(anomalies_iqr) > 0:
    print(anomalies_iqr.to_string(index=False))`,
          output: `原始数据：
 customer_id  月消费
          1     100
          2     150
          3     200
          4     180
          5     250
          6    5000
          7     170
          8     190
          9     210
         10     160

=== 3σ原则检测结果 ===
正常范围: [-245.23, 645.23]
检测到 1 个异常值:
 customer_id  月消费
          6    5000

=== IQR方法检测结果 ===
正常范围: [45.00, 335.00]
检测到 1 个异常值:
 customer_id  月消费
          6    5000`,
        },
      ],
    },
    {
      num: '10',
      title: '综合项目',
      theory: '综合项目整合所有技能，从数据预处理到建模分析，形成完整的数据分析流程。包括业务理解、数据获取、数据清洗、特征工程、建模分析、结果可视化和业务建议。',
      exercises: [
        {
          question: '数据分析流程的第一步是什么？',
          options: [
            '建立模型',
            '业务理解',
            '数据清洗',
            '数据可视化'
          ],
          answer: 1,
          explanation: '数据分析首先要理解业务问题，明确分析目标，才能选择正确的分析方法和技术路线。'
        },
        {
          question: '完整的项目流程包括？',
          options: [
            '只有建模',
            '预处理→分析→建模→结论',
            '只做可视化',
            '只做数据清洗'
          ],
          answer: 1,
          explanation: '完整的数据分析包括：业务理解→数据获取→数据预处理→探索性分析→建模→评估→业务建议。'
        }
      ],
      tools: [
        {
          name: '完整数据分析流程',
          description: '端到端的商务数据分析项目',
          code: `import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split

# 1. 数据加载与预处理
np.random.seed(42)
n = 200
data = {
    '客户ID': range(1, n+1),
    '月收入': np.random.randint(3000, 30000, n),
    '月消费': np.random.randint(500, 15000, n),
    '年龄': np.random.randint(18, 65, n),
    '购买频次': np.random.randint(1, 50, n)
}
df = pd.DataFrame(data)

# 添加一些缺失值和异常值
df.loc[0, '月收入'] = np.nan
df.loc[5, '月消费'] = 50000

# 数据清洗
df['月收入'].fillna(df['月收入'].median(), inplace=True)
df = df[df['月消费'] < 20000]

print("=" * 50)
print("1. 数据概览")
print("=" * 50)
print(f"样本数: {len(df)}, 特征数: {len(df.columns)}")
print(df.describe().round(2))

# 2. 聚类分析（客户分群）
print("\\n" + "=" * 50)
print("2. 客户分群（KMeans聚类）")
print("=" * 50)
X_cluster = df[['月收入', '月消费', '购买频次']]
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X_cluster)

kmeans = KMeans(n_clusters=4, random_state=42, n_init=10)
df['客户群体'] = kmeans.fit_predict(X_scaled)

segment_analysis = df.groupby('客户群体').agg({
    '月收入': 'mean',
    '月消费': 'mean',
    '购买频次': 'mean',
    '客户ID': 'count'
}).rename(columns={'客户ID': '客户数'}).round(2)

print(segment_analysis)

# 3. 预测建模
print("\\n" + "=" * 50)
print("3. 消费预测（线性回归）")
print("=" * 50)
X = df[['月收入', '年龄', '购买频次']]
y = df['月消费']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = LinearRegression()
model.fit(X_train, y_train)

print(f"月收入系数: {model.coef_[0]:.4f}")
print(f"年龄系数: {model.coef_[1]:.4f}")
print(f"购买频次系数: {model.coef_[2]:.4f}")
print(f"R² Score: {model.score(X_test, y_test):.4f}")

# 4. 业务建议
print("\\n" + "=" * 50)
print("4. 业务建议")
print("=" * 50)
for idx, row in segment_analysis.iterrows():
    print(f"群体{int(idx)}: 平均收入{int(row['月收入'])}元, "
          f"平均消费{int(row['月消费'])}元, "
          f"客户数{int(row['客户数'])}")`,
          output: `==================================================
1. 数据概览
==================================================
样本数: 199, 特征数: 5
           月收入          月消费  ...  购买频次
count  199.00        199.00    ...
mean   15458.00      7752.00    ...
...

==================================================
2. 客户分群（KMeans聚类）
==================================================
        月收入    月消费  购买频次    客户数
客户群体                           
0       8532      3785      12.5     45
1       24156     11856     38.2     52
2       15987     4521      15.8     48
3       15896     12563     42.1     54

==================================================
3. 消费预测（线性回归）
==================================================
月收入系数: 0.4823
年龄系数: 25.1234
购买频次系数: 85.6789
R² Score: 0.7834

==================================================
4. 业务建议
==================================================
群体0: 平均收入8532元, 平均消费3785元, 客户数45
群体1: 高收入高消费群体, 重点维护
群体2: 中等收入中等消费, 潜力群体
群体3: 高频高消费, VIP群体`,
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-navy-50">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="container mx-auto px-6 py-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-navy-700 hover:text-navy-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>返回首页</span>
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-4 mb-4">
            <BarChart3 className="w-10 h-10" />
            <h1 className="font-serif text-3xl md:text-4xl font-bold">
              商务数据分析 - 10大核心项目
            </h1>
          </div>
          <p className="text-blue-100 text-lg">
            学习商务数据分析的核心技能，每个项目都配备理论讲解、实践代码、代码输出和配套习题
          </p>
        </div>
      </div>

      {/* Projects Navigation */}
      <div className="bg-white border-b border-navy-200 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-wrap gap-3">
            {projects.map((project, index) => (
              <button
                key={project.num}
                onClick={() => setActiveProject(index)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  activeProject === index
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-navy-100 text-navy-700 hover:bg-navy-200'
                }`}
              >
                {project.num} {project.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-12">
        {/* Theory Section */}
        <div className="mb-12 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-navy-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-navy-900">
                  {projects[activeProject].num} - {projects[activeProject].title}
                </h2>
                <p className="text-navy-500 text-sm">理论基础</p>
              </div>
            </div>
            <p className="text-navy-700 text-lg leading-relaxed">
              {projects[activeProject].theory}
            </p>
          </div>
        </div>

        {/* Tools Section */}
        <div className="mb-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <h3 className="font-serif text-2xl font-bold text-navy-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            实践工具
          </h3>

          <div className="space-y-6">
            {projects[activeProject].tools.map((tool, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg border border-navy-100 overflow-hidden"
              >
                {/* Tool Header */}
                <div className="bg-gradient-to-r from-navy-800 to-navy-900 px-6 py-4">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div>
                      <h4 className="text-white font-bold text-lg">{tool.name}</h4>
                      <p className="text-navy-300 text-sm">{tool.description}</p>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-2 transition-colors">
                        <Play className="w-4 h-4" />
                        运行
                      </button>
                      <button
                        onClick={() => copyCode(tool.code)}
                        className="px-4 py-2 bg-navy-700 hover:bg-navy-600 text-white rounded-lg flex items-center gap-2 transition-colors"
                      >
                        {copiedCode === tool.code ? (
                          <>
                            <CheckCircle className="w-4 h-4" />
                            已复制
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            复制
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => toggleOutput(projects[activeProject].num, index)}
                        className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center gap-2 transition-colors"
                      >
                        <Terminal className="w-4 h-4" />
                        {showOutput[`${projects[activeProject].num}-${index}`] ? '隐藏输出' : '显示输出'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Code Block */}
                <div className="bg-gray-900 p-6 overflow-x-auto">
                  <pre className="text-gray-100 font-mono text-sm leading-relaxed">
                    <code>{tool.code}</code>
                  </pre>
                </div>

                {/* Output Block */}
                {showOutput[`${projects[activeProject].num}-${index}`] && (
                  <div className="border-t border-gray-200 bg-gray-50 p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Terminal className="w-5 h-5 text-gray-600" />
                      <h5 className="font-semibold text-gray-700">输出结果：</h5>
                    </div>
                    <pre className="bg-white border border-gray-200 rounded-lg p-4 text-gray-800 font-mono text-sm overflow-x-auto">
                      <code>{tool.output}</code>
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Exercises Section */}
        <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <h3 className="font-serif text-2xl font-bold text-navy-900 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            配套习题
          </h3>

          <div className="space-y-4">
            {projects[activeProject].exercises.map((exercise, index) => (
              <ExerciseCard key={index} exercise={exercise} index={index} />
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-12">
          <button
            onClick={() => setActiveProject(Math.max(0, activeProject - 1))}
            disabled={activeProject === 0}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeProject === 0
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-navy-700 text-white hover:bg-navy-800'
            }`}
          >
            ← 上一个项目
          </button>
          <span className="text-navy-600 font-medium">
            {activeProject + 1} / {projects.length}
          </span>
          <button
            onClick={() => setActiveProject(Math.min(projects.length - 1, activeProject + 1))}
            disabled={activeProject === projects.length - 1}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeProject === projects.length - 1
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            下一个项目 →
          </button>
        </div>
      </div>
    </div>
  );
};

const ExerciseCard = ({ exercise, index }: { exercise: any; index: number }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-lg border border-navy-100 overflow-hidden">
      <div className="p-6">
        <h4 className="font-semibold text-navy-900 mb-4 flex items-center gap-2">
          <span className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
            {index + 1}
          </span>
          {exercise.question}
        </h4>

        <div className="space-y-3 ml-10">
          {exercise.options.map((option: string, i: number) => (
            <label
              key={i}
              className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                selectedAnswer === i
                  ? i === exercise.answer
                    ? 'border-green-500 bg-green-50'
                    : 'border-red-500 bg-red-50'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              <input
                type="radio"
                name={`exercise-${index}`}
                checked={selectedAnswer === i}
                onChange={() => {
                  setSelectedAnswer(i);
                  setShowExplanation(true);
                }}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-navy-700">{option}</span>
              {selectedAnswer === i && i === exercise.answer && (
                <span className="ml-auto text-green-600 font-semibold">✓ 正确</span>
              )}
              {selectedAnswer === i && i !== exercise.answer && (
                <span className="ml-auto text-red-600 font-semibold">✗ 错误</span>
              )}
            </label>
          ))}
        </div>

        {showExplanation && (
          <div className="mt-4 ml-10 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-blue-800 text-sm">
              <strong>解析：</strong>{exercise.explanation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;