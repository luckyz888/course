import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

// 课程知识点详细数据
const courseKnowledgePointData: Record<string, {
  id: string;
  courseId: string;
  courseTitle: string;
  lessonId: number;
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
  // 课程1 - Python编程基础与数据分析入门
  '1-1': {
    id: '1-1',
    courseId: '1',
    courseTitle: 'Python编程基础与数据分析入门',
    lessonId: 1,
    title: 'Python基础语法',
    description: '学习Python的基本语法，包括变量、数据类型、运算符等核心概念，为后续的数据分析学习打下基础。',
    content: [
      '变量是存储数据的容器，可以在程序运行过程中改变其值。Python中的变量不需要声明类型，可以直接赋值使用。',
      'Python支持多种数据类型，包括数值型（整数、浮点数、复数）、字符串、布尔值、列表、字典、元组、集合等。',
      '运算符用于执行数学运算或逻辑运算，包括算术运算符、比较运算符、逻辑运算符、赋值运算符、位运算符等。',
      '基本输入输出函数：input()用于接收用户输入，print()用于输出信息。',
      '良好的编程习惯：使用有意义的变量名，适当添加注释，保持代码整洁。'
    ],
    exercises: [
      {
        id: 'ex1-1',
        question: '以下哪个是Python中正确的变量命名？',
        options: ['123abc', 'my-variable', 'myVariable', 'class'],
        correctAnswer: 2,
        explanation: 'Python变量名不能以数字开头，不能使用连字符，不能使用保留关键字。'
      },
      {
        id: 'ex1-2',
        question: 'Python中的字符串使用什么符号表示？',
        options: ['单引号', '双引号', '单引号或双引号', '大括号'],
        correctAnswer: 2,
        explanation: 'Python中的字符串可以使用单引号或双引号表示，两者在大部分情况下是等价的。'
      }
    ]
  },
  '1-2': {
    id: '1-2',
    courseId: '1',
    courseTitle: 'Python编程基础与数据分析入门',
    lessonId: 2,
    title: '控制流',
    description: '学习Python的条件语句和循环语句，掌握程序流程控制的基本方法。',
    content: [
      '条件语句使用if、elif和else关键字，根据条件判断执行不同的代码块。',
      'Python使用缩进表示代码块，而不是大括号，这使得代码更加整洁。',
      '循环语句包括for循环和while循环，用于重复执行代码块。',
      'break语句用于跳出循环，continue语句用于跳过当前循环的剩余部分，进入下一次循环。',
      'range()函数用于生成数字序列，配合for循环使用非常方便。'
    ],
    exercises: [
      {
        id: 'ex1-3',
        question: '在Python中，如何表示代码块的开始和结束？',
        options: ['使用大括号{}', '使用缩进', '使用分号;', '使用圆括号()'],
        correctAnswer: 1,
        explanation: 'Python使用缩进来表示代码块，而不是像其他语言那样使用大括号。'
      },
      {
        id: 'ex1-4',
        question: '以下哪个不是Python的循环语句？',
        options: ['for', 'while', 'do-while', '以上都是'],
        correctAnswer: 2,
        explanation: 'Python没有do-while循环，只有for和while两种循环语句。'
      }
    ]
  },
  '1-3': {
    id: '1-3',
    courseId: '1',
    courseTitle: 'Python编程基础与数据分析入门',
    lessonId: 3,
    title: '函数与模块',
    description: '学习如何定义和使用函数，以及如何导入和使用Python模块。',
    content: [
      '函数是组织好的、可重复使用的代码块，用于实现特定功能。使用def关键字定义函数。',
      '函数可以接受参数，包括位置参数、关键字参数、默认参数、可变参数等。',
      '函数可以使用return语句返回值，不使用return或return后没有表达式时返回None。',
      '模块是一个包含Python代码的文件，可以包含函数、类、变量等。使用import语句导入模块。',
      'Python标准库提供了丰富的模块，如math、random、datetime等，可以直接使用。'
    ],
    exercises: [
      {
        id: 'ex1-5',
        question: 'Python中使用什么关键字定义函数？',
        options: ['function', 'def', 'func', 'define'],
        correctAnswer: 1,
        explanation: 'Python使用def关键字来定义函数。'
      },
      {
        id: 'ex1-6',
        question: '以下哪个是导入Python模块的正确方式？',
        options: ['include math', 'import math', 'load math', 'using math'],
        correctAnswer: 1,
        explanation: 'Python使用import语句导入模块。'
      }
    ]
  },
  '1-4': {
    id: '1-4',
    courseId: '1',
    courseTitle: 'Python编程基础与数据分析入门',
    lessonId: 4,
    title: '数据结构',
    description: '学习Python的主要数据结构：列表、字典、元组，掌握它们的基本操作和应用场景。',
    content: [
      '列表是有序的可变序列，可以包含不同类型的元素。使用方括号[]表示。',
      '列表常用操作：索引访问、切片、添加元素、删除元素、排序等。',
      '字典是无序的键值对集合，使用花括号{}表示。键必须是唯一的且不可变的。',
      '字典常用操作：通过键访问值、添加键值对、删除键值对、遍历键或值。',
      '元组是有序的不可变序列，使用圆括号()表示，一旦创建就不能修改。'
    ],
    exercises: [
      {
        id: 'ex1-7',
        question: 'Python中使用什么符号表示列表？',
        options: ['[]', '{}', '()', '<>'],
        correctAnswer: 0,
        explanation: 'Python使用方括号[]表示列表。'
      },
      {
        id: 'ex1-8',
        question: '字典中的键必须满足什么条件？',
        options: ['必须是字符串', '必须是数字', '必须是唯一的且不可变的', '没有限制'],
        correctAnswer: 2,
        explanation: '字典的键必须是唯一的且不可变的（如字符串、数字、元组）。'
      }
    ]
  },
  '1-5': {
    id: '1-5',
    courseId: '1',
    courseTitle: 'Python编程基础与数据分析入门',
    lessonId: 5,
    title: '文件操作',
    description: '学习如何读写文件，以及如何处理异常情况。',
    content: [
      '使用open()函数打开文件，可以指定打开模式（读、写、追加等）。',
      '文件操作后要记得关闭文件，或者使用with语句自动处理文件关闭。',
      '可以使用read()、readline()、readlines()方法读取文件内容，使用write()、writelines()方法写入内容。',
      '异常处理使用try-except语句，可以捕获和处理运行时错误，增强程序的健壮性。',
      '常见的异常类型：IOError、ValueError、TypeError、IndexError、KeyError等。'
    ],
    exercises: [
      {
        id: 'ex1-9',
        question: 'Python中用于处理异常的语句是什么？',
        options: ['try-catch', 'try-except', 'catch-except', 'error-handle'],
        correctAnswer: 1,
        explanation: 'Python使用try-except语句来处理异常。'
      },
      {
        id: 'ex1-10',
        question: '打开文件后，最好的实践是？',
        options: ['直接操作，无需关闭', '记得手动关闭文件', '使用with语句自动管理', '以上都一样'],
        correctAnswer: 2,
        explanation: '使用with语句打开文件可以确保文件自动关闭，是最佳实践。'
      }
    ]
  },
  '1-6': {
    id: '1-6',
    courseId: '1',
    courseTitle: 'Python编程基础与数据分析入门',
    lessonId: 6,
    title: '数据分析基础 - NumPy',
    description: '学习NumPy库的基本使用，掌握数组操作和数值计算的基本方法。',
    content: [
      'NumPy是Python数值计算的核心库，提供高效的数组操作和数学函数。',
      'NumPy的核心数据结构是ndarray（多维数组），所有元素必须是同一类型。',
      '创建数组的方法：np.array()、np.zeros()、np.ones()、np.random.rand()等。',
      '数组的基本操作：索引、切片、形状变换、拼接、分割等。',
      'NumPy支持向量化运算，可以对整个数组进行数学运算，避免使用Python循环。'
    ],
    exercises: [
      {
        id: 'ex1-11',
        question: 'NumPy的核心数据结构是什么？',
        options: ['list', 'array', 'ndarray', 'dataframe'],
        correctAnswer: 2,
        explanation: 'NumPy的核心数据结构是ndarray（多维数组）。'
      },
      {
        id: 'ex1-12',
        question: 'NumPy数组的特点是？',
        options: ['元素可以是不同类型', '所有元素必须是同一类型', '只能是一维的', '以上都不是'],
        correctAnswer: 1,
        explanation: 'NumPy数组要求所有元素必须是同一类型，这样才能进行高效的数值计算。'
      }
    ]
  },
  '1-7': {
    id: '1-7',
    courseId: '1',
    courseTitle: 'Python编程基础与数据分析入门',
    lessonId: 7,
    title: 'Pandas入门',
    description: '学习Pandas库的基本使用，掌握数据框操作和数据处理的基本方法。',
    content: [
      'Pandas是Python中强大的数据处理和分析库，提供Series和DataFrame两种核心数据结构。',
      'Series是一维标签化数组，可以保存不同类型的数据。',
      'DataFrame是二维标签化数据结构，类似于Excel表格或数据库表。',
      'DataFrame常用操作：读取数据、选择列、过滤行、排序、分组聚合等。',
      'Pandas可以读取多种格式的数据，包括CSV、Excel、JSON等。'
    ],
    exercises: [
      {
        id: 'ex1-13',
        question: 'Pandas的两种核心数据结构是？',
        options: ['List和Array', 'Series和DataFrame', 'Vector和Matrix', 'Table和Sheet'],
        correctAnswer: 1,
        explanation: 'Pandas提供了Series和DataFrame两种核心数据结构。'
      },
      {
        id: 'ex1-14',
        question: 'DataFrame类似于什么数据结构？',
        options: ['Excel表格', 'Python字典', 'NumPy数组', 'JSON对象'],
        correctAnswer: 0,
        explanation: 'DataFrame类似于Excel表格或数据库表，具有行和列的标签。'
      }
    ]
  },
  '1-8': {
    id: '1-8',
    courseId: '1',
    courseTitle: 'Python编程基础与数据分析入门',
    lessonId: 8,
    title: '数据可视化 - Matplotlib',
    description: '学习Matplotlib库的基本使用，掌握创建数据可视化图表的基本方法。',
    content: [
      'Matplotlib是Python中最基础的数据可视化库，提供了类似MATLAB的绘图接口。',
      'plt.plot()用于绘制折线图，plt.bar()用于绘制柱状图，plt.scatter()用于绘制散点图。',
      '可以添加标题、坐标轴标签、图例、网格等元素来美化图表。',
      '使用plt.savefig()保存图表，plt.show()显示图表。',
      'Matplotlib的基本步骤：创建画布、添加子图、绘制图形、添加元素、显示图形。'
    ],
    exercises: [
      {
        id: 'ex1-15',
        question: '在Matplotlib中，绘制折线图使用什么函数？',
        options: ['plt.plot()', 'plt.bar()', 'plt.scatter()', 'plt.line()'],
        correctAnswer: 0,
        explanation: 'Matplotlib使用plt.plot()函数绘制折线图。'
      },
      {
        id: 'ex1-16',
        question: '显示图表使用什么函数？',
        options: ['plt.display()', 'plt.show()', 'plt.print()', 'plt.draw()'],
        correctAnswer: 1,
        explanation: 'Matplotlib使用plt.show()函数显示图表。'
      }
    ]
  },
  // 课程5 - 数据分析技术知识点
  '5-1': {
    id: '5-1',
    courseId: '5',
    courseTitle: '数据分析技术',
    lessonId: 1,
    title: '课程介绍与数据分析概述',
    description: '了解课程基本信息和数据分析的基本概念、流程和应用领域，为课程学习打下基础。',
    content: [
      '数据分析是指用适当的统计分析方法对收集来的大量数据进行分析，将它们加以汇总和理解并消化，以求最大化地开发数据的功能，发挥数据的作用。',
      '数据分析的基本流程包括：问题定义、数据收集、数据预处理、数据分析、数据可视化、报告撰写等环节。',
      '数据分析在各个领域都有广泛应用，包括金融、零售、医疗、制造、交通等。',
      '数据分析可以帮助企业做出更明智的决策，提高运营效率，降低风险，发现新的商机。',
      '数据分析的发展趋势：大数据、人工智能、云计算、自动化、实时分析等。'
    ],
    exercises: [
      {
        id: 'ex5-1',
        question: '数据分析的主要目的是什么？',
        options: ['收集更多数据', '存储数据', '从数据中提取有用信息', '处理数据'],
        correctAnswer: 2,
        explanation: '数据分析的主要目的是从数据中提取有用信息，帮助做出更好的决策。'
      },
      {
        id: 'ex5-2',
        question: '以下哪个不是数据分析的基本流程？',
        options: ['问题定义', '数据收集', '数据购买', '数据可视化'],
        correctAnswer: 2,
        explanation: '数据购买不是数据分析的基本流程，数据分析流程包括问题定义、数据收集、数据预处理、数据分析、数据可视化等。'
      }
    ]
  },
  '5-2': {
    id: '5-2',
    courseId: '5',
    courseTitle: '数据分析技术',
    lessonId: 2,
    title: '数据预处理技术',
    description: '学习数据清洗、数据转换、数据集成、数据规约等数据预处理技术，为后续分析打下良好基础。',
    content: [
      '数据预处理是数据分析中的重要环节，对数据质量和分析结果影响很大。',
      '数据清洗包括处理缺失值、异常值、重复值、错误值等问题。',
      '数据转换包括数据类型转换、标准化、归一化、离散化等操作。',
      '数据集成是将多个数据源合并成一个一致的数据存储的过程。',
      '数据规约是在保持数据完整性的前提下，减少数据量的方法，包括维度规约和数量规约。'
    ],
    exercises: [
      {
        id: 'ex5-3',
        question: '以下哪项不是数据清洗的内容？',
        options: ['处理缺失值', '处理异常值', '删除数据', '处理重复值'],
        correctAnswer: 2,
        explanation: '数据清洗包括处理缺失值、异常值、重复值、错误值等，不包括随意删除数据。'
      },
      {
        id: 'ex5-4',
        question: '数据预处理的主要目的是什么？',
        options: ['增加数据量', '提高数据质量', '让数据更复杂', '加快处理速度'],
        correctAnswer: 1,
        explanation: '数据预处理的主要目的是提高数据质量，为后续分析打下良好基础。'
      }
    ]
  },
  '5-3': {
    id: '5-3',
    courseId: '5',
    courseTitle: '数据分析技术',
    lessonId: 3,
    title: '描述性数据分析',
    description: '学习描述性数据分析的基本方法，包括数据分布、集中趋势、离散程度、相关性分析等。',
    content: [
      '描述性数据分析是对数据进行概括性描述，发现数据的基本特征和规律。',
      '集中趋势度量：均值、中位数、众数，它们反映数据的中心位置。',
      '离散程度度量：方差、标准差、极差、四分位距，它们反映数据的分散程度。',
      '分布形态：偏度、峰度，它们描述数据分布的形状特征。',
      '相关性分析：使用相关系数（如皮尔逊相关系数）衡量两个变量之间的线性关系强度。'
    ],
    exercises: [
      {
        id: 'ex5-5',
        question: '以下哪个不是集中趋势的度量？',
        options: ['均值', '中位数', '方差', '众数'],
        correctAnswer: 2,
        explanation: '方差是离散程度的度量，不是集中趋势的度量。'
      },
      {
        id: 'ex5-6',
        question: '如果数据中有异常值，使用哪种集中趋势度量更合适？',
        options: ['均值', '中位数', '众数', '三者都一样'],
        correctAnswer: 1,
        explanation: '中位数对异常值不敏感，因此在有异常值时，使用中位数更合适。'
      }
    ]
  },
  '5-4': {
    id: '5-4',
    courseId: '5',
    courseTitle: '数据分析技术',
    lessonId: 4,
    title: '推断性数据分析',
    description: '学习推断性数据分析的基本方法，包括假设检验、置信区间、方差分析等。',
    content: [
      '推断性数据分析是从样本数据推断总体特征的统计方法。',
      '假设检验：先对总体提出假设，然后通过样本数据判断假设是否成立。',
      '常见的假设检验：t检验、卡方检验、方差分析等。',
      '置信区间：用一个区间来估计总体参数，包含参数真实值的概率称为置信水平。',
      'P值：在原假设成立的前提下，观察到当前结果或更极端结果的概率。'
    ],
    exercises: [
      {
        id: 'ex5-7',
        question: 'P值越小表示什么？',
        options: ['结果越不显著', '结果越显著', '结果越准确', '结果越不准确'],
        correctAnswer: 1,
        explanation: 'P值越小，说明在原假设成立的情况下，观察到当前结果的概率越小，因此越有理由拒绝原假设，结果越显著。'
      },
      {
        id: 'ex5-8',
        question: '以下哪个不是常用的假设检验方法？',
        options: ['t检验', '卡方检验', '方差分析', '回归分析'],
        correctAnswer: 3,
        explanation: '回归分析是预测方法，不是假设检验方法。'
      }
    ]
  }
}

const CourseKnowledgePointDetail = () => {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>()
  const { user } = useAuthStore()
  
  // 获取知识点数据
  const knowledgePointId = `${courseId}-${lessonId}`
  const knowledgePoint = courseKnowledgePointData[knowledgePointId] || courseKnowledgePointData['1-1']
  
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
            <Link to="/courses" className="text-indigo-600 font-medium border-b-2 border-indigo-600">课程</Link>
            <Link to="/practice" className="text-gray-700 hover:text-indigo-600 font-medium">练习</Link>
            <Link to="/assessment" className="text-gray-700 hover:text-indigo-600 font-medium">测评</Link>
            <Link to="/technology" className="text-gray-700 hover:text-indigo-600 font-medium">数据分析技术</Link>
            <Link to="/ai-training" className="text-gray-700 hover:text-indigo-600 font-medium">AI实训</Link>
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
          <Link to="/courses" className="text-indigo-600 hover:underline">课程</Link>
          <span>›</span>
          <Link to={`/courses/${knowledgePoint.courseId}`} className="text-indigo-600 hover:underline">{knowledgePoint.courseTitle}</Link>
          <span>›</span>
          <span className="text-gray-800 font-medium">{knowledgePoint.title}</span>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Knowledge Point Content */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="mb-6">
            <span className="bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full">
              第{knowledgePoint.lessonId}讲
            </span>
          </div>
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
                        <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3 font-bold text-indigo-600">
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
                      <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3 font-bold text-indigo-600">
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

export default CourseKnowledgePointDetail
