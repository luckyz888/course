import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { useAuthStore } from '../store/authStore'
import { useAchievementStore } from '../store/achievementStore'

const Profile = () => {
  const { user, logout } = useAuthStore()
  const { badges, userLevel, milestones, ranks, initialize } = useAchievementStore()

  useEffect(() => {
    // 初始化成就系统数据
    initialize()
  }, [])

  // 模拟学习历史数据
  const learningHistory = [
    {
      id: 1,
      course: 'Python编程基础与数据分析入门',
      progress: 75,
      lastAccessed: '2026-04-20'
    },
    {
      id: 2,
      course: 'Pandas数据分析实战',
      progress: 40,
      lastAccessed: '2026-04-18'
    }
  ]

  // 模拟成就数据
  const achievements = [
    {
      id: 1,
      name: 'Python初学者',
      description: '完成Python基础语法练习',
      earnedAt: '2026-04-15'
    },
    {
      id: 2,
      name: '数据分析入门',
      description: '完成NumPy基础练习',
      earnedAt: '2026-04-18'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-indigo-600">Python数据分析在线教育平台</span>
          </div>
          
          <div className="flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-indigo-600 font-medium">首页</Link>
            <Link to="/courses" className="text-gray-700 hover:text-indigo-600 font-medium">课程</Link>
            <Link to="/practice" className="text-gray-700 hover:text-indigo-600 font-medium">练习</Link>
            <Link to="/assessment" className="text-gray-700 hover:text-indigo-600 font-medium">测评</Link>
            <Link to="/technology" className="text-gray-700 hover:text-indigo-600 font-medium">数据分析技术</Link>
            <Link to="/ai-training" className="text-gray-700 hover:text-indigo-600 font-medium">AI实训</Link>
            <Link to="/community" className="text-gray-700 hover:text-indigo-600 font-medium">成就系统</Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <Link to="/profile" className="text-indigo-600 font-medium border-b-2 border-indigo-600">个人中心</Link>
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

      {/* Profile Content */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* User Info */}
            <div className="lg:w-1/4">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="text-center mb-6">
                  <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl font-bold text-indigo-600">{user?.name?.charAt(0) || 'U'}</span>
                  </div>
                  <h2 className="text-xl font-bold">{user?.name || '用户'}</h2>
                  <p className="text-gray-600">{user?.email || 'user@example.com'}</p>
                  {/* 等级系统 */}
                  <div className="mt-4">
                    <div className="text-center mb-2">
                      <span className="text-2xl font-bold text-indigo-600">Lv.{userLevel.level}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-1">
                      <div 
                        className="bg-indigo-600 h-2.5 rounded-full" 
                        style={{ width: `${(userLevel.experience / userLevel.requiredExperience) * 100}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500 text-center">
                      {userLevel.experience}/{userLevel.requiredExperience} 经验值
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">学习统计</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">已完成课程</span>
                        <span className="font-medium">2</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">已完成练习</span>
                        <span className="font-medium">5</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">已完成测评</span>
                        <span className="font-medium">1</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">获得成就</span>
                        <span className="font-medium">{badges.length}</span>
                      </div>
                    </div>
                  </div>
                  <button className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors">
                    编辑资料
                  </button>
                </div>
              </div>
            </div>

            {/* Learning History and Achievements */}
            <div className="lg:w-3/4">
              {/* Learning History */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <h3 className="text-xl font-bold mb-4">学习历史</h3>
                <div className="space-y-4">
                  {learningHistory.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-medium">{item.course}</h4>
                        <span className="text-gray-500 text-sm">{item.lastAccessed}</span>
                      </div>
                      <div className="mb-2">
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-600">进度</span>
                          <span className="text-sm font-medium">{item.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-indigo-600 h-2 rounded-full" 
                            style={{ width: `${item.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      <Link to="/courses/1" className="text-indigo-600 hover:underline text-sm">
                        继续学习
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <h3 className="text-xl font-bold mb-4">我的成就</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {badges.map((badge) => (
                    <div key={badge.id} className={`border rounded-lg p-4 ${
                      badge.rarity === 'common' ? 'bg-indigo-50' :
                      badge.rarity === 'uncommon' ? 'bg-green-50' :
                      badge.rarity === 'rare' ? 'bg-blue-50' :
                      badge.rarity === 'epic' ? 'bg-purple-50' :
                      'bg-orange-50'
                    }`}>
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className={`font-medium ${
                            badge.rarity === 'common' ? 'text-indigo-800' :
                            badge.rarity === 'uncommon' ? 'text-green-800' :
                            badge.rarity === 'rare' ? 'text-blue-800' :
                            badge.rarity === 'epic' ? 'text-purple-800' :
                            'text-orange-800'
                          }`}>{badge.name}</h4>
                          <p className="text-gray-600 text-sm mt-1">{badge.description}</p>
                          <p className="text-gray-500 text-xs mt-2">获得于: {badge.unlockedAt ? new Date(badge.unlockedAt).toLocaleDateString() : ''}</p>
                        </div>
                        <div className={`w-12 h-12 ${badge.rarity === 'legendary' ? 'bg-yellow-100' : 'bg-indigo-100'} rounded-full flex items-center justify-center`}>
                          <span className="text-2xl">{badge.icon}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Milestones */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <h3 className="text-xl font-bold mb-4">学习里程碑</h3>
                <div className="space-y-4">
                  {milestones.map((milestone) => (
                    <div key={milestone.id} className={`border rounded-lg p-4 ${milestone.completed ? 'bg-green-50 border-green-200' : 'bg-gray-50'}`}>
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-medium">{milestone.name}</h4>
                        {milestone.completed && (
                          <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                            已完成
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm mb-3">{milestone.description}</p>
                      <div className="mb-2">
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-gray-600">进度</span>
                          <span className="text-sm font-medium">{milestone.progress}/{milestone.target}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              milestone.completed ? 'bg-green-600' : 'bg-indigo-600'
                            }`} 
                            style={{ width: `${(milestone.progress / milestone.target) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        奖励: {milestone.reward}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Class Rankings */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-4">班级排名</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          排名
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          姓名
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          分数
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {ranks.map((rank) => (
                        <tr key={rank.userId} className={rank.userId === '1' ? 'bg-yellow-50' : ''}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              {rank.rank === 1 && (
                                <span className="text-yellow-500 mr-2">🥇</span>
                              )}
                              {rank.rank === 2 && (
                                <span className="text-gray-400 mr-2">🥈</span>
                              )}
                              {rank.rank === 3 && (
                                <span className="text-orange-500 mr-2">🥉</span>
                              )}
                              <span className="font-medium">{rank.rank}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{rank.name}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{rank.score}</div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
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
              <h3 className="text-xl font-bold mb-4">Python数据分析在线教育平台</h3>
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

export default Profile