import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAchievementStore } from '../store/achievementStore'

const AchievementSystem = () => {
  const { 
    achievements, 
    userLevel, 
    streak, 
    notifications,
    categorizedAchievements,
    initializeAchievements, 
    markNotificationRead, 
    clearAllNotifications,
    shareAchievement,
    checkStreak,
    getAvailablePrivileges
  } = useAchievementStore()
  
  const [activeTab, setActiveTab] = useState<'all' | 'task_completion' | 'milestone' | 'special_contribution' | 'collectible' | 'streak'>('all')
  const [showNotifications, setShowNotifications] = useState(false)
  
  // 初始化成就系统
  useEffect(() => {
    initializeAchievements()
    checkStreak()
  }, [])
  
  // 获取稀有度颜色
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-400 bg-gray-100'
      case 'uncommon': return 'border-green-400 bg-green-100'
      case 'rare': return 'border-blue-400 bg-blue-100'
      case 'epic': return 'border-purple-400 bg-purple-100'
      case 'legendary': return 'border-yellow-400 bg-yellow-100'
      default: return 'border-gray-400 bg-gray-100'
    }
  }
  
  // 获取稀有度文字颜色
  const getRarityTextColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-gray-800'
      case 'uncommon': return 'text-green-800'
      case 'rare': return 'text-blue-800'
      case 'epic': return 'text-purple-800'
      case 'legendary': return 'text-yellow-800'
      default: return 'text-gray-800'
    }
  }
  
  // 获取成就类型名称
  const getTypeName = (type: string) => {
    switch (type) {
      case 'task_completion': return '任务完成'
      case 'milestone': return '里程碑'
      case 'special_contribution': return '特殊贡献'
      case 'collectible': return '收集型'
      case 'streak': return '连续型'
      default: return type
    }
  }
  
  // 筛选成就
  const filteredAchievements = activeTab === 'all' 
    ? achievements 
    : categorizedAchievements[activeTab] || []
  
  // 统计数据
  const unlockedCount = achievements.filter(a => a.unlockedAt).length
  const totalCount = achievements.length
  const completionRate = totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0
  const unreadNotifications = notifications.filter(n => !n.read).length
  
  // 获取特权列表
  const availablePrivileges = getAvailablePrivileges()
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 导航栏 */}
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
            <Link to="/community" className="text-indigo-600 font-medium border-b-2 border-indigo-600">成就系统</Link>
            <Link to="/profile" className="text-gray-700 hover:text-indigo-600 font-medium">个人中心</Link>
          </div>
        </div>
      </nav>
      
      {/* 成就系统主内容 */}
      <div className="container mx-auto px-4 py-8">
        {/* 顶部用户信息和统计 */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* 用户等级 */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center space-x-6">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold">
                  Lv.{userLevel.level}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800 mb-2">等级 {userLevel.level}</h3>
                <div className="mb-2">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>经验值</span>
                    <span>{userLevel.experience} / {userLevel.requiredExperience}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${(userLevel.experience / userLevel.requiredExperience) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-500">💰</span>
                    <span className="text-gray-700">{userLevel.totalCoins} 金币</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* 学习连续天数 */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl mb-2">🔥</div>
                <div className="text-3xl font-bold text-gray-800">{streak.currentStreak}天</div>
                <div className="text-gray-600 mt-1">当前连续学习</div>
                <div className="text-sm text-gray-500 mt-2">最长: {streak.longestStreak}天</div>
              </div>
            </div>
          </div>
          
          {/* 成就统计 */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl mb-2">🏆</div>
                <div className="text-3xl font-bold text-gray-800">{unlockedCount}/{totalCount}</div>
                <div className="text-gray-600 mt-1">已解锁成就</div>
                <div className="text-sm text-gray-500 mt-2">完成率: {completionRate}%</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* 通知铃铛 */}
        <div className="mb-6 flex justify-end">
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow-md hover:bg-gray-50 transition-colors"
            >
              <span className="text-xl">🔔</span>
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {unreadNotifications}
                </span>
              )}
            </button>
            
            {/* 通知下拉菜单 */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border z-50">
                <div className="p-4 border-b flex justify-between items-center">
                  <h4 className="font-bold text-gray-800">通知</h4>
                  <button 
                    onClick={clearAllNotifications}
                    className="text-sm text-indigo-600 hover:text-indigo-800"
                  >
                    全部已读
                  </button>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                      <div className="text-4xl mb-2">📭</div>
                      <p>暂无通知</p>
                    </div>
                  ) : (
                    notifications.slice(0, 10).map(notification => (
                      <div 
                        key={notification.id}
                        onClick={() => markNotificationRead(notification.id)}
                        className={`p-4 border-b hover:bg-gray-50 cursor-pointer ${!notification.read ? 'bg-indigo-50' : ''}`}
                      >
                        <div className="flex items-start space-x-3">
                          <span className="text-2xl">{notification.icon}</span>
                          <div className="flex-1">
                            <div className="font-medium text-gray-800">{notification.title}</div>
                            <div className="text-sm text-gray-600">{notification.message}</div>
                            <div className="text-xs text-gray-400 mt-1">
                              {new Date(notification.timestamp).toLocaleString()}
                            </div>
                          </div>
                          {!notification.read && (
                            <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* 特权展示 */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4">🎁 特权系统</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { id: 'custom_avatar', name: '自定义头像', icon: '👤', level: 5 },
              { id: 'priority_support', name: '优先客服', icon: '💬', level: 10 },
              { id: 'exclusive_content', name: '专属内容', icon: '📚', level: 15 },
              { id: 'early_access', name: '提前体验', icon: '🚀', level: 20 }
            ].map(privilege => {
              const isUnlocked = availablePrivileges.includes(privilege.id)
              return (
                <div 
                  key={privilege.id}
                  className={`p-4 rounded-lg border ${isUnlocked ? 'bg-green-50 border-green-300' : 'bg-gray-50 border-gray-300'}`}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-2">{privilege.icon}</div>
                    <div className={`font-medium ${isUnlocked ? 'text-green-800' : 'text-gray-600'}`}>
                      {privilege.name}
                    </div>
                    <div className="text-sm mt-1">
                      {isUnlocked ? (
                        <span className="text-green-600">✓ 已解锁</span>
                      ) : (
                        <span className="text-gray-500">Lv.{privilege.level} 解锁</span>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        
        {/* 成就分类标签 */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', name: '全部', icon: '📋' },
              { id: 'task_completion', name: '任务完成', icon: '✅' },
              { id: 'milestone', name: '里程碑', icon: '🎯' },
              { id: 'special_contribution', name: '特殊贡献', icon: '🌟' },
              { id: 'collectible', name: '收集型', icon: '🎖️' },
              { id: 'streak', name: '连续型', icon: '📅' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  activeTab === tab.id 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </div>
        
        {/* 成就展示 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAchievements.map(achievement => {
            const isUnlocked = !!achievement.unlockedAt
            const condition = achievement.conditions[0]
            
            return (
              <div 
                key={achievement.id}
                className={`bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg ${
                  isUnlocked ? '' : 'opacity-75'
                }`}
              >
                <div className={`p-6 ${getRarityColor(achievement.rarity)}`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-4xl">{achievement.icon}</div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${getRarityTextColor(achievement.rarity)} bg-white/50`}>
                      {achievement.rarity === 'common' ? '普通' :
                       achievement.rarity === 'uncommon' ? '稀有' :
                       achievement.rarity === 'rare' ? '珍贵' :
                       achievement.rarity === 'epic' ? '史诗' : '传说'}
                    </div>
                  </div>
                  
                  <h4 className={`text-lg font-bold mb-2 ${getRarityTextColor(achievement.rarity)}`}>
                    {achievement.name}
                  </h4>
                  <p className="text-gray-600 text-sm mb-4">
                    {achievement.description}
                  </p>
                  
                  {/* 成就类型 */}
                  <div className="mb-4">
                    <span className="text-xs bg-white/70 px-2 py-1 rounded">
                      {getTypeName(achievement.type)}
                    </span>
                  </div>
                  
                  {/* 进度条 */}
                  {!isUnlocked && (
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>进度</span>
                        <span>{condition?.current || 0} / {condition?.target || 0}</span>
                      </div>
                      <div className="w-full bg-white/50 rounded-full h-2">
                        <div 
                          className="bg-indigo-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${Math.min(((condition?.current || 0) / (condition?.target || 1)) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                  
                  {/* 奖励 */}
                  <div className="flex items-center space-x-4 mb-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <span>✨</span>
                      <span>+{achievement.reward.experience} 经验</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span>💰</span>
                      <span>+{achievement.reward.coins} 金币</span>
                    </div>
                  </div>
                  
                  {/* 操作按钮 */}
                  <div className="flex space-x-2">
                    {isUnlocked && (
                      <>
                        <div className="flex-1 bg-green-100 text-green-800 px-4 py-2 rounded-lg text-center text-sm font-medium">
                          ✓ 已解锁
                        </div>
                        <button
                          onClick={() => shareAchievement(achievement.id)}
                          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm"
                        >
                          分享
                        </button>
                      </>
                    )}
                    {!isUnlocked && (
                      <div className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-center text-sm">
                        🔒 未解锁
                      </div>
                    )}
                  </div>
                  
                  {/* 解锁时间 */}
                  {isUnlocked && achievement.unlockedAt && (
                    <div className="mt-3 text-xs text-gray-500">
                      解锁于: {new Date(achievement.unlockedAt).toLocaleDateString()}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        
        {/* 空状态 */}
        {filteredAchievements.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl shadow-md">
            <div className="text-6xl mb-4">🏆</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">暂无成就</h3>
            <p className="text-gray-600">该分类下暂无可解锁的成就</p>
          </div>
        )}
      </div>
      
      {/* 页脚 */}
      <footer className="bg-gray-800 text-white py-12 mt-12">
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
              <h3 className="text-lg font-semibold mb-4">学习资源</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">学习指南</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">常见问题</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">成就系统</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">联系我们</h3>
              <p className="text-gray-400 mb-2">邮箱: contact@datalearn.com</p>
              <p className="text-gray-400">电话: 400-123-4567</p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>© 2026 Python数据分析在线教育平台. 保留所有权利。</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default AchievementSystem
