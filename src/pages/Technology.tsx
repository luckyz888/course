import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
// import Editor from '@monaco-editor/react'
import { initPyodide, runPythonCode, generateChart } from '../utils/pyodide'
import { saveProjectProgress, getProjectProgress, saveChatHistory, getChatHistory } from '../utils/localStorage'

const Technology = () => {
  const { user, logout } = useAuthStore()
  
  // 代码编辑器状态
  const [code, setCode] = useState('')
  const [output, setOutput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [selectedModule, setSelectedModule] = useState('')
  
  // AI陪练状态
  const [chatMessages, setChatMessages] = useState<any[]>([])
  const [aiInput, setAiInput] = useState('')
  const [isAiLoading, setIsAiLoading] = useState(false)

  // 处理模块选择
  const handleModuleSelect = (moduleId: string) => {
    setSelectedModule(moduleId)
    // 加载模块对应的代码
    const progress = getProjectProgress(moduleId)
    setCode(progress.code || getDefaultCode(moduleId))
    // 加载聊天记录
    setChatMessages(getChatHistory(moduleId))
  }

  // 获取默认代码
  const getDefaultCode = (moduleId: string): string => {
    const defaultCodes: Record<string, string> = {
      '1-1-1': `# 数据分析的定义和重要性
print('数据分析是指用适当的统计分析方法对收集来的大量数据进行分析')
print('将它们加以汇总和理解并消化，以求最大化地开发数据的功能')
print('发挥数据的作用，帮助企业做出更好的决策')`,
      '1-2-1': `import numpy as np

# 创建一个数组
arr = np.array([1, 2, 3, 4, 5])
print('数组:', arr)

# 数组运算
print('数组加1:', arr + 1)
print('数组平方:', arr ** 2)

# 矩阵运算
matrix = np.array([[1, 2], [3, 4]])
print('矩阵:\n', matrix)
print('矩阵转置:\n', matrix.T)
print('矩阵乘法:\n', matrix.dot(matrix))`,
      '1-2-3': `import pandas as pd
import numpy as np

# 创建Series
s = pd.Series([1, 3, 5, np.nan, 6, 8])
print('Series:\n', s)

# 创建DataFrame
dates = pd.date_range('20240101', periods=6)
df = pd.DataFrame(np.random.randn(6, 4), index=dates, columns=['A', 'B', 'C', 'D'])
print('\nDataFrame:\n', df)

# 查看数据
print('\n前3行:\n', df.head(3))
print('\n索引:', df.index)
print('\n列:', df.columns)`,
      '1-3-2': `import matplotlib.pyplot as plt
import numpy as np

# 简单的折线图
x = np.linspace(0, 10, 100)
y = np.sin(x)
plt.plot(x, y)
plt.title('Sin函数图')
plt.xlabel('x')
plt.ylabel('sin(x)')
plt.grid(True)
plt.show()

# 散点图
x = np.random.rand(50)
y = np.random.rand(50)
plt.scatter(x, y, alpha=0.6)
plt.title('散点图')
plt.show()`,
      '2-1-1': `import pandas as pd
import numpy as np

# 创建数据
data = {
    'name': ['Alice', 'Bob', 'Charlie', 'David', 'Eve'],
    'age': [25, 30, 35, 40, 45],
    'salary': [50000, 60000, 70000, 80000, 90000]
}

# 创建DataFrame
df = pd.DataFrame(data)
print('数据框:\n', df)

# 描述性统计
print('\n描述性统计:\n', df.describe())

# 计算平均值
print('\n平均年龄:', df['age'].mean())
print('平均薪资:', df['salary'].mean())

# 排序
print('\n按薪资排序:\n', df.sort_values('salary', ascending=False))`,
      '2-2-1': `import pandas as pd
import numpy as np

# 创建两个DataFrame
df1 = pd.DataFrame({'key': ['A', 'B', 'C', 'D'], 'value1': [1, 2, 3, 4]})
df2 = pd.DataFrame({'key': ['B', 'D', 'E', 'F'], 'value2': [5, 6, 7, 8]})
print('DataFrame 1:\n', df1)
print('\nDataFrame 2:\n', df2)

# 内连接
merged_inner = pd.merge(df1, df2, on='key', how='inner')
print('\n内连接:\n', merged_inner)

# 左连接
merged_left = pd.merge(df1, df2, on='key', how='left')
print('\n左连接:\n', merged_left)`,
      '3-1-1': `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score

# 加载数据集
iris = load_iris()
X, y = iris.data, iris.target

# 分割数据
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 创建模型
model = DecisionTreeClassifier()

# 训练模型
model.fit(X_train, y_train)

# 预测
y_pred = model.predict(X_test)

# 计算准确率
accuracy = accuracy_score(y_test, y_pred)
print('模型准确率:', accuracy)
print('\n特征重要性:', model.feature_importances_)
`,
      '3-1-2': `from sklearn.datasets import load_boston
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score

# 加载数据集
boston = load_boston()
X, y = boston.data, boston.target

# 分割数据
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 创建线性回归模型
model = LinearRegression()

# 训练模型
model.fit(X_train, y_train)

# 预测
y_pred = model.predict(X_test)

# 评估模型
print('均方误差 (MSE):', mean_squared_error(y_test, y_pred))
print('决定系数 (R2):', r2_score(y_test, y_pred))
print('\n回归系数:', model.coef_)
print('截距:', model.intercept_)`,
      '3-2-1': `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 创建时间序列数据
dates = pd.date_range(start='2024-01-01', periods=100, freq='D')
values = np.random.randn(100).cumsum() + 100

# 创建DataFrame
df = pd.DataFrame({'date': dates, 'value': values})
df.set_index('date', inplace=True)
print('时间序列数据前5行:\n', df.head())

# 绘制时间序列图
plt.figure(figsize=(12, 6))
plt.plot(df.index, df['value'])
plt.title('时间序列图')
plt.xlabel('日期')
plt.ylabel('值')
plt.grid(True)
plt.show()

# 计算移动平均
df['MA7'] = df['value'].rolling(window=7).mean()
df['MA30'] = df['value'].rolling(window=30).mean()
print('\n含移动平均的数据前10行:\n', df.head(10))`,
      '4-1-1': `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 创建销售数据
dates = pd.date_range(start='2024-01-01', periods=100, freq='D')
products = ['Product A', 'Product B', 'Product C', 'Product D']
sales_data = []

for date in dates:
    for product in products:
        sales = np.random.randint(100, 1000)
        sales_data.append({'date': date, 'product': product, 'sales': sales})

df = pd.DataFrame(sales_data)
print('销售数据前10行:\n', df.head(10))

# 按产品汇总销售
product_sales = df.groupby('product')['sales'].sum().sort_values(ascending=False)
print('\n各产品总销售额:\n', product_sales)

# 可视化产品销售
plt.figure(figsize=(10, 6))
product_sales.plot(kind='bar')
plt.title('各产品销售额对比')
plt.ylabel('销售额')
plt.xticks(rotation=45)
plt.tight_layout()
plt.show()`
    }
    return defaultCodes[moduleId] || `# 在这里编写Python代码
print('Hello, Data Analysis!')`
  }

  // 运行Python代码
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
    if (selectedModule) {
      saveProjectProgress(selectedModule, { code, completed: true })
      alert('代码已保存')
    }
  }

  // 发送AI请求
  const handleSendAiMessage = async () => {
    if (!aiInput.trim() || !selectedModule) return
    
    const newMessages = [...chatMessages, { role: 'user', content: aiInput }]
    setChatMessages(newMessages)
    setAiInput('')
    setIsAiLoading(true)
    
    try {
      // 模拟AI响应（实际项目中会调用Cloudflare Workers）
      setTimeout(() => {
        const aiResponse = {
          role: 'assistant',
          content: `我是你的Python数据分析教练。关于你提出的问题："${aiInput}"，我的建议是：\n\n1. 先理解问题的核心需求\n2. 分析数据的结构和特点\n3. 选择合适的分析方法\n4. 编写清晰、高效的代码\n\n记住，思维的重要性大于语法的正确性。`
        }
        const updatedMessages = [...newMessages, aiResponse]
        setChatMessages(updatedMessages)
        saveChatHistory(selectedModule, updatedMessages)
        setIsAiLoading(false)
      }, 1000)
    } catch (error) {
      setIsAiLoading(false)
      setChatMessages([...newMessages, { role: 'assistant', content: 'AI请求失败，请稍后重试' }])
    }
  }

  // 课程体系数据
  const courseSystem = {
    basic: {
      title: '基础阶段',
      description: '掌握数据分析的基本概念和核心工具',
      modules: [
        {
          id: '1-1',
          name: '数据分析基础',
          description: '了解数据分析的基本概念、流程和应用场景',
          knowledgePoints: [
            { id: '1-1-1', name: '数据分析的定义和重要性', hasContent: true },
            { id: '1-1-2', name: '数据分析的基本流程', hasContent: true },
            { id: '1-1-3', name: '数据类型和数据结构', hasContent: true },
            { id: '1-1-4', name: '数据分析的应用领域', hasContent: true },
            { id: '1-1-5', name: '数据分析的职业发展路径', hasContent: true }
          ],
          tools: ['Excel', 'SQL基础']
        },
        {
          id: '1-2',
          name: 'Python数据分析基础',
          description: '掌握Python在数据分析中的基本应用',
          knowledgePoints: [
            { id: '1-2-1', name: 'NumPy库的使用', hasContent: true },
            { id: '1-2-2', name: 'Python基础语法复习', hasContent: true },
            { id: '1-2-3', name: 'Pandas库的基本操作', hasContent: true },
            { id: '1-2-4', name: '数据清洗和预处理', hasContent: true },
            { id: '1-2-5', name: '基础数据结构操作', hasContent: true }
          ],
          tools: ['Python', 'NumPy', 'Pandas']
        },
        {
          id: '1-3',
          name: '数据可视化基础',
          description: '学习数据可视化的基本原理和方法',
          knowledgePoints: [
            { id: '1-3-1', name: '数据可视化的原则', hasContent: true },
            { id: '1-3-2', name: 'Matplotlib基础', hasContent: true },
            { id: '1-3-3', name: 'Seaborn库的使用', hasContent: true },
            { id: '1-3-4', name: '常见图表类型及其应用', hasContent: true },
            { id: '1-3-5', name: '图表美化技巧', hasContent: true }
          ],
          tools: ['Matplotlib', 'Seaborn']
        }
      ]
    },
    intermediate: {
      title: '进阶阶段',
      description: '深入学习数据分析的核心技术和方法',
      modules: [
        {
          id: '2-1',
          name: '统计数据分析',
          description: '掌握统计分析方法在数据分析中的应用',
          knowledgePoints: [
            { id: '2-1-1', name: '描述性统计分析', hasContent: true },
            { id: '2-1-2', name: '推断性统计分析', hasContent: true },
            { id: '2-1-3', name: '假设检验', hasContent: true },
            { id: '2-1-4', name: '方差分析', hasContent: true },
            { id: '2-1-5', name: '相关性分析', hasContent: true }
          ],
          tools: ['Statsmodels', 'Scipy']
        },
        {
          id: '2-2',
          name: 'Pandas数据分析进阶',
          description: '掌握Pandas的高级功能',
          knowledgePoints: [
            { id: '2-2-1', name: '数据合并和连接', hasContent: true },
            { id: '2-2-2', name: '数据分组和聚合', hasContent: true },
            { id: '2-2-3', name: '时间序列处理', hasContent: true },
            { id: '2-2-4', name: '缺失值处理', hasContent: true },
            { id: '2-2-5', name: '数据转换和重塑', hasContent: true }
          ],
          tools: ['Pandas高级功能']
        },
        {
          id: '2-3',
          name: '高级数据可视化',
          description: '创建更加专业和复杂的数据可视化',
          knowledgePoints: [
            { id: '2-3-1', name: '交互式可视化', hasContent: true },
            { id: '2-3-2', name: '地理数据可视化', hasContent: true },
            { id: '2-3-3', name: '多维度数据可视化', hasContent: true },
            { id: '2-3-4', name: '仪表盘设计', hasContent: true },
            { id: '2-3-5', name: '可视化最佳实践', hasContent: true }
          ],
          tools: ['Plotly', 'Power BI', 'Tableau']
        }
      ]
    },
    advanced: {
      title: '高级阶段',
      description: '学习高级数据分析技术和应用',
      modules: [
        {
          id: '3-1',
          name: '机器学习基础',
          description: '了解机器学习在数据分析中的应用',
          knowledgePoints: [
            { id: '3-1-1', name: '机器学习基本概念', hasContent: true },
            { id: '3-1-2', name: '监督学习算法', hasContent: true },
            { id: '3-1-3', name: '无监督学习算法', hasContent: true },
            { id: '3-1-4', name: '模型评估和选择', hasContent: true },
            { id: '3-1-5', name: '特征工程', hasContent: true }
          ],
          tools: ['Scikit-learn', 'TensorFlow']
        },
        {
          id: '3-2',
          name: '时间序列分析',
          description: '掌握时间序列数据的分析方法',
          knowledgePoints: [
            { id: '3-2-1', name: '时间序列的特征', hasContent: true },
            { id: '3-2-2', name: '平稳性检验', hasContent: true },
            { id: '3-2-3', name: 'ARIMA模型', hasContent: true },
            { id: '3-2-4', name: '时间序列预测', hasContent: true },
            { id: '3-2-5', name: '异常检测', hasContent: true }
          ],
          tools: ['Statsmodels', 'Prophet']
        },
        {
          id: '3-3',
          name: '文本数据分析',
          description: '学习文本数据的处理和分析方法',
          knowledgePoints: [
            { id: '3-3-1', name: '文本预处理', hasContent: true },
            { id: '3-3-2', name: '词袋模型', hasContent: true },
            { id: '3-3-3', name: 'TF-IDF', hasContent: true },
            { id: '3-3-4', name: '情感分析', hasContent: true },
            { id: '3-3-5', name: '主题模型', hasContent: true }
          ],
          tools: ['NLTK', 'SpaCy', 'Gensim']
        },
        {
          id: '3-4',
          name: '大数据分析基础',
          description: '了解大数据分析的基本概念和技术',
          knowledgePoints: [
            { id: '3-4-1', name: '大数据概念和特征', hasContent: true },
            { id: '3-4-2', name: 'Hadoop生态系统', hasContent: true },
            { id: '3-4-3', name: 'Spark基础', hasContent: true },
            { id: '3-4-4', name: '分布式计算', hasContent: true },
            { id: '3-4-5', name: '大数据处理框架', hasContent: true }
          ],
          tools: ['Hadoop', 'Spark', 'Hive']
        }
      ]
    },
    application: {
      title: '应用阶段',
      description: '将数据分析技术应用于实际业务场景',
      modules: [
        {
          id: '4-1',
          name: '商务数据分析',
          description: '学习如何分析商务数据并提供决策支持',
          knowledgePoints: [
            { id: '4-1-1', name: '销售数据分析', hasContent: true },
            { id: '4-1-2', name: '客户行为分析', hasContent: true },
            { id: '4-1-3', name: '市场趋势分析', hasContent: true },
            { id: '4-1-4', name: '竞品分析', hasContent: true },
            { id: '4-1-5', name: '业务预测', hasContent: true }
          ],
          tools: ['Pandas', 'Power BI']
        },
        {
          id: '4-2',
          name: '数据分析报告撰写',
          description: '掌握专业数据分析报告的撰写技巧',
          knowledgePoints: [
            { id: '4-2-1', name: '报告结构设计', hasContent: true },
            { id: '4-2-2', name: '数据可视化呈现', hasContent: true },
            { id: '4-2-3', name: '洞察提取', hasContent: true },
            { id: '4-2-4', name: '建议制定', hasContent: true },
            { id: '4-2-5', name: '报告演示技巧', hasContent: true }
          ],
          tools: ['Microsoft Office', 'Markdown']
        },
        {
          id: '4-3',
          name: '行业案例分析',
          description: '分析不同行业的数据分析应用案例',
          knowledgePoints: [
            { id: '4-3-1', name: '金融行业数据分析', hasContent: true },
            { id: '4-3-2', name: '零售行业数据分析', hasContent: true },
            { id: '4-3-3', name: '制造业数据分析', hasContent: true },
            { id: '4-3-4', name: '医疗行业数据分析', hasContent: true },
            { id: '4-3-5', name: '物流行业数据分析', hasContent: true }
          ],
          tools: ['行业特定分析工具']
        }
      ]
    }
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
            <Link to="/technology" className="text-indigo-600 font-medium border-b-2 border-indigo-600">数据分析技术</Link>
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
            数据分析技术课程体系
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            系统化学习数据分析技术，从基础到高级，构建完整的知识体系，培养解决实际问题的能力
          </p>
        </div>
      </section>

      {/* Course System */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">完整课程体系</h2>
          
          {/* 基础阶段 */}
          <div className="mb-20">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-indigo-600 text-xl font-bold">1</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800">{courseSystem.basic.title}</h3>
            </div>
            <p className="text-gray-600 mb-8 ml-16">{courseSystem.basic.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ml-16">
              {courseSystem.basic.modules.map((module) => (
                <div key={module.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    <h4 className="text-xl font-semibold mb-3">{module.name}</h4>
                    <p className="text-gray-600 mb-4">{module.description}</p>
                    <div className="mb-4">
                      <h5 className="font-medium mb-2">知识点</h5>
                      <ul className="space-y-1 text-sm">
                        {module.knowledgePoints.map((point, index) => (
                          <li key={index} className="flex items-start">
                            {point.hasContent ? (
                              <Link 
                                to={`/technology/knowledge-point/${point.id}`}
                                className="text-indigo-600 hover:text-indigo-800 hover:underline flex items-center w-full text-left"
                              >
                                <span className="w-2 h-2 bg-indigo-600 rounded-full mr-2 mt-1 flex-shrink-0"></span>
                                <span>{point.name}</span>
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                              </Link>
                            ) : (
                              <span className="text-gray-600 flex items-center">
                                <span className="w-2 h-2 bg-gray-400 rounded-full mr-2 mt-1 flex-shrink-0"></span>
                                {point.name}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium mb-2">工具</h5>
                      <div className="flex flex-wrap gap-2">
                        {module.tools.map((tool, index) => (
                          <span key={index} className="bg-indigo-100 text-indigo-800 text-xs font-medium px-3 py-1 rounded-full">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* 进阶阶段 */}
          <div className="mb-20">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-indigo-600 text-xl font-bold">2</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800">{courseSystem.intermediate.title}</h3>
            </div>
            <p className="text-gray-600 mb-8 ml-16">{courseSystem.intermediate.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ml-16">
              {courseSystem.intermediate.modules.map((module) => (
                <div key={module.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    <h4 className="text-xl font-semibold mb-3">{module.name}</h4>
                    <p className="text-gray-600 mb-4">{module.description}</p>
                    <div className="mb-4">
                      <h5 className="font-medium mb-2">知识点</h5>
                      <ul className="space-y-1 text-sm">
                        {module.knowledgePoints.map((point, index) => (
                          <li key={index} className="flex items-start">
                            {point.hasContent ? (
                              <Link 
                                to={`/technology/knowledge-point/${point.id}`}
                                className="text-indigo-600 hover:text-indigo-800 hover:underline flex items-center w-full text-left"
                              >
                                <span className="w-2 h-2 bg-indigo-600 rounded-full mr-2 mt-1 flex-shrink-0"></span>
                                <span>{point.name}</span>
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                              </Link>
                            ) : (
                              <span className="text-gray-600 flex items-center">
                                <span className="w-2 h-2 bg-gray-400 rounded-full mr-2 mt-1 flex-shrink-0"></span>
                                {point.name}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium mb-2">工具</h5>
                      <div className="flex flex-wrap gap-2">
                        {module.tools.map((tool, index) => (
                          <span key={index} className="bg-indigo-100 text-indigo-800 text-xs font-medium px-3 py-1 rounded-full">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* 高级阶段 */}
          <div className="mb-20">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-indigo-600 text-xl font-bold">3</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800">{courseSystem.advanced.title}</h3>
            </div>
            <p className="text-gray-600 mb-8 ml-16">{courseSystem.advanced.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ml-16">
              {courseSystem.advanced.modules.map((module) => (
                <div key={module.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    <h4 className="text-xl font-semibold mb-3">{module.name}</h4>
                    <p className="text-gray-600 mb-4">{module.description}</p>
                    <div className="mb-4">
                      <h5 className="font-medium mb-2">知识点</h5>
                      <ul className="space-y-1 text-sm">
                        {module.knowledgePoints.map((point, index) => (
                          <li key={index} className="flex items-start">
                            {point.hasContent ? (
                              <Link 
                                to={`/technology/knowledge-point/${point.id}`}
                                className="text-indigo-600 hover:text-indigo-800 hover:underline flex items-center w-full text-left"
                              >
                                <span className="w-2 h-2 bg-indigo-600 rounded-full mr-2 mt-1 flex-shrink-0"></span>
                                <span>{point.name}</span>
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                              </Link>
                            ) : (
                              <span className="text-gray-600 flex items-center">
                                <span className="w-2 h-2 bg-gray-400 rounded-full mr-2 mt-1 flex-shrink-0"></span>
                                {point.name}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium mb-2">工具</h5>
                      <div className="flex flex-wrap gap-2">
                        {module.tools.map((tool, index) => (
                          <span key={index} className="bg-indigo-100 text-indigo-800 text-xs font-medium px-3 py-1 rounded-full">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* 应用阶段 */}
          <div className="mb-12">
            <div className="flex items-center mb-8">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-indigo-600 text-xl font-bold">4</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800">{courseSystem.application.title}</h3>
            </div>
            <p className="text-gray-600 mb-8 ml-16">{courseSystem.application.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ml-16">
              {courseSystem.application.modules.map((module) => (
                <div key={module.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    <h4 className="text-xl font-semibold mb-3">{module.name}</h4>
                    <p className="text-gray-600 mb-4">{module.description}</p>
                    <div className="mb-4">
                      <h5 className="font-medium mb-2">知识点</h5>
                      <ul className="space-y-1 text-sm">
                        {module.knowledgePoints.map((point, index) => (
                          <li key={index} className="flex items-start">
                            {point.hasContent ? (
                              <Link 
                                to={`/technology/knowledge-point/${point.id}`}
                                className="text-indigo-600 hover:text-indigo-800 hover:underline flex items-center w-full text-left"
                              >
                                <span className="w-2 h-2 bg-indigo-600 rounded-full mr-2 mt-1 flex-shrink-0"></span>
                                <span>{point.name}</span>
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                              </Link>
                            ) : (
                              <span className="text-gray-600 flex items-center">
                                <span className="w-2 h-2 bg-gray-400 rounded-full mr-2 mt-1 flex-shrink-0"></span>
                                {point.name}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium mb-2">工具</h5>
                      <div className="flex flex-wrap gap-2">
                        {module.tools.map((tool, index) => (
                          <span key={index} className="bg-indigo-100 text-indigo-800 text-xs font-medium px-3 py-1 rounded-full">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">学习路径</h2>
          <div className="relative">
            {/* Timeline */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-indigo-200"></div>
            
            {/* Timeline Items */}
            <div className="space-y-12">
              <div className="flex items-center">
                <div className="w-1/2 pr-8 text-right">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">第一阶段：基础知识</h3>
                  <p className="text-gray-600">掌握数据分析的基本概念和核心工具，为后续学习打下基础</p>
                </div>
                <div className="relative z-10 w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">1</div>
                <div className="w-1/2 pl-8"></div>
              </div>
              
              <div className="flex items-center">
                <div className="w-1/2 pr-8"></div>
                <div className="relative z-10 w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">2</div>
                <div className="w-1/2 pl-8">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">第二阶段：进阶技能</h3>
                  <p className="text-gray-600">深入学习数据分析的核心技术和方法，提升分析能力</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="w-1/2 pr-8 text-right">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">第三阶段：高级技术</h3>
                  <p className="text-gray-600">学习机器学习、时间序列分析等高级数据分析技术</p>
                </div>
                <div className="relative z-10 w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">3</div>
                <div className="w-1/2 pl-8"></div>
              </div>
              
              <div className="flex items-center">
                <div className="w-1/2 pr-8"></div>
                <div className="relative z-10 w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">4</div>
                <div className="w-1/2 pl-8">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">第四阶段：实际应用</h3>
                  <p className="text-gray-600">将数据分析技术应用于实际业务场景，解决真实问题</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Code Editor and AI Assistant */}
      {selectedModule && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">在线代码练习</h2>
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
              </div>
              
              {/* AI Assistant */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-md overflow-hidden h-full">
                  <div className="bg-indigo-600 text-white p-4">
                    <h3 className="text-lg font-medium">AI陪练</h3>
                  </div>
                  <div className="h-96 p-4 overflow-auto">
                    {chatMessages.length === 0 ? (
                      <div className="text-center text-gray-500 py-8">
                        <p>有问题随时问我，我会帮你解决数据分析相关的疑问</p>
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
                    <div className="mt-2 text-xs text-gray-500">
                      示例问题：如何使用NumPy创建数组？代码报错怎么办？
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

export default Technology