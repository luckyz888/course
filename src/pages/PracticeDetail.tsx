import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
// import CodeEditor from '../components/CodeEditor'
import { getProjectById } from '../data/projects'
import { getQuestionsByProjectId } from '../data/practiceQuestions'
import { runPythonCode, generateDataset } from '../lib/pyodideService'
import { getProjectProgress, saveProjectProgress, getChatHistory, saveChatHistory, ChatMessage } from '../lib/storageService'
import { sendAiRequest } from '../lib/aiService'

const PracticeDetail = () => {
  const { id } = useParams<{ id: string }>()
  const project = getProjectById(id || '')
  
  // 状态管理
  const [code, setCode] = useState('')
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)
  const [datasetLoaded, setDatasetLoaded] = useState(false)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [aiInput, setAiInput] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [completed, setCompleted] = useState(false)
  // 选择题测试状态
  const [questions, setQuestions] = useState<any[]>([])
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)

  // 加载项目数据和进度
  useEffect(() => {
    if (project) {
      // 加载学习进度
      const progress = getProjectProgress(project.id)
      setCode(progress.code || getDefaultCode(project.id))
      setCompleted(progress.completed)
      
      // 加载聊天记录
      const history = getChatHistory(project.id)
      setChatMessages(history)
      
      // 加载选择题
      const projectQuestions = getQuestionsByProjectId(project.id)
      setQuestions(projectQuestions)
    }
  }, [project])

  // 获取默认代码
  const getDefaultCode = (projectId: string): string => {
    const defaultCodes: Record<string, string> = {
      'project-1': `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 查看销售数据
print("=== 销售数据基础分析 ===")

# 数据清洗和预处理
print("\n=== 数据清洗和预处理 ===")

# 分析销售趋势
print("\n=== 销售趋势分析 ===")

# 分析产品类别表现
print("\n=== 产品类别分析 ===")

# 创建销售数据可视化
print("\n=== 数据可视化 ===")
plt.figure(figsize=(10, 6))
plt.title('销售趋势')
plt.xlabel('日期')
plt.ylabel('销售额')
plt.show()
`,
      'project-2': `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 查看客户数据
print("=== 客户数据基础分析 ===")

# 分析客户年龄和性别分布
print("\n=== 客户人口统计分析 ===")

# 分析不同会员等级的消费情况
print("\n=== 会员等级分析 ===")

# 分析客户消费行为
print("\n=== 客户消费行为分析 ===")

# 创建客户画像可视化
print("\n=== 客户画像可视化 ===")
plt.figure(figsize=(10, 6))
plt.title('客户年龄分布')
plt.xlabel('年龄')
plt.ylabel('人数')
plt.show()
`,
      'project-3': `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 加载和预处理时间序列数据
print("=== 时间序列数据处理 ===")

# 分析销售趋势和季节性
print("\n=== 销售趋势分析 ===")

# 使用移动平均法进行预测
print("\n=== 销售预测 ===")

# 评估预测模型性能
print("\n=== 模型评估 ===")

# 创建预测结果可视化
print("\n=== 预测结果可视化 ===")
plt.figure(figsize=(12, 6))
plt.title('销售预测')
plt.xlabel('日期')
plt.ylabel('销售额')
plt.show()
`
    }
    return defaultCodes[projectId] || `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 编写您的代码
print("Hello, World!")
`
  }

  // 加载数据集
  const loadDataset = async () => {
    if (!project) return
    
    setLoading(true)
    setOutput('正在生成数据集...')
    
    try {
      const result = await generateDataset(project.datasetType)
      if (result.success) {
        setOutput(result.result)
        setDatasetLoaded(true)
      } else {
        setOutput(`错误: ${result.error}`)
      }
    } catch (error) {
      setOutput(`错误: ${error}`)
    } finally {
      setLoading(false)
    }
  }

  // 运行代码
  const handleRunCode = async () => {
    setLoading(true)
    setOutput('运行中...')
    
    try {
      const result = await runPythonCode(code)
      if (result.success) {
        setOutput(result.result)
      } else {
        setOutput(`错误: ${result.error}`)
      }
    } catch (error) {
      setOutput(`错误: ${error}`)
    } finally {
      setLoading(false)
    }
  }

  // 保存代码
  const handleSaveCode = () => {
    if (project) {
      saveProjectProgress(project.id, { code, completed })
      alert('代码已保存')
    }
  }

  // 标记完成
  const handleComplete = () => {
    if (project) {
      setCompleted(!completed)
      saveProjectProgress(project.id, { code, completed: !completed })
    }
  }

  // 发送AI请求
  const handleSendAiMessage = async () => {
    if (!aiInput.trim() || !project) return
    
    const newMessage: ChatMessage = {
      role: 'user',
      content: aiInput,
      timestamp: Date.now()
    }
    
    setChatMessages(prev => [...prev, newMessage])
    setAiInput('')
    setAiLoading(true)
    
    try {
      // 调用AI服务
      const response = await sendAiRequest([newMessage])
      
      const aiResponse: ChatMessage = {
        role: 'assistant',
        content: response as string,
        timestamp: Date.now()
      }
      
      setChatMessages(prev => [...prev, aiResponse])
      saveChatHistory(project.id, [...chatMessages, newMessage, aiResponse])
    } catch (error) {
      console.error('AI请求失败:', error)
      const errorResponse: ChatMessage = {
        role: 'assistant',
        content: '抱歉，AI服务暂时不可用，请稍后再试。',
        timestamp: Date.now()
      }
      setChatMessages(prev => [...prev, errorResponse])
    } finally {
      setAiLoading(false)
    }
  }
  
  // 处理答案选择
  const handleAnswerSelect = (questionId: string, answerIndex: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: answerIndex }))
  }
  
  // 提交答案
  const handleSubmitAnswers = () => {
    let correctCount = 0
    questions.forEach(question => {
      if (answers[question.id] === question.correctAnswer) {
        correctCount++
      }
    })
    setScore(correctCount)
    setShowResults(true)
  }
  
  // 重置练习
  const handleResetQuiz = () => {
    setAnswers({})
    setShowResults(false)
    setScore(0)
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">项目不存在</h1>
          <Link to="/practice" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
            返回项目列表
          </Link>
        </div>
      </div>
    )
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
            <Link to="/practice" className="text-indigo-600 font-medium border-b-2 border-indigo-600">项目实操</Link>
            <Link to="/assessment" className="text-gray-700 hover:text-indigo-600 font-medium">测评</Link>
            <Link to="/technology" className="text-gray-700 hover:text-indigo-600 font-medium">数据分析技术</Link>
            <Link to="/community" className="text-gray-700 hover:text-indigo-600 font-medium">成就系统</Link>
            
            <div className="flex items-center space-x-4">
              <Link to="/login" className="text-gray-700 hover:text-indigo-600 font-medium">登录</Link>
              <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                注册
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center space-x-2 text-gray-600">
          <Link to="/practice" className="text-indigo-600 hover:underline">项目实操</Link>
          <span>›</span>
          <span className="text-gray-800 font-medium">{project.title}</span>
        </div>
      </div>

      {/* Project Detail */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧：项目信息 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h1 className="text-2xl font-bold text-gray-800 mb-4">{project.title}</h1>
              <p className="text-gray-600 mb-6">{project.description}</p>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">项目目标</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    {project.objectives.map((objective, index) => (
                      <li key={index}>{objective}</li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-2">任务清单</h3>
                  <ul className="space-y-2">
                    {project.tasks.map((task, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-5 h-5 border border-gray-300 rounded mr-2 flex-shrink-0">
                          <div className="w-full h-full bg-green-600 rounded flex items-center justify-center">
                            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        </div>
                        <span className="text-gray-600">{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-gray-600">难度: {project.difficulty}/10</span>
                  <span className="text-gray-600">预计时间: {project.estimatedTime}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4">操作</h3>
              <div className="space-y-3">
                <button
                  onClick={loadDataset}
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {loading ? '加载中...' : '加载数据集'}
                </button>
                <button
                  onClick={handleSaveCode}
                  className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  保存代码
                </button>
                <button
                  onClick={handleComplete}
                  className={`w-full py-2 rounded-lg transition-colors ${completed ? 'bg-gray-400 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
                >
                  {completed ? '已完成' : '标记完成'}
                </button>
                <Link 
                  to="/practice" 
                  className="w-full block text-center bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  返回项目列表
                </Link>
              </div>
            </div>
          </div>
          
          {/* 右侧：代码编辑器和输出 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 代码编辑器 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">代码编辑器</h3>
                <button
                  onClick={handleRunCode}
                  disabled={loading}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {loading ? '运行中...' : '运行代码'}
                </button>
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-96 p-4 font-mono text-sm bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="编写Python代码..."
              />
            </div>
            
            {/* 输出区域 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4">运行结果</h3>
              <div className="bg-gray-100 rounded-lg p-4 h-64 overflow-auto font-mono text-sm">
                {output || '运行代码查看结果...'}
              </div>
            </div>
            
            {/* AI陪练 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4">AI陪练</h3>
              <div className="space-y-4">
                <div className="h-64 overflow-auto border border-gray-200 rounded-lg p-4 space-y-4">
                  {chatMessages.length === 0 ? (
                    <div className="text-gray-500 text-center py-8">
                      向AI教练提问，获取思路和建议
                    </div>
                  ) : (
                    chatMessages.map((message, index) => (
                      <div key={index} className={`p-3 rounded-lg ${message.role === 'user' ? 'bg-indigo-50' : 'bg-gray-50'}`}>
                        <div className="font-medium mb-1">
                          {message.role === 'user' ? '你' : 'AI教练'}
                        </div>
                        <div className="text-sm">{message.content}</div>
                      </div>
                    ))
                  )}
                  {aiLoading && (
                    <div className="p-3 rounded-lg bg-gray-50">
                      <div className="font-medium mb-1">AI教练</div>
                      <div className="text-sm">正在思考...</div>
                    </div>
                  )}
                </div>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    placeholder="输入你的问题，例如：代码报错了怎么办？"
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    onClick={handleSendAiMessage}
                    disabled={aiLoading || !aiInput.trim()}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    发送
                  </button>
                </div>
              </div>
            </div>
            
            {/* 选择题测试 */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4">知识测试</h3>
              <p className="text-gray-600 mb-6">完成以下选择题，测试你对本项目知识点的掌握程度</p>
              
              {showResults ? (
                <div>
                  <div className="mb-6 p-6 bg-green-50 rounded-lg text-center">
                    <h4 className="text-xl font-bold text-gray-800 mb-2">测试结果</h4>
                    <p className="text-2xl font-bold text-indigo-600 mb-2">
                      {score} / {questions.length} 正确
                    </p>
                    <p className="text-gray-600">
                      得分: {Math.round((score / questions.length) * 100)}%
                    </p>
                  </div>
                  
                  <div className="space-y-8">
                    {questions.map((question, index) => {
                      const userAnswer = answers[question.id]
                      const isCorrect = userAnswer === question.correctAnswer
                      
                      return (
                        <div key={question.id} className="p-6 rounded-lg border-2">
                          <div className="flex items-start mb-4">
                            <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3 font-bold text-indigo-600">
                              {index + 1}
                            </span>
                            <div className="flex-1">
                              <p className="text-gray-800 font-medium">{question.question}</p>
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
                            {question.options.map((option, optIndex) => (
                              <div key={optIndex} className="flex items-center p-3 rounded-lg border">
                                <div className="w-6 h-6 border-2 rounded-full flex items-center justify-center mr-3">
                                  {userAnswer === optIndex && (
                                    <div className={`w-3 h-3 rounded-full ${
                                      isCorrect ? 'bg-green-600' : 'bg-red-600'
                                    }`}></div>
                                  )}
                                  {optIndex === question.correctAnswer && userAnswer !== optIndex && (
                                    <div className="w-3 h-3 rounded-full bg-green-600"></div>
                                  )}
                                </div>
                                <span className={`text-gray-800 ${
                                  optIndex === question.correctAnswer ? 'font-medium text-green-800' : ''
                                }`}>
                                  {String.fromCharCode(65 + optIndex)}. {option}
                                </span>
                              </div>
                            ))}
                          </div>
                          
                          <div className="ml-12 mt-4 p-4 bg-yellow-50 rounded-lg">
                            <p className="text-gray-800"><span className="font-bold">解析：</span>{question.explanation}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  
                  <div className="mt-8 flex justify-center">
                    <button
                      onClick={handleResetQuiz}
                      className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                      重新测试
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="space-y-8">
                    {questions.map((question, index) => (
                      <div key={question.id} className="p-6 rounded-lg border">
                        <div className="flex items-start mb-4">
                          <span className="flex-shrink-0 w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3 font-bold text-indigo-600">
                            {index + 1}
                          </span>
                          <p className="text-gray-800 font-medium">{question.question}</p>
                        </div>
                        
                        <div className="ml-12 space-y-3">
                          {question.options.map((option, optIndex) => (
                            <button
                              key={optIndex}
                              onClick={() => handleAnswerSelect(question.id, optIndex)}
                              className={`w-full text-left p-3 rounded-lg border-2 transition-colors ${
                                answers[question.id] === optIndex
                                  ? 'border-indigo-600 bg-indigo-50'
                                  : 'border-gray-200 hover:border-indigo-300'
                              }`}
                            >
                              <div className="flex items-center">
                                <div className={`w-6 h-6 border-2 rounded-full flex items-center justify-center mr-3 ${
                                  answers[question.id] === optIndex ? 'border-indigo-600' : 'border-gray-300'
                                }`}>
                                  {answers[question.id] === optIndex && (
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
                      onClick={handleSubmitAnswers}
                      disabled={Object.keys(answers).length < questions.length}
                      className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      提交答案
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 mt-16">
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
                <li><Link to="/practice" className="text-gray-400 hover:text-white">项目实操</Link></li>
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

export default PracticeDetail