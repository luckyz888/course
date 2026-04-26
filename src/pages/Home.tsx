import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

const Home = () => {
  const { user, logout } = useAuthStore()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-indigo-600">数据分析在线平台</span>
          </div>
          
          <div className="flex items-center space-x-6">
            <Link to="/" className="text-indigo-600 font-medium border-b-2 border-indigo-600">首页</Link>
            <Link to="/courses" className="text-gray-700 hover:text-indigo-600 font-medium">课程</Link>
            <Link to="/practice" className="text-gray-700 hover:text-indigo-600 font-medium">练习</Link>
            <Link to="/assessment" className="text-gray-700 hover:text-indigo-600 font-medium">测评</Link>
            <Link to="/technology" className="text-gray-700 hover:text-indigo-600 font-medium">数据分析技术</Link>
            <Link to="/ai-training" className="text-gray-700 hover:text-indigo-600 font-medium">AI实训</Link>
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
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            数据分析在线平台
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            专为商务数据分析与应用专业学生打造的在线学习平台，掌握Python数据分析技能，开启数据时代的职业之路
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/courses" className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
              浏览课程
            </Link>
            <Link to="/practice" className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors">
              开始练习
            </Link>
          </div>
        </div>
      </section>

      {/* Course Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">课程分类</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-indigo-600 text-xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Python基础</h3>
              <p className="text-gray-600 mb-4">掌握Python编程基础，为数据分析打下坚实基础</p>
              <Link to="/courses" className="text-indigo-600 hover:underline font-medium">
                查看课程 →
              </Link>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-indigo-600 text-xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">数据分析</h3>
              <p className="text-gray-600 mb-4">学习数据清洗、转换、分析的核心技能</p>
              <Link to="/courses" className="text-indigo-600 hover:underline font-medium">
                查看课程 →
              </Link>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-indigo-600 text-xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">数据可视化</h3>
              <p className="text-gray-600 mb-4">掌握数据可视化技术，让数据讲述故事</p>
              <Link to="/courses" className="text-indigo-600 hover:underline font-medium">
                查看课程 →
              </Link>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-indigo-600 text-xl font-bold">4</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">商务应用</h3>
              <p className="text-gray-600 mb-4">学习如何将数据分析技能应用于商务决策</p>
              <Link to="/courses" className="text-indigo-600 hover:underline font-medium">
                查看课程 →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">推荐课程</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-indigo-200 flex items-center justify-center">
                <span className="text-indigo-600 text-2xl font-bold">Python基础课程</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Python编程基础与数据分析入门</h3>
                <p className="text-gray-600 mb-4">从零基础开始学习Python，掌握数据分析的核心概念和基本技能</p>
                <div className="flex justify-between items-center">
                  <span className="text-yellow-500 font-medium">★★★★☆ (4.5)</span>
                  <Link to="/courses/1" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                    查看详情
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-indigo-200 flex items-center justify-center">
                <span className="text-indigo-600 text-2xl font-bold">数据分析课程</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Pandas数据分析实战</h3>
                <p className="text-gray-600 mb-4">深入学习Pandas库，掌握数据清洗、转换和分析的高级技巧</p>
                <div className="flex justify-between items-center">
                  <span className="text-yellow-500 font-medium">★★★★★ (5.0)</span>
                  <Link to="/courses/2" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                    查看详情
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-indigo-200 flex items-center justify-center">
                <span className="text-indigo-600 text-2xl font-bold">数据可视化课程</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Matplotlib与Seaborn数据可视化</h3>
                <p className="text-gray-600 mb-4">学习如何创建美观、专业的数据可视化图表</p>
                <div className="flex justify-between items-center">
                  <span className="text-yellow-500 font-medium">★★★★☆ (4.7)</span>
                  <Link to="/courses/3" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                    查看详情
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Showcase */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">学员成就</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-600 mb-2">1,200+</div>
              <p className="text-gray-600">注册学员</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-600 mb-2">95%</div>
              <p className="text-gray-600">课程完成率</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-indigo-600 mb-2">85%</div>
              <p className="text-gray-600">技能提升率</p>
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

export default Home