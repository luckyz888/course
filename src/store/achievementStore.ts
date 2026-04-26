import { create } from 'zustand'
import { toast } from 'react-hot-toast'

type AchievementType = 'task_completion' | 'milestone' | 'special_contribution' | 'collectible' | 'streak'

type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'

type AchievementCondition = {
  type: string
  target: number
  current: number
  completed: boolean
}

type Achievement = {
  id: string
  name: string
  description: string
  type: AchievementType
  rarity: Rarity
  icon: string
  reward: {
    experience: number
    coins: number
    badge: string
  }
  conditions: AchievementCondition[]
  unlockedAt: string | null
}

type UserLevel = {
  level: number
  experience: number
  requiredExperience: number
  totalCoins: number
  privileges: string[]
}

type Streak = {
  currentStreak: number
  longestStreak: number
  lastActiveDate: string
}

type Notification = {
  id: string
  type: 'achievement_unlocked' | 'level_up' | 'privilege_unlocked'
  title: string
  message: string
  icon: string
  read: boolean
  timestamp: string
}

type AchievementState = {
  // 成就系统核心数据
  achievements: Achievement[]
  allAchievements: Achievement[]
  badges: Achievement[]
  userLevel: UserLevel
  streak: Streak
  notifications: Notification[]
  milestones: { id: string; name: string; description: string; progress: number; target: number; completed: boolean; reward: string }[]
  ranks: { userId: string; name: string; score: number; rank: number }[]
  
  // 成就分类
  categorizedAchievements: Record<AchievementType, Achievement[]>
  
  // 操作方法
  initializeAchievements: () => void
  initialize: () => void
  unlockAchievement: (achievementId: string) => void
  updateProgress: (type: string, amount: number) => void
  updateMilestoneProgress: (type: string, amount: number) => void
  updateRank: (userId: string, score: number) => void
  addExperience: (amount: number) => void
  addCoins: (amount: number) => void
  markNotificationRead: (notificationId: string) => void
  clearAllNotifications: () => void
  shareAchievement: (achievementId: string) => void
  checkStreak: () => void
  getAvailablePrivileges: () => string[]
}

export const useAchievementStore = create<AchievementState>((set, get) => ({
  // 初始状态
  achievements: [],
  allAchievements: [],
  badges: [],
  userLevel: {
    level: 1,
    experience: 0,
    requiredExperience: 100,
    totalCoins: 0,
    privileges: []
  },
  streak: {
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: ''
  },
  notifications: [],
  milestones: [
    { id: 'first-course', name: '初出茅庐', description: '完成第一个课程', progress: 0, target: 1, completed: false, reward: '初学者徽章' },
    { id: 'five-exercises', name: '练习达人', description: '完成5个练习', progress: 0, target: 5, completed: false, reward: '练习达人徽章' },
    { id: 'first-assessment', name: '挑战自我', description: '完成第一次测评', progress: 0, target: 1, completed: false, reward: '挑战者徽章' }
  ],
  ranks: [
    { userId: '1', name: '用户1234', score: 1500, rank: 1 },
    { userId: '2', name: '用户5678', score: 1200, rank: 2 },
    { userId: '3', name: '用户9012', score: 900, rank: 3 }
  ],
  categorizedAchievements: {
    task_completion: [],
    milestone: [],
    special_contribution: [],
    collectible: [],
    streak: []
  },
  
  // 初始化成就系统
  initializeAchievements: () => {
    // 定义所有成就
    const allAchievements: Achievement[] = [
      // 任务完成型
      {
        id: 'first_course',
        name: '初入课堂',
        description: '完成您的第一个课程',
        type: 'task_completion',
        rarity: 'common',
        icon: '📚',
        reward: { experience: 50, coins: 100, badge: '新手徽章' },
        conditions: [{ type: 'courses_completed', target: 1, current: 0, completed: false }],
        unlockedAt: null
      },
      {
        id: 'five_exercises',
        name: '练习达人',
        description: '完成5个练习',
        type: 'task_completion',
        rarity: 'uncommon',
        icon: '💻',
        reward: { experience: 100, coins: 200, badge: '练习达人徽章' },
        conditions: [{ type: 'exercises_completed', target: 5, current: 0, completed: false }],
        unlockedAt: null
      },
      {
        id: 'first_assessment',
        name: '挑战自我',
        description: '完成第一次测评',
        type: 'task_completion',
        rarity: 'uncommon',
        icon: '🏆',
        reward: { experience: 150, coins: 300, badge: '挑战者徽章' },
        conditions: [{ type: 'assessments_completed', target: 1, current: 0, completed: false }],
        unlockedAt: null
      },
      // 里程碑型
      {
        id: 'level_5',
        name: '稳步前进',
        description: '达到5级',
        type: 'milestone',
        rarity: 'rare',
        icon: '⭐',
        reward: { experience: 200, coins: 500, badge: '中级学习者徽章' },
        conditions: [{ type: 'level_reached', target: 5, current: 0, completed: false }],
        unlockedAt: null
      },
      {
        id: 'level_10',
        name: '专家之路',
        description: '达到10级',
        type: 'milestone',
        rarity: 'epic',
        icon: '🏅',
        reward: { experience: 500, coins: 1000, badge: '高级学习者徽章' },
        conditions: [{ type: 'level_reached', target: 10, current: 0, completed: false }],
        unlockedAt: null
      },
      // 特殊贡献型
      {
        id: 'community_hero',
        name: '社区之星',
        description: '帮助10位同学解决问题',
        type: 'special_contribution',
        rarity: 'rare',
        icon: '🌟',
        reward: { experience: 300, coins: 800, badge: '社区之星徽章' },
        conditions: [{ type: 'assists_made', target: 10, current: 0, completed: false }],
        unlockedAt: null
      },
      // 收集型
      {
        id: 'badge_collector',
        name: '徽章收集者',
        description: '收集10个徽章',
        type: 'collectible',
        rarity: 'epic',
        icon: '🎖️',
        reward: { experience: 400, coins: 1200, badge: '徽章收集者徽章' },
        conditions: [{ type: 'badges_collected', target: 10, current: 0, completed: false }],
        unlockedAt: null
      },
      // 连续型
      {
        id: 'weekly_learner',
        name: '每周学习',
        description: '连续7天学习',
        type: 'streak',
        rarity: 'uncommon',
        icon: '📅',
        reward: { experience: 150, coins: 400, badge: '坚持学习者徽章' },
        conditions: [{ type: 'consecutive_days', target: 7, current: 0, completed: false }],
        unlockedAt: null
      },
      {
        id: 'monthly_learner',
        name: '月度学习者',
        description: '连续30天学习',
        type: 'streak',
        rarity: 'legendary',
        icon: '🎯',
        reward: { experience: 1000, coins: 3000, badge: '终身学习者徽章' },
        conditions: [{ type: 'consecutive_days', target: 30, current: 0, completed: false }],
        unlockedAt: null
      }
    ]
    
    // 对成就进行分类
    const categorized = {} as Record<AchievementType, Achievement[]>
    allAchievements.forEach(achievement => {
      if (!categorized[achievement.type]) {
        categorized[achievement.type] = []
      }
      categorized[achievement.type].push(achievement)
    })
    
    set({ 
      allAchievements, 
      achievements: allAchievements, 
      badges: allAchievements.filter(a => a.unlockedAt),
      categorizedAchievements: categorized 
    })
  },
  
  // 解锁成就
  unlockAchievement: (achievementId: string) => {
    const achievement = get().allAchievements.find(a => a.id === achievementId)
    if (!achievement || achievement.unlockedAt) return
    
    set(state => {
      const updatedAchievements = state.allAchievements.map(a => {
        if (a.id === achievementId) {
          return { ...a, unlockedAt: new Date().toISOString() }
        }
        return a
      })
      
      // 添加通知
      const newNotification: Notification = {
        id: Date.now().toString(),
        type: 'achievement_unlocked',
        title: '成就解锁！',
        message: `恭喜解锁「${achievement.name}」`,
        icon: achievement.icon,
        read: false,
        timestamp: new Date().toISOString()
      }
      
      // 添加奖励
      const updatedLevel = {
        ...state.userLevel,
        experience: state.userLevel.experience + achievement.reward.experience,
        totalCoins: state.userLevel.totalCoins + achievement.reward.coins
      }
      
      // 检查是否升级
      let finalLevel = { ...updatedLevel }
      while (finalLevel.experience >= finalLevel.requiredExperience) {
        finalLevel.experience -= finalLevel.requiredExperience
        finalLevel.level += 1
        finalLevel.requiredExperience = Math.floor(finalLevel.requiredExperience * 1.5)
        
        // 添加升级通知
        const levelUpNotification: Notification = {
          id: (Date.now() + 1).toString(),
          type: 'level_up',
          title: '升级成功！',
          message: `恭喜达到 ${finalLevel.level} 级！`,
          icon: '🎉',
          read: false,
          timestamp: new Date().toISOString()
        }
        
        // 检查是否解锁新特权
        const newPrivileges = [...finalLevel.privileges]
        if (finalLevel.level === 5 && !newPrivileges.includes('custom_avatar')) {
          newPrivileges.push('custom_avatar')
          const privilegeNotification: Notification = {
            id: (Date.now() + 2).toString(),
            type: 'privilege_unlocked',
            title: '特权解锁！',
            message: '解锁自定义头像功能',
            icon: '👤',
            read: false,
            timestamp: new Date().toISOString()
          }
          return {
            ...state,
            achievements: updatedAchievements,
            badges: updatedAchievements.filter(a => a.unlockedAt),
            userLevel: { ...finalLevel, privileges: newPrivileges },
            notifications: [newNotification, levelUpNotification, privilegeNotification, ...state.notifications]
          }
        }
      }
      
      return {
        ...state,
        achievements: updatedAchievements,
        badges: updatedAchievements.filter(a => a.unlockedAt),
        userLevel: finalLevel,
        notifications: [newNotification, ...state.notifications]
      }
    })
    
    // 显示解锁通知
    toast.success(`成就解锁：${achievement.name}！`)
  },
  
  // 更新进度
  updateProgress: (type: string, amount: number) => {
    set(state => {
      let updatedAchievements = [...state.allAchievements]
      
      updatedAchievements = updatedAchievements.map(achievement => {
        const updatedConditions = achievement.conditions.map(condition => {
          if (condition.type === type && !condition.completed) {
            const newCurrent = condition.current + amount
            const newCompleted = newCurrent >= condition.target
            
            // 如果条件完成，解锁成就
            if (newCompleted) {
              setTimeout(() => {
                get().unlockAchievement(achievement.id)
              }, 100)
            }
            
            return {
              ...condition,
              current: newCurrent,
              completed: newCompleted
            }
          }
          return condition
        })
        
        return { ...achievement, conditions: updatedConditions }
      })
      
      // 更新成就徽章收集计数
      if (type === 'badges_collected') {
        const unlockedBadgesCount = updatedAchievements.filter(a => a.unlockedAt).length
        updatedAchievements = updatedAchievements.map(achievement => {
          if (achievement.id === 'badge_collector') {
            const updatedConditions = achievement.conditions.map(condition => {
              if (condition.type === 'badges_collected') {
                const newCurrent = unlockedBadgesCount
                const newCompleted = newCurrent >= condition.target
                if (newCompleted) {
                  setTimeout(() => {
                    get().unlockAchievement(achievement.id)
                  }, 100)
                }
                return { ...condition, current: newCurrent, completed: newCompleted }
              }
              return condition
            })
            return { ...achievement, conditions: updatedConditions }
          }
          return achievement
        })
      }
      
      // 更新等级相关成就
      if (type === 'level_reached') {
        const currentLevel = state.userLevel.level
        updatedAchievements = updatedAchievements.map(achievement => {
          const updatedConditions = achievement.conditions.map(condition => {
            if (condition.type === 'level_reached' && !condition.completed) {
              const newCurrent = currentLevel
              const newCompleted = newCurrent >= condition.target
              
              if (newCompleted) {
                setTimeout(() => {
                  get().unlockAchievement(achievement.id)
                }, 100)
              }
              
              return { ...condition, current: newCurrent, completed: newCompleted }
            }
            return condition
          })
          return { ...achievement, conditions: updatedConditions }
        })
      }
      
      // 更新连续天数相关成就
      if (type === 'consecutive_days') {
        const currentStreak = state.streak.currentStreak
        updatedAchievements = updatedAchievements.map(achievement => {
          const updatedConditions = achievement.conditions.map(condition => {
            if (condition.type === 'consecutive_days' && !condition.completed) {
              const newCurrent = currentStreak
              const newCompleted = newCurrent >= condition.target
              
              if (newCompleted) {
                setTimeout(() => {
                  get().unlockAchievement(achievement.id)
                }, 100)
              }
              
              return { ...condition, current: newCurrent, completed: newCompleted }
            }
            return condition
          })
          return { ...achievement, conditions: updatedConditions }
        })
      }
      
      return { ...state, allAchievements: updatedAchievements, achievements: updatedAchievements }
    })
  },
  
  // 添加经验值
  addExperience: (amount: number) => {
    set(state => {
      let newLevel = { ...state.userLevel }
      newLevel.experience += amount
      
      // 检查是否升级
      while (newLevel.experience >= newLevel.requiredExperience) {
        newLevel.experience -= newLevel.requiredExperience
        newLevel.level += 1
        newLevel.requiredExperience = Math.floor(newLevel.requiredExperience * 1.5)
        
        // 添加升级通知
        const levelUpNotification: Notification = {
          id: Date.now().toString(),
          type: 'level_up',
          title: '升级成功！',
          message: `恭喜达到 ${newLevel.level} 级！`,
          icon: '🎉',
          read: false,
          timestamp: new Date().toISOString()
        }
        
        // 检查是否解锁新特权
        const newPrivileges = [...newLevel.privileges]
        if (newLevel.level === 5 && !newPrivileges.includes('custom_avatar')) {
          newPrivileges.push('custom_avatar')
          const privilegeNotification: Notification = {
            id: (Date.now() + 1).toString(),
            type: 'privilege_unlocked',
            title: '特权解锁！',
            message: '解锁自定义头像功能',
            icon: '👤',
            read: false,
            timestamp: new Date().toISOString()
          }
          
          // 同时更新等级相关成就
          setTimeout(() => {
            get().updateProgress('level_reached', newLevel.level)
          }, 100)
          
          return {
            ...state,
            userLevel: { ...newLevel, privileges: newPrivileges },
            notifications: [levelUpNotification, privilegeNotification, ...state.notifications]
          }
        }
        
        // 更新等级相关成就
        setTimeout(() => {
          get().updateProgress('level_reached', newLevel.level)
        }, 100)
      }
      
      return { ...state, userLevel: newLevel }
    })
  },
  
  // 添加金币
  addCoins: (amount: number) => {
    set(state => ({
      ...state,
      userLevel: {
        ...state.userLevel,
        totalCoins: state.userLevel.totalCoins + amount
      }
    }))
  },
  
  // 标记通知已读
  markNotificationRead: (notificationId: string) => {
    set(state => ({
      ...state,
      notifications: state.notifications.map(n => 
        n.id === notificationId ? { ...n, read: true } : n
      )
    }))
  },
  
  // 清除所有通知
  clearAllNotifications: () => {
    set(state => ({
      ...state,
      notifications: state.notifications.map(n => ({ ...n, read: true }))
    }))
  },
  
  // 分享成就
  shareAchievement: (achievementId: string) => {
    const achievement = get().achievements.find(a => a.id === achievementId)
    if (achievement) {
      toast.success(`已复制成就「${achievement.name}」分享链接！`)
      navigator.clipboard.writeText(`https://datalearn.com/achievements/${achievementId}`)
    }
  },
  
  // 检查连续学习天数
  checkStreak: () => {
    const today = new Date().toISOString().split('T')[0]
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    const lastActive = get().streak.lastActiveDate
    
    let newStreak = get().streak
    
    if (lastActive === yesterday) {
      newStreak = {
        ...newStreak,
        currentStreak: newStreak.currentStreak + 1,
        longestStreak: Math.max(newStreak.longestStreak, newStreak.currentStreak + 1),
        lastActiveDate: today
      }
    } else if (lastActive !== today) {
      newStreak = {
        ...newStreak,
        currentStreak: 1,
        lastActiveDate: today
      }
    }
    
    set(state => ({
      ...state,
      streak: newStreak
    }))
    
    // 更新连续天数相关成就
    get().updateProgress('consecutive_days', newStreak.currentStreak)
  },
  
  // 获取可用特权
  getAvailablePrivileges: () => {
    const level = get().userLevel.level
    const privileges: string[] = []
    
    if (level >= 5) privileges.push('custom_avatar')
    if (level >= 10) privileges.push('priority_support')
    if (level >= 15) privileges.push('exclusive_content')
    if (level >= 20) privileges.push('early_access')
    
    return privileges
  },
  
  // 初始化数据（向后兼容）
  initialize: () => {
    get().initializeAchievements()
    get().checkStreak()
  },
  
  // 更新里程碑进度
  updateMilestoneProgress: (type: string, amount: number) => {
    set(state => {
      const updatedMilestones = state.milestones.map(milestone => {
        if (milestone.id === type || milestone.id === type.replace('_', '-')) {
          const newProgress = milestone.progress + amount
          const newCompleted = newProgress >= milestone.target
          if (newCompleted && !milestone.completed) {
            get().addExperience(50)
            get().addCoins(100)
          }
          return { ...milestone, progress: newProgress, completed: newCompleted }
        }
        return milestone
      })
      
      return { ...state, milestones: updatedMilestones }
    })
  },
  
  // 更新排名
  updateRank: (userId: string, score: number) => {
    set(state => {
      const updatedRanks = [...state.ranks]
      const existingIndex = updatedRanks.findIndex(rank => rank.userId === userId)
      
      if (existingIndex >= 0) {
        updatedRanks[existingIndex] = { ...updatedRanks[existingIndex], score }
      } else {
        updatedRanks.push({ userId, name: '用户' + userId.slice(-4), score, rank: updatedRanks.length + 1 })
      }
      
      // 重新排序
      updatedRanks.sort((a, b) => b.score - a.score)
      
      // 更新排名号
      const finalRanks = updatedRanks.map((rank, index) => ({ ...rank, rank: index + 1 }))
      
      return { ...state, ranks: finalRanks }
    })
  }
}))
