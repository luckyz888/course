import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAchievementStore } from '../store/achievementStore'
import { getAssessmentById } from '../data/assessmentData'

const AssessmentDetail = () => {
  const { id } = useParams<{ id: string }>()
  const { addExperience, updateMilestoneProgress, updateRank } = useAchievementStore()
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({})
  const [timeLeft, setTimeLeft] = useState(90 * 60) // 90 minutes in seconds
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)
  const [assessment, setAssessment] = useState(getAssessmentById(id || '1') || getAssessmentById('1'))

  // 加载测评数据
  useEffect(() => {
    const loadedAssessment = getAssessmentById(id || '1') || getAssessmentById('1')
    setAssessment(loadedAssessment)
    setTimeLeft(loadedAssessment.timeLimit * 60)
  }, [id])

  // 处理答案变化
  const handleAnswerChange = (questionId: number, answer: string, isMultiple: boolean = false) => {
    setAnswers(prev => {
      if (isMultiple) {
        // 对于多选题，处理多选逻辑
        const currentAnswers = prev[questionId] as string[] || []
        const updatedAnswers = currentAnswers.includes(answer)
          ? currentAnswers.filter(item => item !== answer)
          : [...currentAnswers, answer]
        return {
          ...prev,
          [questionId]: updatedAnswers
        }
      } else {
        // 对于单选题，直接替换答案
        return {
          ...prev,
          [questionId]: answer
        }
      }
    })
  }

  // 处理提交
  const handleSubmit = () => {
    // 计算得分
    let totalScore = 0
    assessment.questions.forEach(q => {
      if (q.type === 'multiple') {
        // 多选题：检查所有正确答案是否都被选中，且没有选中错误答案
        const userAnswers = answers[q.id] as string[] || []
        const correctAnswers = q.correctAnswer as string[]
        const isCorrect = userAnswers.length === correctAnswers.length && 
          correctAnswers.every(answer => userAnswers.includes(answer))
        if (isCorrect) {
          totalScore += 1
        }
      } else {
        // 单选题和判断题：直接比较答案
        if (answers[q.id] === q.correctAnswer) {
          totalScore += 1
        }
      }
    })
    setScore(totalScore)
    setSubmitted(true)
    
    // 添加经验值
    addExperience(100)
    // 更新里程碑进度
    updateMilestoneProgress('first-assessment', 1)
    // 更新排名
    updateRank('1', totalScore * 100)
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
            <Link to="/assessment" className="text-indigo-600 font-medium border-b-2 border-indigo-600">测评</Link>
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

      {/* Assessment Detail */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  assessment.difficulty === '初级' ? 'bg-green-100 text-green-800' :
                  assessment.difficulty === '中级' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {assessment.difficulty}
                </span>
                <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded">
                  {assessment.category}
                </span>
              </div>
              <h1 className="text-2xl font-bold mb-4">{assessment.title}</h1>
              <div className="flex justify-between items-center mb-6">
                <p className="text-gray-600">{assessment.description}</p>
                <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg">
                  时间限制: {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                </div>
              </div>
              
              {submitted ? (
                // 显示结果
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-4">测评结果</h3>
                  <div className="bg-indigo-100 p-6 rounded-lg text-center mb-6">
                    <div className="text-4xl font-bold text-indigo-600 mb-2">{score}/{assessment.questions.length}</div>
                    <div className="text-lg">{score >= assessment.questions.length * 0.6 ? '通过' : '未通过'}</div>
                  </div>
                  <h4 className="text-lg font-semibold mb-3">详细结果</h4>
                  <div className="space-y-4">
                    {assessment.questions.map((question, index) => {
                      const isCorrect = question.type === 'multiple' 
                        ? (answers[question.id] as string[] || []).length === (question.correctAnswer as string[]).length && 
                          (question.correctAnswer as string[]).every(answer => (answers[question.id] as string[] || []).includes(answer))
                        : answers[question.id] === question.correctAnswer
                      
                      return (
                        <div key={question.id} className={`p-4 rounded-lg ${isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                          <p className="font-medium mb-2">{index + 1}. {question.question}</p>
                          <div className="space-y-2">
                            {question.type === 'true-false' ? (
                              // 判断题结果显示
                              <div className="flex space-x-4">
                                <div className={`flex items-center ${answers[question.id] === 'True' ? 'font-medium' : ''} ${'True' === question.correctAnswer ? 'text-green-600' : answers[question.id] === 'True' ? 'text-red-600' : ''}`}>
                                  <input 
                                    type="radio" 
                                    name={`question-${question.id}`} 
                                    value="True" 
                                    checked={answers[question.id] === 'True'}
                                    disabled
                                    className="mr-2"
                                  />
                                  <label>True</label>
                                </div>
                                <div className={`flex items-center ${answers[question.id] === 'False' ? 'font-medium' : ''} ${'False' === question.correctAnswer ? 'text-green-600' : answers[question.id] === 'False' ? 'text-red-600' : ''}`}>
                                  <input 
                                    type="radio" 
                                    name={`question-${question.id}`} 
                                    value="False" 
                                    checked={answers[question.id] === 'False'}
                                    disabled
                                    className="mr-2"
                                  />
                                  <label>False</label>
                                </div>
                              </div>
                            ) : question.type === 'multiple' ? (
                              // 多选题结果显示
                              question.options?.map((option, i) => (
                                <div key={i} className={`flex items-center ${(answers[question.id] as string[] || []).includes(option) ? 'font-medium' : ''} ${(question.correctAnswer as string[]).includes(option) ? 'text-green-600' : (answers[question.id] as string[] || []).includes(option) ? 'text-red-600' : ''}`}>
                                  <input 
                                    type="checkbox" 
                                    name={`question-${question.id}`} 
                                    value={option} 
                                    checked={(answers[question.id] as string[] || []).includes(option)}
                                    disabled
                                    className="mr-2"
                                  />
                                  <label>{option}</label>
                                </div>
                              ))
                            ) : (
                              // 单选题结果显示
                              question.options?.map((option, i) => (
                                <div key={i} className={`flex items-center ${answers[question.id] === option ? 'font-medium' : ''} ${option === question.correctAnswer ? 'text-green-600' : answers[question.id] === option ? 'text-red-600' : ''}`}>
                                  <input 
                                    type="radio" 
                                    name={`question-${question.id}`} 
                                    value={option} 
                                    checked={answers[question.id] === option}
                                    disabled
                                    className="mr-2"
                                  />
                                  <label>{option}</label>
                                </div>
                              ))
                            )}
                            {/* 显示答案解析 */}
                            <div className="mt-2 text-gray-600 text-sm">
                              <strong>解析：</strong>{question.explanation}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ) : (
                // 显示题目
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-4">题目</h3>
                  <div className="space-y-6">
                    {assessment.questions.map((question, index) => (
                      <div key={question.id} className="p-4 border rounded-lg">
                        <p className="font-medium mb-3">{index + 1}. {question.question}</p>
                        <div className="space-y-2">
                          {question.type === 'true-false' ? (
                            // 判断题
                            <div className="flex space-x-4">
                              <div className="flex items-center">
                                <input 
                                  type="radio" 
                                  name={`question-${question.id}`} 
                                  value="True" 
                                  checked={answers[question.id] === 'True'}
                                  onChange={() => handleAnswerChange(question.id, 'True')}
                                  className="mr-2"
                                />
                                <label>True</label>
                              </div>
                              <div className="flex items-center">
                                <input 
                                  type="radio" 
                                  name={`question-${question.id}`} 
                                  value="False" 
                                  checked={answers[question.id] === 'False'}
                                  onChange={() => handleAnswerChange(question.id, 'False')}
                                  className="mr-2"
                                />
                                <label>False</label>
                              </div>
                            </div>
                          ) : question.type === 'multiple' ? (
                            // 多选题
                            question.options?.map((option, i) => (
                              <div key={i} className="flex items-center">
                                <input 
                                  type="checkbox" 
                                  name={`question-${question.id}`} 
                                  value={option} 
                                  checked={(answers[question.id] as string[] || []).includes(option)}
                                  onChange={() => handleAnswerChange(question.id, option, true)}
                                  className="mr-2"
                                />
                                <label>{option}</label>
                              </div>
                            ))
                          ) : (
                            // 单选题
                            question.options?.map((option, i) => (
                              <div key={i} className="flex items-center">
                                <input 
                                  type="radio" 
                                  name={`question-${question.id}`} 
                                  value={option} 
                                  checked={answers[question.id] === option}
                                  onChange={() => handleAnswerChange(question.id, option)}
                                  className="mr-2"
                                />
                                <label>{option}</label>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="flex space-x-4">
                {!submitted ? (
                  <>
                    <button 
                      onClick={handleSubmit}
                      className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                      提交测评
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/assessment" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                      返回测评列表
                    </Link>
                    <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
                      重新测评
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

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

export default AssessmentDetail