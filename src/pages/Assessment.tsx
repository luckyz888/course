import { Link } from 'react-router-dom'
import { assessments } from '../data/assessmentData'

const Assessment = () => {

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
            <Link to="/ai-training" className="text-gray-700 hover:text-indigo-600 font-medium">AI实训</Link>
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

      {/* Assessment List */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">测评中心</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assessments.map((assessment) => (
              <div key={assessment.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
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
                <h3 className="text-xl font-semibold mb-2">{assessment.title}</h3>
                <p className="text-gray-600 mb-4">{assessment.description}</p>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-4">时间限制: {assessment.timeLimit}分钟</span>
                    <span className="text-gray-600">题目数量: {assessment.questions.length}题</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 font-medium">未完成</span>
                  <Link to={`/assessment/${assessment.id}`} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                    开始测评
                  </Link>
                </div>
              </div>
            ))}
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

export default Assessment