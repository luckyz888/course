// 项目类型定义
export interface Project {
  id: string;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  objectives: string[];
  tasks: string[];
  datasetType: string;
  difficulty: number;
  estimatedTime: string;
  prerequisites: string[];
  image: string;
}

// 10个梯度项目数据
export const projects: Project[] = [
  {
    id: 'project-1',
    title: '销售数据基础分析',
    description: '分析销售数据，了解销售趋势和产品表现',
    level: 'beginner',
    category: '基础分析',
    objectives: [
      '掌握Pandas基础数据操作',
      '学习数据清洗和预处理',
      '掌握基本的描述性统计分析',
      '学习数据可视化基础'
    ],
    tasks: [
      '加载和查看销售数据',
      '数据清洗和预处理',
      '分析销售趋势',
      '分析产品类别表现',
      '创建销售数据可视化图表'
    ],
    datasetType: 'sales',
    difficulty: 1,
    estimatedTime: '2小时',
    prerequisites: ['Python基础', 'Pandas基础'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sales%20data%20analysis%20dashboard%20with%20charts&image_size=landscape_4_3'
  },
  {
    id: 'project-2',
    title: '客户行为分析',
    description: '分析客户行为数据，了解客户特征和购买习惯',
    level: 'beginner',
    category: '客户分析',
    objectives: [
      '掌握客户数据的分析方法',
      '学习分组和聚合操作',
      '掌握客户分群基础',
      '学习创建客户画像'
    ],
    tasks: [
      '加载和查看客户数据',
      '分析客户年龄和性别分布',
      '分析不同会员等级的消费情况',
      '分析客户消费行为',
      '创建客户画像可视化'
    ],
    datasetType: 'customer',
    difficulty: 2,
    estimatedTime: '2.5小时',
    prerequisites: ['Python基础', 'Pandas基础'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=customer%20behavior%20analysis%20dashboard&image_size=landscape_4_3'
  },
  {
    id: 'project-3',
    title: '时间序列销售预测',
    description: '使用时间序列分析方法预测未来销售趋势',
    level: 'intermediate',
    category: '预测分析',
    objectives: [
      '掌握时间序列数据处理',
      '学习移动平均和趋势分析',
      '掌握简单的销售预测方法',
      '学习时间序列可视化'
    ],
    tasks: [
      '加载和预处理时间序列数据',
      '分析销售趋势和季节性',
      '使用移动平均法进行预测',
      '评估预测模型性能',
      '创建预测结果可视化'
    ],
    datasetType: 'sales',
    difficulty: 3,
    estimatedTime: '3小时',
    prerequisites: ['Pandas基础', 'Matplotlib基础'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=time%20series%20sales%20forecasting%20chart&image_size=landscape_4_3'
  },
  {
    id: 'project-4',
    title: '产品关联分析',
    description: '使用关联规则挖掘产品之间的关联关系',
    level: 'intermediate',
    category: '关联分析',
    objectives: [
      '掌握关联规则算法原理',
      '学习使用mlxtend库进行关联分析',
      '理解支持度、置信度和提升度',
      '学习关联规则的应用场景'
    ],
    tasks: [
      '加载和预处理交易数据',
      '使用Apriori算法生成关联规则',
      '分析产品关联强度',
      '提取有意义的关联规则',
      '创建关联规则可视化'
    ],
    datasetType: 'sales',
    difficulty: 4,
    estimatedTime: '3.5小时',
    prerequisites: ['Pandas基础', '机器学习基础'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=product%20association%20analysis%20network%20graph&image_size=landscape_4_3'
  },
  {
    id: 'project-5',
    title: '客户流失预测',
    description: '使用机器学习模型预测客户流失风险',
    level: 'intermediate',
    category: '预测分析',
    objectives: [
      '掌握分类模型的基本原理',
      '学习数据特征工程',
      '掌握模型训练和评估方法',
      '学习模型调优基础'
    ],
    tasks: [
      '加载和预处理客户数据',
      '特征工程和数据准备',
      '训练分类模型',
      '评估模型性能',
      '分析特征重要性'
    ],
    datasetType: 'customer',
    difficulty: 5,
    estimatedTime: '4小时',
    prerequisites: ['Pandas基础', 'Scikit-learn基础'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=customer%20churn%20prediction%20model&image_size=landscape_4_3'
  },
  {
    id: 'project-6',
    title: '销售数据分析仪表盘',
    description: '创建综合销售数据分析仪表盘',
    level: 'intermediate',
    category: '数据可视化',
    objectives: [
      '掌握高级数据可视化技术',
      '学习创建交互式仪表盘',
      '掌握多维度数据展示',
      '学习数据可视化最佳实践'
    ],
    tasks: [
      '加载和预处理销售数据',
      '创建销售趋势图表',
      '创建产品类别分析图表',
      '创建地理分布分析',
      '整合为完整仪表盘'
    ],
    datasetType: 'sales',
    difficulty: 6,
    estimatedTime: '4.5小时',
    prerequisites: ['Pandas基础', 'Matplotlib/Seaborn基础'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sales%20dashboard%20with%20multiple%20charts&image_size=landscape_4_3'
  },
  {
    id: 'project-7',
    title: '客户生命周期价值分析',
    description: '分析客户生命周期价值，优化客户管理策略',
    level: 'advanced',
    category: '客户分析',
    objectives: [
      '掌握客户生命周期价值计算方法',
      '学习客户分群高级技术',
      '掌握客户价值预测模型',
      '学习客户管理策略制定'
    ],
    tasks: [
      '加载和预处理客户数据',
      '计算客户生命周期价值',
      '进行客户分群分析',
      '预测客户未来价值',
      '制定客户管理策略'
    ],
    datasetType: 'customer',
    difficulty: 7,
    estimatedTime: '5小时',
    prerequisites: ['Pandas进阶', 'Scikit-learn基础'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=customer%20lifetime%20value%20analysis&image_size=landscape_4_3'
  },
  {
    id: 'project-8',
    title: '市场细分分析',
    description: '使用聚类算法进行市场细分分析',
    level: 'advanced',
    category: '市场分析',
    objectives: [
      '掌握聚类算法原理和应用',
      '学习特征选择和降维技术',
      '掌握聚类结果评估方法',
      '学习市场细分策略制定'
    ],
    tasks: [
      '加载和预处理市场数据',
      '特征选择和数据标准化',
      '使用K-means进行聚类分析',
      '评估聚类结果',
      '制定市场细分策略'
    ],
    datasetType: 'customer',
    difficulty: 8,
    estimatedTime: '5.5小时',
    prerequisites: ['Pandas进阶', 'Scikit-learn进阶'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=market%20segmentation%20clustering%20analysis&image_size=landscape_4_3'
  },
  {
    id: 'project-9',
    title: '价格优化分析',
    description: '分析价格弹性，优化产品定价策略',
    level: 'advanced',
    category: '定价策略',
    objectives: [
      '掌握价格弹性分析方法',
      '学习需求预测模型',
      '掌握定价优化技术',
      '学习利润最大化策略'
    ],
    tasks: [
      '加载和预处理销售和价格数据',
      '分析价格弹性',
      '建立需求预测模型',
      '优化定价策略',
      '评估优化效果'
    ],
    datasetType: 'sales',
    difficulty: 9,
    estimatedTime: '6小时',
    prerequisites: ['Pandas进阶', 'Scikit-learn进阶'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=price%20optimization%20analysis&image_size=landscape_4_3'
  },
  {
    id: 'project-10',
    title: '全渠道销售分析',
    description: '分析多渠道销售数据，优化渠道策略',
    level: 'advanced',
    category: '渠道分析',
    objectives: [
      '掌握多渠道数据整合方法',
      '学习渠道性能评估',
      '掌握归因模型应用',
      '学习渠道优化策略'
    ],
    tasks: [
      '加载和整合多渠道销售数据',
      '分析各渠道性能',
      '应用归因模型',
      '优化渠道资源分配',
      '制定渠道策略'
    ],
    datasetType: 'sales',
    difficulty: 10,
    estimatedTime: '6.5小时',
    prerequisites: ['Pandas进阶', '数据可视化进阶'],
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=omnichannel%20sales%20analysis&image_size=landscape_4_3'
  }
];

// 获取项目详情
export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};

// 按难度等级获取项目
export const getProjectsByLevel = (level: 'beginner' | 'intermediate' | 'advanced'): Project[] => {
  return projects.filter(project => project.level === level);
};
