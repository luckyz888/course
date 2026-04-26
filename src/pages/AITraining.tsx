import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { runPythonCode } from '../utils/pyodide'
import { saveProjectProgress, getProjectProgress, saveChatHistory, getChatHistory } from '../utils/localStorage'

const AITraining = () => {
  const { user, logout } = useAuthStore()
  
  // 状态管理
  const [selectedTask, setSelectedTask] = useState('')
  const [code, setCode] = useState('')
  const [output, setOutput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [chatMessages, setChatMessages] = useState<any[]>([])
  const [aiInput, setAiInput] = useState('')
  const [isAiLoading, setIsAiLoading] = useState(false)

  // AI实训任务
  const trainingTasks = [
    {
      id: 'task-1',
      title: '销售数据分析',
      description: '使用AI辅助分析销售数据，识别销售趋势和异常',
      difficulty: '初级',
      estimatedTime: '30分钟',
      learningObjectives: ['掌握基本数据清洗和预处理技巧', '学习使用Pandas进行数据分析', '了解数据可视化基本方法'],
      implementationSteps: ['数据加载与预览', '数据清洗与预处理', '销售趋势分析', '地区销售对比', '结果可视化'],
      evaluationCriteria: ['代码正确性和完整性', '分析深度和广度', '可视化效果', '结论的合理性'],
      resources: ['Pandas官方文档', 'Matplotlib教程', '销售数据分析最佳实践'],
      defaultCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 生成模拟销售数据
data = {
    'date': pd.date_range('2024-01-01', periods=30),
    'sales': np.random.randint(1000, 5000, size=30),
    'region': np.random.choice(['North', 'South', 'East', 'West'], size=30)
}

df = pd.DataFrame(data)
print('销售数据预览:')
print(df.head())

# 分析销售趋势
print('\n销售趋势分析:')
print(f'平均销售额: {df["sales"].mean():.2f}')
print(f'最高销售额: {df["sales"].max():.2f}')
print(f'最低销售额: {df["sales"].min():.2f}')

# 按地区分析
print('\n地区销售分析:')
region_sales = df.groupby('region')['sales'].sum()
print(region_sales)

# 可视化销售趋势
print('\n生成销售趋势图...')
plt.figure(figsize=(10, 6))
plt.plot(df['date'], df['sales'])
plt.title('销售趋势')
plt.xlabel('日期')
plt.ylabel('销售额')
plt.grid(True)
plt.show()`
    },
    {
      id: 'task-2',
      title: '客户行为分析',
      description: '使用AI分析客户行为数据，构建客户画像',
      difficulty: '初级',
      estimatedTime: '45分钟',
      learningObjectives: ['学习客户数据特征提取', '掌握客户分群方法', '了解客户画像构建流程'],
      implementationSteps: ['客户数据加载', '基本统计分析', '客户分群分析', '客户画像构建', '结果展示'],
      evaluationCriteria: ['分群合理性', '画像准确性', '分析深度', '可视化效果'],
      resources: ['客户分析方法论', '聚类算法指南', '客户画像最佳实践'],
      defaultCode: `import pandas as pd
import numpy as np

# 生成模拟客户数据
data = {
    'customer_id': range(1, 101),
    'age': np.random.randint(18, 70, size=100),
    'gender': np.random.choice(['Male', 'Female'], size=100),
    'membership_level': np.random.choice(['Basic', 'Silver', 'Gold', 'Platinum'], size=100),
    'total_spent': np.random.randint(100, 10000, size=100),
    'purchase_frequency': np.random.randint(1, 50, size=100)
}

df = pd.DataFrame(data)
print('客户数据预览:')
print(df.head())

# 基本统计分析
print('\n客户数据分析:')
print(f'平均年龄: {df["age"].mean():.2f}')
print(f'平均消费: {df["total_spent"].mean():.2f}')
print(f'平均购买频率: {df["purchase_frequency"].mean():.2f}')

# 按会员等级分析
print('\n会员等级分析:')
membership_analysis = df.groupby('membership_level').agg({
    'total_spent': 'mean',
    'purchase_frequency': 'mean',
    'customer_id': 'count'
}).rename(columns={'customer_id': 'count'})
print(membership_analysis)

# 按性别分析
print('\n性别分析:')
gender_analysis = df.groupby('gender').agg({
    'total_spent': 'mean',
    'purchase_frequency': 'mean'
})
print(gender_analysis)`
    },
    {
      id: 'task-3',
      title: '预测分析',
      description: '使用AI进行销售预测，制定销售策略',
      difficulty: '中级',
      estimatedTime: '60分钟',
      learningObjectives: ['掌握线性回归模型原理', '学习特征工程基本方法', '了解时间序列预测基础'],
      implementationSteps: ['数据准备与特征工程', '模型训练与评估', '预测结果分析', '销售策略制定', '结果可视化'],
      evaluationCriteria: ['模型准确性', '特征工程质量', '预测结果合理性', '策略建议可行性'],
      resources: ['线性回归教程', '特征工程指南', '时间序列分析入门'],
      defaultCode: `import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split

# 生成模拟时间序列数据
dates = pd.date_range('2024-01-01', periods=60)
data = {
    'date': dates,
    'sales': 1000 + 50 * np.arange(60) + np.random.normal(0, 100, size=60),
    'promotion': np.random.choice([0, 1], size=60, p=[0.7, 0.3])
}

df = pd.DataFrame(data)
df['day'] = df['date'].dt.day

print('销售数据预览:')
print(df.head())

# 准备特征和目标变量
X = df[['day', 'promotion']]
y = df['sales']

# 划分训练集和测试集
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 训练模型
model = LinearRegression()
model.fit(X_train, y_train)

# 预测
predictions = model.predict(X_test)

print('\n预测结果:')
print(f'模型系数: {model.coef_}')
print(f'模型截距: {model.intercept_}')
print(f'R²评分: {model.score(X_test, y_test):.4f}')

# 预测未来7天的销售
future_days = pd.DataFrame({
    'day': range(61, 68),
    'promotion': [1, 0, 1, 1, 0, 1, 0]
})

future_predictions = model.predict(future_days)
print('\n未来7天销售预测:')
for i, pred in enumerate(future_predictions):
    print(f'Day {61 + i}: {pred:.2f}')`
    },
    {
      id: 'task-4',
      title: '文本情感分析',
      description: '使用AI分析用户评论情感，了解客户满意度',
      difficulty: '中级',
      estimatedTime: '75分钟',
      learningObjectives: ['掌握文本预处理技巧', '学习情感分析方法', '了解NLP基础应用'],
      implementationSteps: ['文本数据加载', '文本预处理', '情感分析模型训练', '结果分析', '可视化展示'],
      evaluationCriteria: ['情感分类准确性', '文本预处理质量', '分析深度', '结果可视化效果'],
      resources: ['NLP基础教程', '情感分析方法', '文本预处理最佳实践'],
      defaultCode: `import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import MultinomialNB
from sklearn.metrics import accuracy_score, classification_report

# 生成模拟评论数据
reviews = [
    ('这个产品非常好，我很满意', 'positive'),
    ('服务态度很差，不会再买', 'negative'),
    ('质量一般，价格有点贵', 'neutral'),
    ('超出预期，强烈推荐', 'positive'),
    ('包装损坏，很失望', 'negative'),
    ('性价比高，值得购买', 'positive'),
    ('功能齐全，使用方便', 'positive'),
    ('物流太慢，影响体验', 'negative'),
    ('外观漂亮，做工精细', 'positive'),
    ('客服响应及时，解决问题快', 'positive'),
    ('质量问题，申请退款', 'negative'),
    ('整体满意，推荐给朋友', 'positive'),
    ('一般般，没有特别之处', 'neutral'),
    ('价格实惠，质量不错', 'positive'),
    ('体验不好，不会推荐', 'negative')
]

# 扩展数据集
extended_reviews = []
for review, sentiment in reviews:
    # 每个评论复制多次，模拟更多数据
    for _ in range(10):
        extended_reviews.append((review, sentiment))

# 创建DataFrame
df = pd.DataFrame(extended_reviews, columns=['review', 'sentiment'])
print('评论数据预览:')
print(df.head())

# 文本特征提取
vectorizer = CountVectorizer(stop_words='english')
X = vectorizer.fit_transform(df['review'])
y = df['sentiment']

# 划分训练集和测试集
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 训练朴素贝叶斯模型
model = MultinomialNB()
model.fit(X_train, y_train)

# 预测
y_pred = model.predict(X_test)

# 评估模型
print('\n模型评估:')
print(f'准确率: {accuracy_score(y_test, y_pred):.4f}')
print('\n分类报告:')
print(classification_report(y_test, y_pred))

# 测试新评论
new_reviews = [
    '这个产品太棒了，我非常喜欢',
    '服务很差，让我很生气',
    '产品还可以，中规中矩'
]

new_X = vectorizer.transform(new_reviews)
new_pred = model.predict(new_X)
print('\n新评论情感分析:')
for review, pred in zip(new_reviews, new_pred):
    print(f'"{review}" -> {pred}')`
    },
    {
      id: 'task-5',
      title: '图像分类',
      description: '使用AI进行图像分类，识别不同类型的图像',
      difficulty: '中级',
      estimatedTime: '90分钟',
      learningObjectives: ['了解图像分类原理', '学习使用CNN模型', '掌握模型评估方法'],
      implementationSteps: ['数据集准备', '模型构建', '模型训练', '模型评估', '结果分析'],
      evaluationCriteria: ['分类准确率', '模型架构合理性', '训练过程稳定性', '结果分析深度'],
      resources: ['CNN基础教程', '图像分类方法', '模型评估指南'],
      defaultCode: `import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.metrics import accuracy_score, classification_report

# 生成模拟图像数据（简化版MNIST）
print('生成模拟图像数据...')

# 生成1000个28x28的随机图像数据
n_samples = 1000
n_features = 28 * 28  # 28x28图像

# 生成随机特征
X = np.random.rand(n_samples, n_features)

# 生成随机标签（0-9）
y = np.random.randint(0, 10, size=n_samples)

print(f'数据集形状: X={X.shape}, y={y.shape}')

# 划分训练集和测试集
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 创建MLP分类器
print('训练模型...')
model = MLPClassifier(
    hidden_layer_sizes=(100,),
    max_iter=10,
    alpha=1e-4,
    solver='sgd',
    verbose=10,
    random_state=1,
    learning_rate_init=.1
)

# 训练模型
model.fit(X_train, y_train)

# 预测
y_pred = model.predict(X_test)

# 评估模型
print('\n模型评估:')
print(f'准确率: {accuracy_score(y_test, y_pred):.4f}')
print('\n分类报告:')
print(classification_report(y_test, y_pred, digits=4))

# 展示模型性能
print('\n模型性能:')
print(f'训练损失: {model.loss_:.4f}')
print(f'迭代次数: {model.n_iter_}')`
    },
    {
      id: 'task-6',
      title: '异常检测',
      description: '使用AI检测数据中的异常值，提高数据质量',
      difficulty: '高级',
      estimatedTime: '60分钟',
      learningObjectives: ['掌握异常检测方法', '学习使用统计和机器学习方法', '了解异常值处理策略'],
      implementationSteps: ['数据加载与探索', '异常检测模型训练', '异常值识别', '结果分析', '异常处理建议'],
      evaluationCriteria: ['异常检测准确率', '模型选择合理性', '分析深度', '处理建议可行性'],
      resources: ['异常检测方法', '统计分析指南', '数据质量控制'],
      defaultCode: `import pandas as pd
import numpy as np
from sklearn.ensemble import IsolationForest
from sklearn.neighbors import LocalOutlierFactor
import matplotlib.pyplot as plt

# 生成正常数据和异常数据
np.random.seed(42)

# 正常数据（二维高斯分布）
normal_data = np.random.randn(100, 2) * 0.3 + np.array([2, 2])

# 异常数据
outliers = np.random.randn(10, 2) * 0.5 + np.array([-2, -2])

# 合并数据
data = np.vstack([normal_data, outliers])

# 创建DataFrame
df = pd.DataFrame(data, columns=['feature1', 'feature2'])
print('数据预览:')
print(df.head())

# 使用Isolation Forest检测异常
print('\n使用Isolation Forest检测异常...')
isolation_forest = IsolationForest(contamination=0.1, random_state=42)
outliers_if = isolation_forest.fit_predict(data)

# 使用Local Outlier Factor检测异常
print('使用Local Outlier Factor检测异常...')
lof = LocalOutlierFactor(n_neighbors=20, contamination=0.1)
outliers_lof = lof.fit_predict(data)

# 标记异常值
df['is_outlier_if'] = outliers_if == -1
df['is_outlier_lof'] = outliers_lof == -1

# 统计异常值数量
print('\n异常值统计:')
print(f'Isolation Forest检测到的异常值数量: {df["is_outlier_if"].sum()}')
print(f'Local Outlier Factor检测到的异常值数量: {df["is_outlier_lof"].sum()}')

# 显示异常值
print('\n检测到的异常值:')
print(df[df['is_outlier_if'] | df['is_outlier_lof']])

# 可视化结果
print('\n生成异常检测可视化...')
plt.figure(figsize=(12, 5))

# Isolation Forest结果
plt.subplot(1, 2, 1)
plt.scatter(df['feature1'], df['feature2'], c=df['is_outlier_if'], cmap='coolwarm')
plt.title('Isolation Forest Anomaly Detection')
plt.xlabel('Feature 1')
plt.ylabel('Feature 2')

# Local Outlier Factor结果
plt.subplot(1, 2, 2)
plt.scatter(df['feature1'], df['feature2'], c=df['is_outlier_lof'], cmap='coolwarm')
plt.title('Local Outlier Factor Anomaly Detection')
plt.xlabel('Feature 1')
plt.ylabel('Feature 2')

plt.tight_layout()
plt.show()`
    },
    {
      id: 'task-7',
      title: '推荐系统',
      description: '使用AI构建简单的推荐系统，为用户推荐商品',
      difficulty: '高级',
      estimatedTime: '75分钟',
      learningObjectives: ['了解推荐系统原理', '学习协同过滤方法', '掌握推荐系统评估指标'],
      implementationSteps: ['用户-物品矩阵构建', '相似度计算', '推荐算法实现', '推荐结果生成', '系统评估'],
      evaluationCriteria: ['推荐质量', '算法选择合理性', '评估指标表现', '结果分析深度'],
      resources: ['推荐系统基础', '协同过滤算法', '推荐系统评估'],
      defaultCode: `import numpy as np
import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity

# 生成模拟用户-物品评分数据
np.random.seed(42)

# 用户数量
n_users = 5
# 物品数量
n_items = 10

# 生成随机评分（1-5分）
ratings = np.random.randint(0, 6, size=(n_users, n_items))

# 创建用户和物品名称
users = [f'User {i+1}' for i in range(n_users)]
items = [f'Item {i+1}' for i in range(n_items)]

# 创建评分矩阵
df_ratings = pd.DataFrame(ratings, index=users, columns=items)
print('用户-物品评分矩阵:')
print(df_ratings)

# 计算用户相似度
print('\n计算用户相似度...')
user_similarity = cosine_similarity(df_ratings)
user_similarity_df = pd.DataFrame(user_similarity, index=users, columns=users)
print('用户相似度矩阵:')
print(user_similarity_df)

# 计算物品相似度
print('\n计算物品相似度...')
item_similarity = cosine_similarity(df_ratings.T)
item_similarity_df = pd.DataFrame(item_similarity, index=items, columns=items)
print('物品相似度矩阵:')
print(item_similarity_df)

# 基于用户的协同过滤推荐
def user_based_recommendation(user, n_recommendations=3):
    # 获取用户未评分的物品
    user_index = users.index(user)
    unrated_items = np.where(df_ratings.loc[user] == 0)[0]
    
    # 计算推荐分数
    recommendations = []
    for item_idx in unrated_items:
        # 计算该物品的推荐分数
        score = 0
        sim_sum = 0
        for other_user_idx in range(n_users):
            if other_user_idx != user_index and df_ratings.iloc[other_user_idx, item_idx] > 0:
                score += user_similarity[user_index, other_user_idx] * df_ratings.iloc[other_user_idx, item_idx]
                sim_sum += user_similarity[user_index, other_user_idx]
        
        if sim_sum > 0:
            score /= sim_sum
            recommendations.append((items[item_idx], score))
    
    # 按分数排序并返回前n个推荐
    recommendations.sort(key=lambda x: x[1], reverse=True)
    return recommendations[:n_recommendations]

# 基于物品的协同过滤推荐
def item_based_recommendation(user, n_recommendations=3):
    # 获取用户已评分的物品和分数
    user_ratings = df_ratings.loc[user]
    rated_items = np.where(user_ratings > 0)[0]
    
    # 计算推荐分数
    item_scores = {}
    for item_idx in rated_items:
        # 找到与该物品相似的物品
        similar_items = item_similarity[item_idx].argsort()[-5:][::-1]  # 取最相似的5个物品
        
        for similar_item_idx in similar_items:
            if similar_item_idx not in rated_items:  # 排除已评分的物品
                similarity = item_similarity[item_idx, similar_item_idx]
                score = similarity * user_ratings.iloc[item_idx]
                
                if items[similar_item_idx] in item_scores:
                    item_scores[items[similar_item_idx]] += score
                else:
                    item_scores[items[similar_item_idx]] = score
    
    # 按分数排序并返回前n个推荐
    recommendations = sorted(item_scores.items(), key=lambda x: x[1], reverse=True)
    return recommendations[:n_recommendations]

# 生成推荐
print('\n基于用户的推荐:')
for user in users:
    recs = user_based_recommendation(user)
    print(f'{user}的推荐: {recs}')

print('\n基于物品的推荐:')
for user in users:
    recs = item_based_recommendation(user)
    print(f'{user}的推荐: {recs}')`
    },
    {
      id: 'task-8',
      title: '时间序列分析',
      description: '使用AI分析时间序列数据，预测未来趋势',
      difficulty: '高级',
      estimatedTime: '90分钟',
      learningObjectives: ['掌握时间序列分析方法', '学习ARIMA模型原理', '了解时间序列预测评估'],
      implementationSteps: ['时间序列数据加载', '数据预处理', '模型训练', '预测结果生成', '模型评估'],
      evaluationCriteria: ['预测准确性', '模型选择合理性', '分析深度', '可视化效果'],
      resources: ['时间序列分析基础', 'ARIMA模型教程', '时间序列预测评估'],
      defaultCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error

# 生成模拟时间序列数据
np.random.seed(42)

# 生成趋势
n = 100
trend = np.linspace(0, 10, n)

# 生成季节性
seasonality = 10 * np.sin(np.linspace(0, 4 * np.pi, n))

# 生成噪声
noise = np.random.normal(0, 1, n)

# 组合生成时间序列
data = trend + seasonality + noise

# 创建时间索引
dates = pd.date_range('2024-01-01', periods=n, freq='D')

# 创建DataFrame
df = pd.DataFrame({'date': dates, 'value': data})
df.set_index('date', inplace=True)

print('时间序列数据预览:')
print(df.head())

# 可视化时间序列
print('\n生成时间序列可视化...')
plt.figure(figsize=(12, 6))
plt.plot(df.index, df['value'])
plt.title('模拟时间序列数据')
plt.xlabel('日期')
plt.ylabel('值')
plt.grid(True)
plt.show()

# 准备特征和目标变量
df['day'] = np.arange(len(df))
X = df[['day']]
y = df['value']

# 划分训练集和测试集
train_size = int(len(df) * 0.8)
X_train, X_test = X[:train_size], X[train_size:]
y_train, y_test = y[:train_size], y[train_size:]
print(f'训练集大小: {len(X_train)}, 测试集大小: {len(X_test)}')

# 训练线性回归模型
print('\n训练线性回归模型...')
model = LinearRegression()
model.fit(X_train, y_train)

# 预测
yhat = model.predict(X_test)

# 评估模型
mse = mean_squared_error(y_test, yhat)
rmse = np.sqrt(mse)
print(f'\n模型评估:')
print(f'MSE: {mse:.4f}')
print(f'RMSE: {rmse:.4f}')
print(f'R²评分: {model.score(X_test, y_test):.4f}')

# 可视化预测结果
print('\n生成预测结果可视化...')
plt.figure(figsize=(12, 6))
plt.plot(df.index[:train_size], y_train, label='训练数据')
plt.plot(df.index[train_size:], y_test, label='测试数据')
plt.plot(df.index[train_size:], yhat, label='预测结果', color='red')
plt.title('线性回归模型预测结果')
plt.xlabel('日期')
plt.ylabel('值')
plt.legend()
plt.grid(True)
plt.show()

# 预测未来10天
print('\n预测未来10天...')
future_days = np.arange(len(df), len(df) + 10).reshape(-1, 1)
future_forecast = model.predict(future_days)
future_dates = pd.date_range(df.index[-1] + pd.Timedelta(days=1), periods=10, freq='D')

print('未来10天预测:')
for date, value in zip(future_dates, future_forecast):
    print(f'{date.date()}: {value:.4f}')

# 可视化未来预测
plt.figure(figsize=(12, 6))
plt.plot(df.index, df['value'], label='历史数据')
plt.plot(future_dates, future_forecast, label='未来预测', color='green')
plt.title('未来10天预测')
plt.xlabel('日期')
plt.ylabel('值')
plt.legend()
plt.grid(True)
plt.show()`
    },
    {
      id: 'task-9',
      title: '强化学习',
      description: '使用AI实现简单的强化学习算法，训练智能体',
      difficulty: '专家级',
      estimatedTime: '120分钟',
      learningObjectives: ['了解强化学习原理', '学习Q-learning算法', '掌握环境交互方法'],
      implementationSteps: ['环境构建', 'Q-learning算法实现', '智能体训练', '性能评估', '结果分析'],
      evaluationCriteria: ['学习效果', '算法实现正确性', '训练过程稳定性', '结果分析深度'],
      resources: ['强化学习基础', 'Q-learning教程', '强化学习环境构建'],
      defaultCode: `import numpy as np
import matplotlib.pyplot as plt

# 定义环境：简单的网格世界
class GridWorld:
    def __init__(self):
        # 4x4网格
        self.grid_size = 4
        # 起点位置
        self.start_state = (0, 0)
        # 终点位置
        self.goal_state = (3, 3)
        # 障碍物位置
        self.obstacle_states = [(1, 1), (2, 2)]
        # 状态空间
        self.state_space = [(i, j) for i in range(self.grid_size) for j in range(self.grid_size) if (i, j) not in self.obstacle_states]
        # 动作空间：上、右、下、左
        self.action_space = ['up', 'right', 'down', 'left']
        # 动作到坐标变化的映射
        self.action_mapping = {
            'up': (-1, 0),
            'right': (0, 1),
            'down': (1, 0),
            'left': (0, -1)
        }
        # 当前状态
        self.current_state = self.start_state
    
    def reset(self):
        """重置环境到初始状态"""
        self.current_state = self.start_state
        return self.current_state
    
    def step(self, action):
        """执行动作并返回下一个状态、奖励和是否结束"""
        # 计算下一个状态
        dx, dy = self.action_mapping[action]
        next_state = (self.current_state[0] + dx, self.current_state[1] + dy)
        
        # 检查是否越界
        if next_state[0] < 0 or next_state[0] >= self.grid_size or next_state[1] < 0 or next_state[1] >= self.grid_size:
            next_state = self.current_state
        
        # 检查是否是障碍物
        if next_state in self.obstacle_states:
            next_state = self.current_state
        
        # 计算奖励
        if next_state == self.goal_state:
            reward = 10  # 到达终点的奖励
            done = True
        elif next_state == self.current_state:
            reward = -1  # 撞墙或障碍物的惩罚
            done = False
        else:
            reward = -0.1  # 每一步的小惩罚，鼓励尽快到达终点
            done = False
        
        # 更新当前状态
        self.current_state = next_state
        
        return next_state, reward, done

# Q-learning算法
class QLearningAgent:
    def __init__(self, env, learning_rate=0.1, discount_factor=0.99, exploration_rate=1.0, max_exploration_rate=1.0, min_exploration_rate=0.01, exploration_decay_rate=0.01):
        self.env = env
        self.learning_rate = learning_rate
        self.discount_factor = discount_factor
        self.exploration_rate = exploration_rate
        self.max_exploration_rate = max_exploration_rate
        self.min_exploration_rate = min_exploration_rate
        self.exploration_decay_rate = exploration_decay_rate
        
        # 初始化Q表
        self.q_table = {}
        for state in env.state_space:
            self.q_table[state] = {action: 0.0 for action in env.action_space}
    
    def choose_action(self, state):
        """根据ε-贪心策略选择动作"""
        if np.random.uniform(0, 1) < self.exploration_rate:
            # 探索：随机选择动作
            return np.random.choice(self.env.action_space)
        else:
            # 利用：选择Q值最大的动作
            return max(self.q_table[state], key=self.q_table[state].get)
    
    def learn(self, state, action, reward, next_state):
        """更新Q表"""
        # 计算TD目标
        best_next_action = max(self.q_table[next_state], key=self.q_table[next_state].get)
        td_target = reward + self.discount_factor * self.q_table[next_state][best_next_action]
        
        # 计算TD误差
        td_error = td_target - self.q_table[state][action]
        
        # 更新Q值
        self.q_table[state][action] += self.learning_rate * td_error
    
    def update_exploration_rate(self, episode):
        """更新探索率"""
        self.exploration_rate = self.min_exploration_rate + (self.max_exploration_rate - self.min_exploration_rate) * np.exp(-self.exploration_decay_rate * episode)

# 训练智能体
def train_agent(env, agent, episodes=1000):
    rewards = []
    steps = []
    
    for episode in range(episodes):
        state = env.reset()
        total_reward = 0
        done = False
        step = 0
        
        while not done:
            action = agent.choose_action(state)
            next_state, reward, done = env.step(action)
            agent.learn(state, action, reward, next_state)
            state = next_state
            total_reward += reward
            step += 1
        
        agent.update_exploration_rate(episode)
        rewards.append(total_reward)
        steps.append(step)
        
        if (episode + 1) % 100 == 0:
            print(f'Episode {episode + 1}/{episodes}, Reward: {total_reward:.2f}, Steps: {step}, Exploration Rate: {agent.exploration_rate:.4f}')
    
    return rewards, steps

# 测试智能体
def test_agent(env, agent, episodes=10):
    total_rewards = 0
    total_steps = 0
    
    for episode in range(episodes):
        state = env.reset()
        episode_reward = 0
        done = False
        step = 0
        path = [state]
        
        while not done:
            action = max(agent.q_table[state], key=agent.q_table[state].get)  # 只利用，不探索
            next_state, reward, done = env.step(action)
            state = next_state
            episode_reward += reward
            step += 1
            path.append(state)
        
        total_rewards += episode_reward
        total_steps += step
        print(f'Test Episode {episode + 1}, Reward: {episode_reward:.2f}, Steps: {step}, Path: {path}')
    
    print(f'\nAverage Reward: {total_rewards / episodes:.2f}, Average Steps: {total_steps / episodes:.2f}')

# 主函数
if __name__ == "__main__":
    # 创建环境
    env = GridWorld()
    
    # 创建智能体
    agent = QLearningAgent(env)
    
    # 训练智能体
    print('Training agent...')
    rewards, steps = train_agent(env, agent, episodes=1000)
    
    # 可视化训练过程
    print('\nGenerating training visualization...')
    plt.figure(figsize=(12, 6))
    
    # 奖励曲线
    plt.subplot(1, 2, 1)
    plt.plot(rewards)
    plt.title('Reward per Episode')
    plt.xlabel('Episode')
    plt.ylabel('Reward')
    plt.grid(True)
    
    # 步数曲线
    plt.subplot(1, 2, 2)
    plt.plot(steps)
    plt.title('Steps per Episode')
    plt.xlabel('Episode')
    plt.ylabel('Steps')
    plt.grid(True)
    
    plt.tight_layout()
    plt.show()
    
    # 测试智能体
    print('\nTesting agent...')
    test_agent(env, agent)
    
    # 显示Q表
    print('\nQ-table:')
    for state, actions in agent.q_table.items():
        print(f'State {state}: {actions}')`
    },
    {
      id: 'task-10',
      title: '生成式AI应用',
      description: '使用AI生成文本内容，应用于实际场景',
      difficulty: '专家级',
      estimatedTime: '120分钟',
      learningObjectives: ['了解生成式AI原理', '学习提示词工程', '掌握生成式AI应用方法'],
      implementationSteps: ['提示词设计', 'API调用', '结果生成', '内容评估', '应用场景分析'],
      evaluationCriteria: ['生成内容质量', '提示词设计合理性', '应用场景适配性', '结果分析深度'],
      resources: ['生成式AI基础', '提示词工程指南', '生成式AI应用案例'],
      defaultCode: `import numpy as np
import pandas as pd

# 模拟生成式AI API调用
def generate_content(prompt, max_tokens=100, temperature=0.7):
    """模拟生成式AI API调用"""
    # 模拟生成内容
    responses = {
        "写一篇关于数据分析重要性的短文": "数据分析在当今数字时代扮演着至关重要的角色。通过对海量数据的收集、处理和分析，企业能够发现隐藏的趋势和模式，从而做出更加明智的决策。数据分析不仅可以帮助企业优化运营流程，提高效率，还可以预测市场趋势，识别潜在风险。在竞争激烈的商业环境中，数据分析已经成为企业保持竞争力的关键因素。未来，随着人工智能和机器学习技术的不断发展，数据分析的重要性将进一步凸显。",
        "生成一个销售数据分析的Python代码示例": "import pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\n\n# 生成模拟销售数据\ndata = {\n    'date': pd.date_range('2024-01-01', periods=12, freq='M'),\n    'sales': np.random.randint(10000, 50000, size=12),\n    'region': ['North', 'South', 'East', 'West'] * 3\n}\n\ndf = pd.DataFrame(data)\n\n# 分析销售趋势\nmonthly_sales = df.groupby('date')['sales'].sum()\nregion_sales = df.groupby('region')['sales'].sum()\n\n# 可视化\nplt.figure(figsize=(12, 6))\nplt.subplot(1, 2, 1)\nplt.plot(monthly_sales.index, monthly_sales.values)\nplt.title('Monthly Sales Trend')\nplt.xlabel('Date')\nplt.ylabel('Sales')\n\nplt.subplot(1, 2, 2)\nplt.bar(region_sales.index, region_sales.values)\nplt.title('Sales by Region')\nplt.xlabel('Region')\nplt.ylabel('Sales')\n\nplt.tight_layout()\nplt.show()",
        "解释什么是机器学习": "机器学习是人工智能的一个分支，它使计算机能够从数据中学习并做出预测或决策，而不需要被明确编程。机器学习算法通过分析大量数据，识别模式和关系，然后使用这些模式来对新数据进行预测。常见的机器学习类型包括监督学习、无监督学习和强化学习。机器学习已经广泛应用于图像识别、自然语言处理、推荐系统等领域，正在改变我们的生活和工作方式。",
        "生成一个客户分群的分析报告大纲": "# 客户分群分析报告\n\n## 1. 项目背景\n- 分析目的\n- 数据来源\n- 分析方法\n\n## 2. 数据预处理\n- 数据清洗\n- 特征工程\n- 数据质量评估\n\n## 3. 分群方法\n- K-means聚类算法\n- 聚类数量确定\n- 特征选择\n\n## 4. 分群结果分析\n- 各群体特征描述\n- 群体规模分布\n- 群体行为模式\n\n## 5. 营销策略建议\n- 针对不同群体的营销方案\n- 个性化推荐策略\n- 客户 retention 策略\n\n## 6. 结论与展望\n- 主要发现\n- 局限性\n- 未来工作方向"
    }
    
    # 返回预定义的响应或默认响应
    return responses.get(prompt, "这是一个模拟的AI生成响应。在实际应用中，这里会调用真实的生成式AI API来生成内容。")

# 示例1：生成数据分析相关内容
print("示例1：生成数据分析重要性的短文")
prompt1 = "写一篇关于数据分析重要性的短文"
response1 = generate_content(prompt1)
print(response1)
print("\n" + "-"*50 + "\n")

# 示例2：生成Python代码
print("示例2：生成销售数据分析的Python代码")
prompt2 = "生成一个销售数据分析的Python代码示例"
response2 = generate_content(prompt2)
print(response2)
print("\n" + "-"*50 + "\n")

# 示例3：解释概念
print("示例3：解释什么是机器学习")
prompt3 = "解释什么是机器学习"
response3 = generate_content(prompt3)
print(response3)
print("\n" + "-"*50 + "\n")

# 示例4：生成报告大纲
print("示例4：生成客户分群分析报告大纲")
prompt4 = "生成一个客户分群的分析报告大纲"
response4 = generate_content(prompt4)
print(response4)
print("\n" + "-"*50 + "\n")

# 实际应用场景分析
print("生成式AI应用场景分析")
print("1. 内容创作：自动生成营销文案、报告、文章等")
print("2. 代码生成：根据需求生成代码片段和示例")
print("3. 数据分析：辅助数据分析，生成分析报告和可视化代码")
print("4. 客户服务：自动回复客户问题，提供个性化服务")
print("5. 教育领域：生成学习资料，个性化学习计划")
print("\n在实际应用中，需要结合具体场景设计合适的提示词，以获得高质量的生成内容。")`
    }
  ]

  // 处理任务选择
  const handleTaskSelect = (taskId: string) => {
    setSelectedTask(taskId)
    const task = trainingTasks.find(t => t.id === taskId)
    if (task) {
      const progress = getProjectProgress(taskId)
      setCode(progress.code || task.defaultCode)
      setChatMessages(getChatHistory(taskId))
    }
  }

  // 运行代码
  const handleRunCode = async () => {
    setIsLoading(true)
    setOutput('')
    try {
      const result = await runPythonCode(code)
      if (result.success) {
        setOutput(result.result?.toString() || '运行成功')
      } else {
        setOutput(`错误: ${result.error}`)
      }
    } catch (error) {
      setOutput(`运行失败: ${error}`)
    } finally {
      setIsLoading(false)
    }
  }

  // 保存代码
  const handleSaveCode = () => {
    if (selectedTask) {
      saveProjectProgress(selectedTask, { code, completed: true })
      alert('代码已保存')
    }
  }

  // 发送AI请求
  const handleSendAiMessage = async () => {
    if (!aiInput.trim() || !selectedTask) return
    
    const newMessages = [...chatMessages, { role: 'user', content: aiInput }]
    setChatMessages(newMessages)
    setAiInput('')
    setIsAiLoading(true)
    
    try {
      // 模拟AI响应
      setTimeout(() => {
        const task = trainingTasks.find(t => t.id === selectedTask)
        const aiResponse = {
          role: 'assistant',
          content: `我是你的AI数据分析教练。关于${task?.title}任务：\n\n1. 你当前的代码看起来不错，已经实现了基本的${task?.title}功能\n2. 建议你可以尝试：${getTaskSuggestions(selectedTask)}\n3. 记住，数据分析的关键是从数据中提取有价值的洞察\n\n如果遇到具体问题，可以随时问我！`
        }
        const updatedMessages = [...newMessages, aiResponse]
        setChatMessages(updatedMessages)
        saveChatHistory(selectedTask, updatedMessages)
        setIsAiLoading(false)
      }, 1000)
    } catch (error) {
      setIsAiLoading(false)
      setChatMessages([...newMessages, { role: 'assistant', content: 'AI请求失败，请稍后重试' }])
    }
  }

  // 获取任务建议
  const getTaskSuggestions = (taskId: string): string => {
    const suggestions: Record<string, string> = {
      'task-1': '添加更多的数据分析维度，比如按月份分析销售趋势，或者分析不同地区的销售对比',
      'task-2': '尝试使用聚类算法对客户进行分群，或者分析客户购买行为的时间模式',
      'task-3': '尝试使用更复杂的模型，比如时间序列模型ARIMA，或者添加更多的特征变量',
      'task-4': '尝试使用更高级的文本预处理方法，比如词干提取、词形还原，或者使用更复杂的模型如LSTM',
      'task-5': '尝试使用卷积神经网络(CNN)进行图像分类，或者使用数据增强技术提高模型性能',
      'task-6': '尝试使用不同的异常检测算法，比如DBSCAN或One-Class SVM，或者调整算法参数以获得更好的结果',
      'task-7': '尝试添加更多的推荐算法，比如基于内容的推荐，或者混合推荐系统',
      'task-8': '尝试使用更复杂的时间序列模型，比如SARIMA或Prophet，或者添加外部特征以提高预测准确性',
      'task-9': '尝试调整Q-learning算法的超参数，或者实现更高级的强化学习算法，比如DQN',
      'task-10': '尝试设计更复杂的提示词，或者使用不同的生成式AI模型，比如GPT-4或Claude'
    }
    return suggestions[taskId] || '进一步优化你的代码，添加更多的分析维度'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-indigo-600">数据分析在线平台</span>
          </div>
          
          <div className="flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium">首页</Link>
            <Link to="/courses" className="text-gray-700 hover:text-indigo-600 font-medium">课程</Link>
            <Link to="/practice" className="text-gray-700 hover:text-indigo-600 font-medium">练习</Link>
            <Link to="/assessment" className="text-gray-700 hover:text-indigo-600 font-medium">测评</Link>
            <Link to="/technology" className="text-gray-700 hover:text-indigo-600 font-medium">数据分析技术</Link>
            <Link to="/ai-training" className="text-indigo-600 font-medium border-b-2 border-indigo-600">AI实训</Link>
            <Link to="/community" className="text-gray-700 hover:text-indigo-600 font-medium">成就系统</Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/profile" className="text-gray-700 hover:text-indigo-600 font-medium">个人中心</Link>
                <button 
                  onClick={logout} 
                  className="text-gray-700 hover:text-red-600 font-medium"
                >
                  退出登录
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-gray-700 hover:text-indigo-600 font-medium">登录</Link>
                <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                  注册
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Python数据分析AI训练中心
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            基于Cloudflare免费资源，实现"3步认知+10个梯度项目+AI错题倒逼"的Python数据分析实操训练平台
          </p>
        </div>
      </section>

      {/* Training Tasks */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">AI实训任务</h2>
          
          {/* Project Navigation */}
          <div className="mb-8 overflow-x-auto">
            <div className="flex space-x-4 min-w-max">
              {trainingTasks.map((task, index) => (
                <button
                  key={task.id}
                  onClick={() => handleTaskSelect(task.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedTask === task.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {index + 1}. {task.title}
                </button>
              ))}
            </div>
          </div>
          
          {/* Task Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainingTasks.map((task) => (
              <div 
                key={task.id} 
                className={`bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 ${selectedTask === task.id ? 'ring-2 ring-indigo-500' : 'hover:shadow-lg'}`}
              >
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      task.difficulty === '初级' ? 'bg-green-100 text-green-800' :
                      task.difficulty === '中级' ? 'bg-blue-100 text-blue-800' :
                      task.difficulty === '高级' ? 'bg-purple-100 text-purple-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {task.difficulty}
                    </span>
                    <span className="text-gray-600 text-sm">{task.estimatedTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{task.title}</h3>
                  <p className="text-gray-600 mb-4">{task.description}</p>
                  
                  {/* Learning Objectives */}
                  <div className="mb-4">
                    <h4 className="font-medium text-sm text-gray-700 mb-2">学习目标</h4>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {task.learningObjectives?.map((objective, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                          <span>{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Resources */}
                  <div className="mb-6">
                    <h4 className="font-medium text-sm text-gray-700 mb-2">学习资源</h4>
                    <div className="flex flex-wrap gap-2">
                      {task.resources?.map((resource, idx) => (
                        <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                          {resource}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Knowledge Point */}
                  <div className="mb-6">
                    <h4 className="font-medium text-sm text-gray-700 mb-2">相关知识点</h4>
                    <Link 
                      to={`/ai-training/knowledge-point/${task.id}-knowledge`}
                      className="text-indigo-600 hover:text-indigo-800 hover:underline text-sm flex items-center"
                    >
                      <span>{task.title}知识点</span>
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </Link>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleTaskSelect(task.id)}
                      className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                      开始实训
                    </button>
                    <button
                      className="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      下载资源
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Editor and AI Assistant */}
      {selectedTask && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">在线实训</h2>
            
            {/* Task Details */}
            {(() => {
              const task = trainingTasks.find(t => t.id === selectedTask)
              if (!task) return null
              return (
                <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{task.title}</h3>
                      <p className="text-gray-600 mb-4">{task.description}</p>
                      <div className="flex flex-wrap gap-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          task.difficulty === '初级' ? 'bg-green-100 text-green-800' :
                          task.difficulty === '中级' ? 'bg-blue-100 text-blue-800' :
                          task.difficulty === '高级' ? 'bg-purple-100 text-purple-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {task.difficulty}
                        </span>
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
                          {task.estimatedTime}
                        </span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                        下载资源
                      </button>
                      <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                        查看示例
                      </button>
                    </div>
                  </div>
                  
                  {/* Implementation Steps */}
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold mb-4">实施步骤</h4>
                    <ol className="space-y-3">
                      {task.implementationSteps?.map((step, index) => (
                        <li key={index} className="flex">
                          <span className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                            {index + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  
                  {/* Evaluation Criteria */}
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold mb-4">评估标准</h4>
                    <ul className="space-y-2">
                      {task.evaluationCriteria?.map((criterion, index) => (
                        <li key={index} className="flex items-center">
                          <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2 flex-shrink-0"></span>
                          <span>{criterion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })()}
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Code Editor */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="bg-gray-800 text-white p-4 flex justify-between items-center">
                    <h3 className="text-lg font-medium">Python代码编辑器</h3>
                    <div className="flex space-x-2">
                      <button 
                        onClick={handleRunCode}
                        disabled={isLoading}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
                      >
                        {isLoading ? '运行中...' : '运行代码'}
                      </button>
                      <button 
                        onClick={handleSaveCode}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                      >
                        保存代码
                      </button>
                    </div>
                  </div>
                  <div className="h-96">
                    <textarea
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className="w-full h-full p-4 font-mono text-sm bg-gray-50 border-none focus:outline-none"
                      placeholder="在这里编写Python代码..."
                    />
                  </div>
                  <div className="p-4 border-t">
                    <h4 className="font-medium mb-2">运行结果</h4>
                    <div className="bg-gray-100 p-4 rounded-md h-32 overflow-auto font-mono text-sm">
                      {output || '运行代码查看结果'}
                    </div>
                  </div>
                </div>
                
                {/* Achievement Display */}
                <div className="bg-white rounded-lg shadow-md p-6 mt-8">
                  <h4 className="text-lg font-semibold mb-4">实训成果</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="border rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-indigo-600 mb-2">✓</div>
                      <p className="text-gray-600">代码运行成功</p>
                    </div>
                    <div className="border rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-indigo-600 mb-2">📊</div>
                      <p className="text-gray-600">数据分析完成</p>
                    </div>
                    <div className="border rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-indigo-600 mb-2">🏆</div>
                      <p className="text-gray-600">获得成就</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* AI Assistant */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-md overflow-hidden h-full">
                  <div className="bg-indigo-600 text-white p-4">
                    <h3 className="text-lg font-medium">AI教练</h3>
                  </div>
                  <div className="h-96 p-4 overflow-auto">
                    {chatMessages.length === 0 ? (
                      <div className="text-center text-gray-500 py-8">
                        <p>有问题随时问我，我会帮你解决数据分析相关的疑问</p>
                        <p className="mt-2 text-sm">例如：如何优化这个分析？代码报错了怎么办？</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {chatMessages.map((message, index) => (
                          <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] p-3 rounded-lg ${message.role === 'user' ? 'bg-indigo-100' : 'bg-gray-100'}`}>
                              <p>{message.content}</p>
                            </div>
                          </div>
                        ))}
                        {isAiLoading && (
                          <div className="flex justify-start">
                            <div className="max-w-[80%] p-3 rounded-lg bg-gray-100">
                              <p className="text-gray-500">AI正在思考...</p>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="p-4 border-t">
                    <div className="flex">
                      <input
                        type="text"
                        value={aiInput}
                        onChange={(e) => setAiInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendAiMessage()}
                        placeholder="输入你的问题..."
                        className="flex-1 border border-gray-300 rounded-l-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                      <button
                        onClick={handleSendAiMessage}
                        disabled={isAiLoading}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-r-md transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
                      >
                        发送
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Progress Tracking */}
                <div className="bg-white rounded-lg shadow-md p-6 mt-8">
                  <h4 className="text-lg font-semibold mb-4">学习进度</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">任务完成度</span>
                        <span className="text-sm font-medium">75%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: '75%' }}></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <input type="checkbox" checked className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
                        <span className="ml-2 text-sm">代码编写</span>
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" checked className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
                        <span className="ml-2 text-sm">模型训练</span>
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" checked className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
                        <span className="ml-2 text-sm">结果分析</span>
                      </div>
                      <div className="flex items-center">
                        <input type="checkbox" className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500" />
                        <span className="ml-2 text-sm">报告撰写</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">数据分析在线平台</h3>
              <p className="text-gray-400">专注于商务数据分析与应用的在线教育平台</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">快速链接</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-400 hover:text-white">首页</Link></li>
                <li><Link to="/courses" className="text-gray-400 hover:text-white">课程</Link></li>
                <li><Link to="/practice" className="text-gray-400 hover:text-white">练习</Link></li>
                <li><Link to="/assessment" className="text-gray-400 hover:text-white">测评</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">资源</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">学习指南</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">常见问题</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">联系我们</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">联系我们</h3>
              <p className="text-gray-400 mb-2">邮箱: contact@datalearn.com</p>
              <p className="text-gray-400">电话: 400-123-4567</p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>© 2026 DataLearn. 保留所有权利。</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default AITraining
