import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

// AI实训知识点详细数据
const aiTrainingKnowledgePointData: Record<string, {
  id: string;
  title: string;
  description: string;
  content: string[];
  exercises: Array<{
    id: string;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }>;
}> = {
  'task-1-knowledge': {
    id: 'task-1-knowledge',
    title: '销售数据分析基础',
    description: '掌握销售数据分析的基本方法和技巧',
    content: [
      '销售数据分析是对企业销售数据进行收集、整理、分析和可视化的过程，旨在发现销售趋势、识别销售机会和优化销售策略。',
      '销售数据分析的主要指标包括：销售额、销售量、客单价、毛利率、销售增长率等。',
      '常用的销售数据分析方法包括：时间序列分析、地区分析、产品分析、客户分析等。',
      '使用Python进行销售数据分析时，常用的库包括：Pandas用于数据处理，Matplotlib和Seaborn用于数据可视化。',
      '销售数据分析的结果可以帮助企业制定更有效的销售策略，提高销售业绩和市场竞争力。'
    ],
    exercises: [
      {
        id: 'ex-task-1-1',
        question: '以下哪项不属于销售数据分析的主要指标？',
        options: [
          '销售额',
          '销售量',
          '客单价',
          '员工人数'
        ],
        correctAnswer: 3,
        explanation: '员工人数不属于销售数据分析的主要指标，销售数据分析的主要指标包括销售额、销售量、客单价、毛利率、销售增长率等。'
      },
      {
        id: 'ex-task-1-2',
        question: '使用Python进行销售数据分析时，常用的库不包括以下哪项？',
        options: [
          'Pandas',
          'Matplotlib',
          'Seaborn',
          'TensorFlow'
        ],
        correctAnswer: 3,
        explanation: 'TensorFlow主要用于深度学习，不属于销售数据分析的常用库。销售数据分析的常用Python库包括Pandas、Matplotlib和Seaborn。'
      }
    ]
  },
  'task-2-knowledge': {
    id: 'task-2-knowledge',
    title: '客户行为分析',
    description: '掌握客户行为分析的基本方法和应用',
    content: [
      '客户行为分析是对客户的购买行为、偏好、需求等数据进行分析，以了解客户特征和行为模式的过程。',
      '客户行为分析的主要指标包括：购买频率、购买金额、客单价、复购率、客户生命周期价值等。',
      '常用的客户行为分析方法包括：RFM分析、客户分群、客户画像构建、客户生命周期分析等。',
      'RFM分析通过最近购买时间（Recency）、购买频率（Frequency）、购买金额（Monetary）三个维度对客户进行分析，是客户行为分析的重要方法。',
      '客户行为分析的结果可以帮助企业制定个性化的营销策略，提高客户满意度和忠诚度，增加客户价值。'
    ],
    exercises: [
      {
        id: 'ex-task-2-1',
        question: 'RFM分析的三个维度不包括以下哪项？',
        options: [
          '最近购买时间（Recency）',
          '购买频率（Frequency）',
          '购买金额（Monetary）',
          '客户年龄（Age）'
        ],
        correctAnswer: 3,
        explanation: 'RFM分析的三个维度是最近购买时间（Recency）、购买频率（Frequency）、购买金额（Monetary），不包括客户年龄（Age）。'
      },
      {
        id: 'ex-task-2-2',
        question: '以下哪项不属于客户行为分析的主要指标？',
        options: [
          '购买频率',
          '购买金额',
          '客单价',
          '库存周转率'
        ],
        correctAnswer: 3,
        explanation: '库存周转率不属于客户行为分析的主要指标，属于库存管理的指标。客户行为分析的主要指标包括购买频率、购买金额、客单价、复购率、客户生命周期价值等。'
      }
    ]
  },
  'task-3-knowledge': {
    id: 'task-3-knowledge',
    title: '预测分析基础',
    description: '掌握预测分析的基本方法和应用',
    content: [
      '预测分析是使用历史数据和统计方法来预测未来结果的过程，在销售、财务、市场等领域有广泛应用。',
      '常用的预测分析方法包括：线性回归、时间序列分析、机器学习算法等。',
      '线性回归是一种基本的预测分析方法，用于预测一个因变量与一个或多个自变量之间的关系。',
      '时间序列分析是用于分析和预测时间序列数据的方法，包括趋势分析、季节性分析、ARIMA模型等。',
      '预测分析的步骤包括：数据收集、数据预处理、特征工程、模型选择与训练、模型评估、预测结果分析等。'
    ],
    exercises: [
      {
        id: 'ex-task-3-1',
        question: '以下哪项不属于常用的预测分析方法？',
        options: [
          '线性回归',
          '时间序列分析',
          '机器学习算法',
          '聚类分析'
        ],
        correctAnswer: 3,
        explanation: '聚类分析属于无监督学习，主要用于数据分组，不属于预测分析方法。常用的预测分析方法包括线性回归、时间序列分析、机器学习算法等。'
      },
      {
        id: 'ex-task-3-2',
        question: '预测分析的步骤不包括以下哪项？',
        options: [
          '数据收集',
          '数据预处理',
          '特征工程',
          '数据存储'
        ],
        correctAnswer: 3,
        explanation: '数据存储不属于预测分析的步骤，预测分析的步骤包括数据收集、数据预处理、特征工程、模型选择与训练、模型评估、预测结果分析等。'
      }
    ]
  },
  'task-4-knowledge': {
    id: 'task-4-knowledge',
    title: '文本情感分析',
    description: '掌握文本情感分析的基本方法和应用',
    content: [
      '文本情感分析是对文本内容进行分析，识别和提取其中的情感倾向（如正面、负面、中性）的过程。',
      '文本情感分析的主要步骤包括：文本预处理、特征提取、模型训练、情感分类等。',
      '常用的文本预处理方法包括：分词、去停用词、词干提取、词形还原等。',
      '常用的特征提取方法包括：词袋模型、TF-IDF、Word2Vec等。',
      '常用的情感分析模型包括：朴素贝叶斯、支持向量机、深度学习模型（如LSTM、BERT）等。',
      '文本情感分析在客户评论分析、社交媒体分析、品牌声誉管理等领域有广泛应用。'
    ],
    exercises: [
      {
        id: 'ex-task-4-1',
        question: '以下哪项不属于文本预处理方法？',
        options: [
          '分词',
          '去停用词',
          '词干提取',
          'TF-IDF'
        ],
        correctAnswer: 3,
        explanation: 'TF-IDF属于特征提取方法，不属于文本预处理方法。文本预处理方法包括分词、去停用词、词干提取、词形还原等。'
      },
      {
        id: 'ex-task-4-2',
        question: '文本情感分析的主要应用场景不包括以下哪项？',
        options: [
          '客户评论分析',
          '社交媒体分析',
          '品牌声誉管理',
          '销售预测'
        ],
        correctAnswer: 3,
        explanation: '销售预测不属于文本情感分析的主要应用场景，文本情感分析的主要应用场景包括客户评论分析、社交媒体分析、品牌声誉管理等。'
      }
    ]
  },
  'task-5-knowledge': {
    id: 'task-5-knowledge',
    title: '图像分类基础',
    description: '掌握图像分类的基本方法和应用',
    content: [
      '图像分类是计算机视觉的基本任务，旨在将图像分类到预定义的类别中。',
      '图像分类的主要步骤包括：数据收集与预处理、特征提取、模型训练、模型评估等。',
      '传统的图像分类方法包括：SIFT、HOG等特征提取方法，结合SVM等分类器。',
      '现代的图像分类方法主要基于深度学习，特别是卷积神经网络（CNN），如AlexNet、VGG、ResNet等。',
      '卷积神经网络（CNN）通过卷积层、池化层、全连接层等结构自动提取图像特征，在图像分类任务中取得了优异的性能。',
      '图像分类在人脸识别、物体识别、医疗影像分析等领域有广泛应用。'
    ],
    exercises: [
      {
        id: 'ex-task-5-1',
        question: '以下哪项不属于卷积神经网络（CNN）的主要组成部分？',
        options: [
          '卷积层',
          '池化层',
          '全连接层',
          '循环层'
        ],
        correctAnswer: 3,
        explanation: '循环层不属于卷积神经网络（CNN）的主要组成部分，属于循环神经网络（RNN）的组成部分。CNN的主要组成部分包括卷积层、池化层、全连接层等。'
      },
      {
        id: 'ex-task-5-2',
        question: '图像分类的主要应用场景不包括以下哪项？',
        options: [
          '人脸识别',
          '物体识别',
          '医疗影像分析',
          '文本翻译'
        ],
        correctAnswer: 3,
        explanation: '文本翻译不属于图像分类的主要应用场景，属于自然语言处理的应用场景。图像分类的主要应用场景包括人脸识别、物体识别、医疗影像分析等。'
      }
    ]
  },
  'task-6-knowledge': {
    id: 'task-6-knowledge',
    title: '异常检测',
    description: '掌握异常检测的基本方法和应用',
    content: [
      '异常检测是识别数据中与正常模式显著不同的异常值或异常模式的过程。',
      '常用的异常检测方法包括：统计方法、机器学习方法、深度学习方法等。',
      '统计方法包括：Z-score、IQR（四分位距）、正态分布假设等。',
      '机器学习方法包括：孤立森林（Isolation Forest）、局部异常因子（Local Outlier Factor）、One-Class SVM等。',
      '异常检测在金融欺诈检测、网络安全、设备故障检测、质量控制等领域有广泛应用。',
      '异常检测的挑战包括：异常定义的模糊性、数据不平衡、实时性要求等。'
    ],
    exercises: [
      {
        id: 'ex-task-6-1',
        question: '以下哪项不属于异常检测的常用方法？',
        options: [
          'Z-score',
          '孤立森林（Isolation Forest）',
          '局部异常因子（Local Outlier Factor）',
          '线性回归'
        ],
        correctAnswer: 3,
        explanation: '线性回归不属于异常检测的常用方法，属于预测分析方法。异常检测的常用方法包括Z-score、孤立森林、局部异常因子等。'
      },
      {
        id: 'ex-task-6-2',
        question: '异常检测的主要应用场景不包括以下哪项？',
        options: [
          '金融欺诈检测',
          '网络安全',
          '设备故障检测',
          '客户分群'
        ],
        correctAnswer: 3,
        explanation: '客户分群不属于异常检测的主要应用场景，属于客户分析的应用场景。异常检测的主要应用场景包括金融欺诈检测、网络安全、设备故障检测、质量控制等。'
      }
    ]
  },
  'task-7-knowledge': {
    id: 'task-7-knowledge',
    title: '推荐系统基础',
    description: '掌握推荐系统的基本方法和应用',
    content: [
      '推荐系统是一种信息过滤系统，旨在根据用户的历史行为和偏好，向用户推荐相关的物品（如商品、电影、音乐等）。',
      '推荐系统的主要类型包括：协同过滤、基于内容的推荐、混合推荐等。',
      '协同过滤包括：基于用户的协同过滤（User-based CF）和基于物品的协同过滤（Item-based CF）。',
      '基于内容的推荐是根据物品的特征和用户的偏好进行推荐。',
      '推荐系统的评估指标包括：准确率、召回率、F1值、均方根误差（RMSE）、平均绝对误差（MAE）等。',
      '推荐系统在电商平台、视频网站、音乐平台、新闻网站等领域有广泛应用。'
    ],
    exercises: [
      {
        id: 'ex-task-7-1',
        question: '协同过滤的主要类型不包括以下哪项？',
        options: [
          '基于用户的协同过滤',
          '基于物品的协同过滤',
          '基于内容的协同过滤',
          '混合协同过滤'
        ],
        correctAnswer: 2,
        explanation: '基于内容的推荐不属于协同过滤的类型，是一种独立的推荐方法。协同过滤的主要类型包括基于用户的协同过滤和基于物品的协同过滤。'
      },
      {
        id: 'ex-task-7-2',
        question: '推荐系统的评估指标不包括以下哪项？',
        options: [
          '准确率',
          '召回率',
          'F1值',
          'Z-score'
        ],
        correctAnswer: 3,
        explanation: 'Z-score不属于推荐系统的评估指标，属于异常检测的统计方法。推荐系统的评估指标包括准确率、召回率、F1值、均方根误差（RMSE）、平均绝对误差（MAE）等。'
      }
    ]
  },
  'task-8-knowledge': {
    id: 'task-8-knowledge',
    title: '时间序列分析',
    description: '掌握时间序列分析的基本方法和应用',
    content: [
      '时间序列分析是对按时间顺序排列的数据进行分析，以发现其内在规律和预测未来趋势的过程。',
      '时间序列的组成部分包括：趋势（Trend）、季节性（Seasonality）、周期性（Cyclicity）、随机波动（Irregularity）等。',
      '常用的时间序列分析方法包括：移动平均（MA）、自回归（AR）、自回归移动平均（ARMA）、自回归综合移动平均（ARIMA）等。',
      '时间序列预测的步骤包括：数据预处理、平稳性检验、模型选择、模型拟合、模型评估、预测等。',
      '时间序列分析在金融市场分析、销售预测、库存管理、气象预测等领域有广泛应用。'
    ],
    exercises: [
      {
        id: 'ex-task-8-1',
        question: '时间序列的组成部分不包括以下哪项？',
        options: [
          '趋势（Trend）',
          '季节性（Seasonality）',
          '周期性（Cyclicity）',
          '相关性（Correlation）'
        ],
        correctAnswer: 3,
        explanation: '相关性（Correlation）不属于时间序列的组成部分，是描述变量之间关系的统计指标。时间序列的组成部分包括趋势、季节性、周期性、随机波动等。'
      },
      {
        id: 'ex-task-8-2',
        question: '以下哪项不属于常用的时间序列分析方法？',
        options: [
          '移动平均（MA）',
          '自回归（AR）',
          '自回归移动平均（ARMA）',
          '线性回归'
        ],
        correctAnswer: 3,
        explanation: '线性回归不属于时间序列分析的专用方法，是一种通用的预测方法。常用的时间序列分析方法包括移动平均、自回归、自回归移动平均等。'
      }
    ]
  },
  'task-9-knowledge': {
    id: 'task-9-knowledge',
    title: '强化学习基础',
    description: '掌握强化学习的基本方法和应用',
    content: [
      '强化学习是机器学习的一个分支，研究智能体如何在环境中通过与环境的交互来学习最优行为策略。',
      '强化学习的基本要素包括：智能体（Agent）、环境（Environment）、状态（State）、动作（Action）、奖励（Reward）等。',
      '常用的强化学习算法包括：Q-learning、SARSA、深度Q网络（DQN）、策略梯度（Policy Gradient）等。',
      'Q-learning是一种基于价值的强化学习算法，通过学习状态-动作价值函数来指导智能体的行为。',
      '强化学习在游戏AI、机器人控制、推荐系统、资源调度等领域有广泛应用。',
      '强化学习的挑战包括：探索与利用的平衡、奖励稀疏性、状态空间爆炸等。'
    ],
    exercises: [
      {
        id: 'ex-task-9-1',
        question: '强化学习的基本要素不包括以下哪项？',
        options: [
          '智能体（Agent）',
          '环境（Environment）',
          '状态（State）',
          '标签（Label）'
        ],
        correctAnswer: 3,
        explanation: '标签（Label）不属于强化学习的基本要素，属于监督学习的要素。强化学习的基本要素包括智能体、环境、状态、动作、奖励等。'
      },
      {
        id: 'ex-task-9-2',
        question: '以下哪项不属于常用的强化学习算法？',
        options: [
          'Q-learning',
          'SARSA',
          '深度Q网络（DQN）',
          'K-means'
        ],
        correctAnswer: 3,
        explanation: 'K-means不属于强化学习算法，属于聚类算法。常用的强化学习算法包括Q-learning、SARSA、深度Q网络（DQN）、策略梯度等。'
      }
    ]
  },
  'task-10-knowledge': {
    id: 'task-10-knowledge',
    title: '生成式AI应用',
    description: '掌握生成式AI的基本原理和应用',
    content: [
      '生成式AI是一种能够生成新内容（如文本、图像、音频等）的人工智能技术，基于深度学习模型，特别是生成对抗网络（GAN）和Transformer模型。',
      '生成式AI的主要类型包括：文本生成（如GPT系列）、图像生成（如DALL·E、MidJourney）、音频生成、视频生成等。',
      '提示词工程（Prompt Engineering）是使用生成式AI的关键技能，通过设计有效的提示词来引导模型生成高质量的内容。',
      '生成式AI的应用场景包括：内容创作、代码生成、数据分析辅助、客户服务、教育等。',
      '使用生成式AI时需要注意的问题包括：内容准确性、版权问题、伦理问题、偏见和歧视等。',
      '生成式AI的发展趋势包括：多模态生成、个性化生成、实时生成、低资源语言支持等。'
    ],
    exercises: [
      {
        id: 'ex-task-10-1',
        question: '以下哪项不属于生成式AI的主要类型？',
        options: [
          '文本生成',
          '图像生成',
          '音频生成',
          '分类预测'
        ],
        correctAnswer: 3,
        explanation: '分类预测不属于生成式AI的主要类型，属于判别式AI的任务。生成式AI的主要类型包括文本生成、图像生成、音频生成、视频生成等。'
      },
      {
        id: 'ex-task-10-2',
        question: '使用生成式AI时需要注意的问题不包括以下哪项？',
        options: [
          '内容准确性',
          '版权问题',
          '伦理问题',
          '模型大小'
        ],
        correctAnswer: 3,
        explanation: '模型大小不属于使用生成式AI时需要注意的主要问题，使用生成式AI时需要注意的问题包括内容准确性、版权问题、伦理问题、偏见和歧视等。'
      }
    ]
  }
}

const AITrainingKnowledgePointDetail = () => {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuthStore()
  
  // 获取知识点数据
  const knowledgePoint = aiTrainingKnowledgePointData[id || ''] || aiTrainingKnowledgePointData['task-1-knowledge']
  
  // 练习状态
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)

  // 处理答案选择
  const handleAnswerSelect = (exerciseId: string, answerIndex: number) => {
    setAnswers(prev => ({ ...prev, [exerciseId]: answerIndex }))
  }

  // 提交答案
  const handleSubmit = () => {
    let correctCount = 0
    knowledgePoint.exercises.forEach(exercise => {
      if (answers[exercise.id] === exercise.correctAnswer) {
        correctCount++
      }
    })
    setScore(correctCount)
    setShowResults(true)
  }

  // 重置练习
  const handleReset = () => {
    setAnswers({})
    setShowResults(false)
    setScore(0)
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

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center space-x-2 text-gray-600">
          <Link to="/ai-training" className="text-indigo-600 hover:underline">AI实训</Link>
          <span>›</span>
          <span className="text-gray-800 font-medium">{knowledgePoint.title}</span>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Knowledge Point Content */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{knowledgePoint.title}</h1>
          <p className="text-gray-600 mb-8">{knowledgePoint.description}</p>
          
          <div className="space-y-6">
            {knowledgePoint.content.map((paragraph, index) => (
              <div key={index} className="p-6 bg-indigo-50 rounded-lg">
                <p className="text-gray-800 leading-relaxed">{paragraph}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Exercises */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">练习题</h2>
          
          {showResults ? (
            <div>
              <div className="mb-6 p-6 bg-green-50 rounded-lg text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-2">练习结果</h3>
                <p className="text-2xl font-bold text-indigo-600 mb-2">
                  {score} / {knowledgePoint.exercises.length} 正确
                </p>
                <p className="text-gray-600">
                  得分: {Math.round((score / knowledgePoint.exercises.length) * 100)}%
                </p>
              </div>
              
              <div className="space-y-8">
                {knowledgePoint.exercises.map((exercise, index) => {
                  const userAnswer = answers[exercise.id]
                  const isCorrect = userAnswer === exercise.correctAnswer
                  
                  return (
                    <div key={exercise.id} className="p-6 rounded-lg border-2">
                      <div className="flex items-start mb-4">
                        <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-4 font-bold text-indigo-600">
                          {index + 1}
                        </span>
                        <div className="flex-1">
                          <p className="text-gray-800 font-medium">{exercise.question}</p>
                        </div>
                        <div className="flex-shrink-0 ml-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {isCorrect ? '正确' : '错误'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="ml-12 space-y-3">
                        {exercise.options.map((option, optIndex) => (
                          <div key={optIndex} className="flex items-center p-3 rounded-lg border">
                            <div className="w-6 h-6 border-2 rounded-full flex items-center justify-center mr-3">
                              {userAnswer === optIndex && (
                                <div className={`w-3 h-3 rounded-full ${
                                  isCorrect ? 'bg-green-600' : 'bg-red-600'
                                }`}></div>
                              )}
                              {optIndex === exercise.correctAnswer && userAnswer !== optIndex && (
                                <div className="w-3 h-3 rounded-full bg-green-600"></div>
                              )}
                            </div>
                            <span className={`text-gray-800 ${
                              optIndex === exercise.correctAnswer ? 'font-medium text-green-800' : ''
                            }`}>
                              {String.fromCharCode(65 + optIndex)}. {option}
                            </span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="ml-12 mt-4 p-4 bg-yellow-50 rounded-lg">
                        <p className="text-gray-800"><span className="font-bold">解析：</span>{exercise.explanation}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              <div className="mt-8 flex justify-center">
                <button
                  onClick={handleReset}
                  className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  重新练习
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="space-y-8">
                {knowledgePoint.exercises.map((exercise, index) => (
                  <div key={exercise.id} className="p-6 rounded-lg border">
                    <div className="flex items-start mb-4">
                      <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-4 font-bold text-indigo-600">
                        {index + 1}
                      </span>
                      <p className="text-gray-800 font-medium">{exercise.question}</p>
                    </div>
                    
                    <div className="ml-12 space-y-3">
                      {exercise.options.map((option, optIndex) => (
                        <button
                          key={optIndex}
                          onClick={() => handleAnswerSelect(exercise.id, optIndex)}
                          className={`w-full text-left p-3 rounded-lg border-2 transition-colors ${
                            answers[exercise.id] === optIndex
                              ? 'border-indigo-600 bg-indigo-50'
                              : 'border-gray-200 hover:border-indigo-300'
                          }`}
                        >
                          <div className="flex items-center">
                            <div className={`w-6 h-6 border-2 rounded-full flex items-center justify-center mr-3 ${
                              answers[exercise.id] === optIndex ? 'border-indigo-600' : 'border-gray-300'
                            }`}>
                              {answers[exercise.id] === optIndex && (
                                <div className="w-3 h-3 rounded-full bg-indigo-600"></div>
                              )}
                            </div>
                            <span className="text-gray-800">{String.fromCharCode(65 + optIndex)}. {option}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 flex justify-center">
                <button
                  onClick={handleSubmit}
                  disabled={Object.keys(answers).length < knowledgePoint.exercises.length}
                  className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  提交答案
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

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

export default AITrainingKnowledgePointDetail