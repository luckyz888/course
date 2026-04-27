import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { useAchievementStore } from '../store/achievementStore'

const CourseDetail = () => {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuthStore()
  const { addExperience, updateMilestoneProgress } = useAchievementStore()
  const [enrolled, setEnrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  // 模拟课程详情数据
  const getCourseData = (courseId: string) => {
    const courses = {
      '1': {
        id: courseId,
        title: 'Python编程基础与数据分析入门',
        description: '从零基础开始学习Python，掌握数据分析的核心概念和基本技能。本课程将带你从Python基础语法开始，逐步学习数据类型、控制流、函数、模块等核心概念，最终掌握数据分析的基本方法和工具。',
        category: 'Python基础',
        level: '初级',
        rating: 4.5,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Python%20programming%20course%20cover%20with%20code%20and%20data%20visualization&image_size=landscape_4_3',
        instructor: '张教授',
        duration: '8周',
        lessons: [
          { id: 1, title: 'Python基础语法', content: '变量、数据类型、运算符' },
          { id: 2, title: '控制流', content: '条件语句、循环语句' },
          { id: 3, title: '函数与模块', content: '函数定义、模块导入' },
          { id: 4, title: '数据结构', content: '列表、字典、元组' },
          { id: 5, title: '文件操作', content: '文件读写、异常处理' },
          { id: 6, title: '数据分析基础', content: 'NumPy基础' },
          { id: 7, title: 'Pandas入门', content: '数据框操作' },
          { id: 8, title: '数据可视化', content: 'Matplotlib基础' }
        ]
      },
      '5': {
        id: courseId,
        title: '数据分析技术',
        description: '面向高职大二第二学期学生的系统化数据分析技术课程，基于Python基础、数据采集与处理、商务数据分析与应用基础等先修知识，构建完整的数据分析技术学习体系。课程注重理论与实践相结合，突出职业教育特色，培养学生运用数据分析技术解决实际问题的能力。',
        category: '数据分析',
        level: '中级',
        rating: 4.9,
        image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Data%20analysis%20technology%20course%20cover%20with%20modern%20design&image_size=landscape_4_3',
        instructor: '李教授',
        duration: '16周',
        credits: '4学分',
        totalHours: '64学时',
        theoryHours: '32学时',
        practiceHours: '32学时',
        courseObjectives: {
          knowledge: [
            '掌握数据分析的基本概念、原理和方法',
            '熟悉数据分析的流程和步骤',
            '了解常用数据分析工具和技术',
            '掌握数据可视化的基本原理和方法',
            '了解数据分析在商务决策中的应用'
          ],
          ability: [
            '能够独立完成数据收集、清洗、转换和分析',
            '能够使用Python进行数据处理和分析',
            '能够创建有效的数据可视化图表',
            '能够撰写专业的数据分析报告',
            '能够运用数据分析技术解决实际业务问题'
          ],
          quality: [
            '培养严谨的数据分析思维',
            '提高团队协作能力',
            '增强解决实际问题的能力',
            '培养数据驱动决策的意识',
            '提高职业素养和职业道德'
          ]
        },
        lessons: [
          { id: 1, title: '课程介绍与数据分析概述', content: '课程基本信息、数据分析概念、流程和应用领域' },
          { id: 2, title: '数据预处理技术', content: '数据清洗、数据转换、数据集成、数据规约' },
          { id: 3, title: '描述性数据分析', content: '数据分布、集中趋势、离散程度、相关性分析' },
          { id: 4, title: '推断性数据分析', content: '假设检验、置信区间、方差分析' },
          { id: 5, title: 'Python数据分析库进阶', content: 'NumPy高级应用、Pandas数据处理技巧' },
          { id: 6, title: '数据可视化进阶', content: 'Matplotlib高级图表、Seaborn统计图表' },
          { id: 7, title: '机器学习基础', content: '监督学习、无监督学习、模型评估' },
          { id: 8, title: '时间序列分析', content: '时间序列特征、平稳性检验、预测模型' },
          { id: 9, title: '文本数据分析', content: '文本预处理、特征提取、情感分析' },
          { id: 10, title: '数据挖掘技术', content: '关联规则、聚类分析、异常检测' },
          { id: 11, title: '商务数据分析案例', content: '销售数据分析、客户行为分析、市场趋势分析' },
          { id: 12, title: '数据分析报告撰写', content: '报告结构、数据可视化呈现、结论与建议' },
          { id: 13, title: '数据分析工具集成', content: 'Jupyter Notebook、数据科学工作流' },
          { id: 14, title: '大数据分析基础', content: 'Hadoop、Spark简介' },
          { id: 15, title: '行业应用案例分析', content: '金融、零售、制造等行业数据分析案例' },
          { id: 16, title: '课程总结与职业发展', content: '技能梳理、职业规划、证书考试' }
        ],
        teachingMethods: [
          '理论讲解与案例分析相结合',
          '课堂演示与实操练习相结合',
          '小组项目与个人作业相结合',
          '线上学习与线下辅导相结合',
          '邀请行业专家进行专题讲座'
        ],
        assessmentMethods: {
         平时成绩: '30%（包括考勤、作业、课堂参与）',
         实验成绩: '30%（包括实验报告、实操技能）',
         项目成绩: '20%（包括小组项目、数据分析报告）',
         期末考核: '20%（包括理论考试、实操考核）'
        },
        textbooks: [
          '《Python数据分析》，Wes McKinney著，机械工业出版社',
          '《商务数据分析》，陈安等著，清华大学出版社',
          '《数据可视化》，陈为等著，电子工业出版社'
        ],
        references: [
          '《统计学》，贾俊平等著，中国人民大学出版社',
          '《机器学习》，周志华著，清华大学出版社',
          '《Python for Data Analysis》，Wes McKinney著，OReilly'
        ],
        implementationSuggestions: [
          '建议学生提前复习Python基础和数据采集相关知识',
          '鼓励学生积极参与实践项目，积累实际经验',
          '推荐使用Jupyter Notebook进行代码练习和实验',
          '建议学生关注行业最新动态和技术发展',
          '鼓励学生参加相关竞赛和认证考试'
        ]
      }
    }
    return courses[courseId as keyof typeof courses] || courses['1']
  }

  const course = getCourseData(id)

  const handleEnroll = () => {
    setEnrolled(true)
    // 添加经验值
    addExperience(50)
    // 更新里程碑进度
    updateMilestoneProgress('first-course', 1)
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

      {/* Course Detail */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Course Info */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      {course.category}
                    </span>
                    <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      {course.level}
                    </span>
                  </div>
                  <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
                  <div className="flex items-center mb-4">
                    <span className="text-yellow-500 font-medium mr-2">★★★★☆</span>
                    <span className="text-gray-600">({course.rating})</span>
                    <span className="mx-4 text-gray-300">|</span>
                    <span className="text-gray-600">{course.duration}</span>
                  </div>
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-2">课程简介</h3>
                    <p className="text-gray-600">{course.description}</p>
                  </div>
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-2">讲师</h3>
                    <p className="text-gray-600">{course.instructor}</p>
                  </div>
                  {course.credits && course.totalHours && course.theoryHours && course.practiceHours && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold mb-2">课程基本信息</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-gray-600"><strong>学分：</strong>{course.credits}</p>
                          <p className="text-gray-600"><strong>总学时：</strong>{course.totalHours}</p>
                        </div>
                        <div>
                          <p className="text-gray-600"><strong>理论学时：</strong>{course.theoryHours}</p>
                          <p className="text-gray-600"><strong>实践学时：</strong>{course.practiceHours}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  {course.courseObjectives && course.courseObjectives.knowledge && course.courseObjectives.ability && course.courseObjectives.quality && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold mb-2">课程目标</h3>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2">知识目标</h4>
                          <ul className="list-disc list-inside text-gray-600 space-y-1">
                            {course.courseObjectives.knowledge.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">能力目标</h4>
                          <ul className="list-disc list-inside text-gray-600 space-y-1">
                            {course.courseObjectives.ability.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">素质目标</h4>
                          <ul className="list-disc list-inside text-gray-600 space-y-1">
                            {course.courseObjectives.quality.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-4">课程大纲</h3>
                    <ul className="space-y-3">
                      {course.lessons.map((lesson, index) => (
                        <li key={lesson.id} className="flex items-start">
                          <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                            <span className="text-indigo-600 font-medium">{index + 1}</span>
                          </div>
                          <div>
                            <Link 
                              to={`/courses/${course.id}/lesson/${index + 1}`}
                              className="text-indigo-600 hover:text-indigo-800 hover:underline font-medium"
                            >
                              {lesson.title}
                            </Link>
                            <p className="text-gray-600 text-sm">{lesson.content}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {course.teachingMethods && Array.isArray(course.teachingMethods) && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold mb-2">教学方法与手段</h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-1">
                        {course.teachingMethods.map((method, index) => (
                          <li key={index}>{method}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {course.assessmentMethods && typeof course.assessmentMethods === 'object' && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold mb-2">考核方式与标准</h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-1">
                        {Object.entries(course.assessmentMethods).map(([key, value], index) => (
                          <li key={index}><strong>{key}：</strong>{String(value)}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {course.textbooks && Array.isArray(course.textbooks) && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold mb-2">推荐教材</h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-1">
                        {course.textbooks.map((book, index) => (
                          <li key={index}>{book}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {course.references && Array.isArray(course.references) && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold mb-2">参考资料</h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-1">
                        {course.references.map((reference, index) => (
                          <li key={index}>{reference}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {course.implementationSuggestions && Array.isArray(course.implementationSuggestions) && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold mb-2">课程实施建议</h3>
                      <ul className="list-disc list-inside text-gray-600 space-y-1">
                        {course.implementationSuggestions.map((suggestion, index) => (
                          <li key={index}>{suggestion}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
                {enrolled ? (
                  <div>
                    <h3 className="text-xl font-semibold mb-4">学习进度</h3>
                    <div className="mb-6">
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-600">完成度</span>
                        <span className="font-medium">{progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div 
                          className="bg-indigo-600 h-2.5 rounded-full" 
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>
                    <button className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors mb-4">
                      继续学习
                    </button>
                    <button className="w-full bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">
                      查看证书
                    </button>
                  </div>
                ) : (
                  <div>
                    <h3 className="text-xl font-semibold mb-6">开始学习</h3>
                    <button 
                      onClick={handleEnroll}
                      className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors mb-4"
                    >
                      立即报名
                    </button>
                    <p className="text-gray-600 text-sm text-center">
                      报名后即可开始学习，支持终身访问
                    </p>
                  </div>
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

export default CourseDetail