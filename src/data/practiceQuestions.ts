// 练习项目选择题测试数据
export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface ProjectQuestions {
  projectId: string;
  questions: Question[];
}

export const practiceQuestions: ProjectQuestions[] = [
  // 项目1：销售数据基础分析
  {
    projectId: 'project-1',
    questions: [
      {
        id: 'p1-q1',
        question: '在Pandas中，下列哪个函数用于读取CSV文件？',
        options: ['read_csv()', 'load_csv()', 'import_csv()', 'fetch_csv()'],
        correctAnswer: 0,
        explanation: 'Pandas提供了read_csv()函数用于读取CSV文件。'
      },
      {
        id: 'p1-q2',
        question: '以下哪个不是Pandas中的数据结构？',
        options: ['Series', 'DataFrame', 'Array', 'Panel'],
        correctAnswer: 2,
        explanation: 'Array不是Pandas中的数据结构，是NumPy中的数据结构。'
      },
      {
        id: 'p1-q3',
        question: '在Pandas中，使用哪个方法查看数据的前几行？',
        options: ['head()', 'top()', 'first()', 'preview()'],
        correctAnswer: 0,
        explanation: 'head()方法用于查看数据的前几行，默认显示前5行。'
      },
      {
        id: 'p1-q4',
        question: '以下哪个函数用于计算数据的平均值？',
        options: ['mean()', 'average()', 'avg()', 'median()'],
        correctAnswer: 0,
        explanation: 'mean()函数用于计算数据的平均值。'
      },
      {
        id: 'p1-q5',
        question: '在Matplotlib中，创建图表的基本函数是什么？',
        options: ['plt.plot()', 'plt.chart()', 'plt.graph()', 'plt.figure()'],
        correctAnswer: 3,
        explanation: 'plt.figure()用于创建一个新的图表。'
      },
      {
        id: 'p1-q6',
        question: '以下哪个方法用于处理数据中的缺失值？',
        options: ['dropna()', 'remove_null()', 'clean_data()', 'filter_na()'],
        correctAnswer: 0,
        explanation: 'dropna()方法用于删除包含缺失值的行或列。'
      },
      {
        id: 'p1-q7',
        question: '在Pandas中，使用哪个方法对数据进行分组？',
        options: ['groupby()', 'split()', 'partition()', 'segment()'],
        correctAnswer: 0,
        explanation: 'groupby()方法用于对数据进行分组。'
      },
      {
        id: 'p1-q8',
        question: '以下哪个图表类型适合展示时间序列数据？',
        options: ['折线图', '柱状图', '饼图', '散点图'],
        correctAnswer: 0,
        explanation: '折线图适合展示时间序列数据的趋势。'
      },
      {
        id: 'p1-q9',
        question: '在Pandas中，使用哪个操作符进行列选择？',
        options: ['[]', '()', '.', '$'],
        correctAnswer: 0,
        explanation: '使用方括号[]进行列选择，如df[\'column\']。'
      },
      {
        id: 'p1-q10',
        question: '以下哪个不是数据预处理的步骤？',
        options: ['数据清洗', '特征工程', '模型训练', '数据集成'],
        correctAnswer: 2,
        explanation: '模型训练不属于数据预处理步骤，属于模型构建阶段。'
      }
    ]
  },
  // 项目2：客户行为分析
  {
    projectId: 'project-2',
    questions: [
      {
        id: 'p2-q1',
        question: '在Pandas中，使用哪个方法对数据进行排序？',
        options: ['sort_values()', 'order()', 'sort()', 'arrange()'],
        correctAnswer: 0,
        explanation: 'sort_values()方法用于对数据进行排序。'
      },
      {
        id: 'p2-q2',
        question: '以下哪个方法用于计算数据的唯一值？',
        options: ['unique()', 'distinct()', 'unique_values()', 'distinct_values()'],
        correctAnswer: 0,
        explanation: 'unique()方法用于获取数据中的唯一值。'
      },
      {
        id: 'p2-q3',
        question: '在Pandas中，使用哪个方法进行数据透视表操作？',
        options: ['pivot_table()', 'pivot()', 'table()', 'cross_table()'],
        correctAnswer: 0,
        explanation: 'pivot_table()方法用于创建数据透视表。'
      },
      {
        id: 'p2-q4',
        question: '以下哪个图表类型适合展示分类数据的分布？',
        options: ['柱状图', '折线图', '散点图', '面积图'],
        correctAnswer: 0,
        explanation: '柱状图适合展示分类数据的分布。'
      },
      {
        id: 'p2-q5',
        question: '在Pandas中，使用哪个方法计算数据的频率？',
        options: ['value_counts()', 'count()', 'frequency()', 'count_values()'],
        correctAnswer: 0,
        explanation: 'value_counts()方法用于计算数据中各值的频率。'
      },
      {
        id: 'p2-q6',
        question: '以下哪个不是客户画像的维度？',
        options: ['人口统计特征', '消费行为', '地理位置', '股票价格'],
        correctAnswer: 3,
        explanation: '股票价格不属于客户画像的维度。'
      },
      {
        id: 'p2-q7',
        question: '在Matplotlib中，使用哪个方法添加图表标题？',
        options: ['plt.title()', 'plt.label()', 'plt.header()', 'plt.caption()'],
        correctAnswer: 0,
        explanation: 'plt.title()方法用于添加图表标题。'
      },
      {
        id: 'p2-q8',
        question: '以下哪个方法用于合并两个DataFrame？',
        options: ['merge()', 'join()', 'concat()', 'combine()'],
        correctAnswer: 0,
        explanation: 'merge()方法用于根据共同列合并两个DataFrame。'
      },
      {
        id: 'p2-q9',
        question: '在Pandas中，使用哪个方法进行数据聚合？',
        options: ['agg()', 'aggregate()', 'sum()', 'all of the above'],
        correctAnswer: 3,
        explanation: 'agg()、aggregate()和sum()都可以用于数据聚合。'
      },
      {
        id: 'p2-q10',
        question: '以下哪个不是客户分群的方法？',
        options: ['RFM分析', 'K-means聚类', '决策树', '线性回归'],
        correctAnswer: 3,
        explanation: '线性回归是预测方法，不是客户分群方法。'
      }
    ]
  },
  // 项目3：时间序列销售预测
  {
    projectId: 'project-3',
    questions: [
      {
        id: 'p3-q1',
        question: '以下哪个不是时间序列的组成部分？',
        options: ['趋势', '季节性', '周期性', '随机性', '线性性'],
        correctAnswer: 4,
        explanation: '线性性不是时间序列的基本组成部分。'
      },
      {
        id: 'p3-q2',
        question: '在Pandas中，使用哪个方法将列转换为日期时间类型？',
        options: ['to_datetime()', 'parse_date()', 'convert_to_date()', 'date_format()'],
        correctAnswer: 0,
        explanation: 'to_datetime()方法用于将列转换为日期时间类型。'
      },
      {
        id: 'p3-q3',
        question: '以下哪个方法用于计算移动平均值？',
        options: ['rolling().mean()', 'moving_average()', 'ma()', 'avg_rolling()'],
        correctAnswer: 0,
        explanation: 'rolling().mean()方法用于计算移动平均值。'
      },
      {
        id: 'p3-q4',
        question: '在时间序列分析中，ARIMA模型的参数(p,d,q)分别代表什么？',
        options: ['自回归阶数、差分阶数、移动平均阶数', '移动平均阶数、差分阶数、自回归阶数', '趋势阶数、季节性阶数、随机阶数', '以上都不对'],
        correctAnswer: 0,
        explanation: 'ARIMA模型的参数(p,d,q)分别代表自回归阶数、差分阶数、移动平均阶数。'
      },
      {
        id: 'p3-q5',
        question: '以下哪个不是时间序列预测的评估指标？',
        options: ['均方误差(MSE)', '平均绝对误差(MAE)', 'R平方值', '准确率(Accuracy)'],
        correctAnswer: 3,
        explanation: '准确率(Accuracy)主要用于分类问题，不是时间序列预测的评估指标。'
      },
      {
        id: 'p3-q6',
        question: '在Pandas中，使用哪个方法设置日期时间索引？',
        options: ['set_index()', 'index()', 'datetime_index()', 'set_datetime_index()'],
        correctAnswer: 0,
        explanation: 'set_index()方法用于设置日期时间索引。'
      },
      {
        id: 'p3-q7',
        question: '以下哪个图表类型适合展示时间序列的趋势？',
        options: ['折线图', '柱状图', '饼图', '散点图'],
        correctAnswer: 0,
        explanation: '折线图适合展示时间序列的趋势。'
      },
      {
        id: 'p3-q8',
        question: '在时间序列分析中，什么是季节性？',
        options: ['数据在固定时间间隔内的重复模式', '数据的长期增长或下降趋势', '数据的随机波动', '数据的周期性变化'],
        correctAnswer: 0,
        explanation: '季节性是指数据在固定时间间隔内的重复模式。'
      },
      {
        id: 'p3-q9',
        question: '以下哪个方法用于对时间序列数据进行重采样？',
        options: ['resample()', 'sample()', 'reindex()', 'reshape()'],
        correctAnswer: 0,
        explanation: 'resample()方法用于对时间序列数据进行重采样。'
      },
      {
        id: 'p3-q10',
        question: '在时间序列预测中，什么是过拟合？',
        options: ['模型过度适应训练数据，对新数据预测能力差', '模型不能很好地适应训练数据', '模型预测结果与实际值完全一致', '模型参数过多'],
        correctAnswer: 0,
        explanation: '过拟合是指模型过度适应训练数据，对新数据预测能力差。'
      }
    ]
  },
  // 项目4：产品关联分析
  {
    projectId: 'project-4',
    questions: [
      {
        id: 'p4-q1',
        question: '关联规则中的支持度(Support)是指什么？',
        options: ['同时购买A和B的交易数占总交易数的比例', '购买A的交易中同时购买B的比例', '购买B的交易中同时购买A的比例', '以上都不对'],
        correctAnswer: 0,
        explanation: '支持度是指同时购买A和B的交易数占总交易数的比例。'
      },
      {
        id: 'p4-q2',
        question: '关联规则中的置信度(Confidence)是指什么？',
        options: ['同时购买A和B的交易数占总交易数的比例', '购买A的交易中同时购买B的比例', '购买B的交易中同时购买A的比例', '以上都不对'],
        correctAnswer: 1,
        explanation: '置信度是指购买A的交易中同时购买B的比例。'
      },
      {
        id: 'p4-q3',
        question: '关联规则中的提升度(Lift)是指什么？',
        options: ['置信度与支持度的比值', '置信度与B的支持度的比值', '支持度与置信度的比值', '以上都不对'],
        correctAnswer: 1,
        explanation: '提升度是指置信度与B的支持度的比值，用于衡量A和B之间的关联强度。'
      },
      {
        id: 'p4-q4',
        question: 'Apriori算法的核心思想是什么？',
        options: ['频繁项集的子集也是频繁的', '频繁项集的超集也是频繁的', '非频繁项集的子集也是非频繁的', '非频繁项集的超集也是非频繁的'],
        correctAnswer: 3,
        explanation: 'Apriori算法的核心思想是：如果一个项集是非频繁的，那么它的所有超集也是非频繁的。'
      },
      {
        id: 'p4-q5',
        question: '在mlxtend库中，使用哪个函数生成关联规则？',
        options: ['apriori()', 'association_rules()', 'generate_rules()', 'rule_generator()'],
        correctAnswer: 1,
        explanation: 'association_rules()函数用于根据频繁项集生成关联规则。'
      },
      {
        id: 'p4-q6',
        question: '以下哪个不是关联分析的应用场景？',
        options: ['商品推荐', '购物篮分析', '欺诈检测', '客户分群'],
        correctAnswer: 3,
        explanation: '客户分群主要使用聚类算法，不是关联分析的主要应用场景。'
      },
      {
        id: 'p4-q7',
        question: '频繁项集的定义是什么？',
        options: ['支持度大于等于最小支持度阈值的项集', '置信度大于等于最小置信度阈值的项集', '提升度大于等于最小提升度阈值的项集', '以上都不对'],
        correctAnswer: 0,
        explanation: '频繁项集是指支持度大于等于最小支持度阈值的项集。'
      },
      {
        id: 'p4-q8',
        question: '在关联分析中，什么是项集？',
        options: ['一个或多个物品的集合', '一次交易中的所有物品', '数据库中的所有物品', '以上都不对'],
        correctAnswer: 0,
        explanation: '项集是指一个或多个物品的集合。'
      },
      {
        id: 'p4-q9',
        question: '以下哪个参数不是Apriori算法的参数？',
        options: ['min_support', 'min_confidence', 'max_len', 'n_jobs'],
        correctAnswer: 1,
        explanation: 'min_confidence不是Apriori算法的参数，是association_rules()函数的参数。'
      },
      {
        id: 'p4-q10',
        question: '关联规则A→B的含义是什么？',
        options: ['购买A的客户也会购买B', '购买B的客户也会购买A', 'A和B总是一起购买', '以上都不对'],
        correctAnswer: 0,
        explanation: '关联规则A→B的含义是：购买A的客户也会购买B。'
      }
    ]
  },
  // 项目5：客户流失预测
  {
    projectId: 'project-5',
    questions: [
      {
        id: 'p5-q1',
        question: '以下哪个不是分类模型？',
        options: ['逻辑回归', '决策树', 'K-means聚类', '支持向量机'],
        correctAnswer: 2,
        explanation: 'K-means聚类是无监督学习算法，不是分类模型。'
      },
      {
        id: 'p5-q2',
        question: '在Scikit-learn中，使用哪个函数将数据分为训练集和测试集？',
        options: ['train_test_split()', 'split_data()', 'data_split()', 'split_train_test()'],
        correctAnswer: 0,
        explanation: 'train_test_split()函数用于将数据分为训练集和测试集。'
      },
      {
        id: 'p5-q3',
        question: '以下哪个是分类模型的评估指标？',
        options: ['准确率(Accuracy)', '均方误差(MSE)', '平均绝对误差(MAE)', 'R平方值'],
        correctAnswer: 0,
        explanation: '准确率(Accuracy)是分类模型的评估指标。'
      },
      {
        id: 'p5-q4',
        question: '在特征工程中，什么是独热编码(One-Hot Encoding)？',
        options: ['将分类变量转换为二进制特征', '将连续变量离散化', '将文本变量向量化', '以上都不对'],
        correctAnswer: 0,
        explanation: '独热编码是将分类变量转换为二进制特征的方法。'
      },
      {
        id: 'p5-q5',
        question: '以下哪个不是处理不平衡数据的方法？',
        options: ['过采样', '欠采样', 'SMOTE', '标准化'],
        correctAnswer: 3,
        explanation: '标准化是特征缩放方法，不是处理不平衡数据的方法。'
      },
      {
        id: 'p5-q6',
        question: '在逻辑回归中，输出的是什么？',
        options: ['类别概率', '连续值', '离散值', '以上都不对'],
        correctAnswer: 0,
        explanation: '逻辑回归输出的是类别概率。'
      },
      {
        id: 'p5-q7',
        question: '以下哪个是决策树的优点？',
        options: ['易于解释', '训练速度快', '不需要特征缩放', '以上都是'],
        correctAnswer: 3,
        explanation: '决策树的优点包括易于解释、训练速度快、不需要特征缩放等。'
      },
      {
        id: 'p5-q8',
        question: '在Scikit-learn中，使用哪个方法训练模型？',
        options: ['fit()', 'train()', 'learn()', 'fit_model()'],
        correctAnswer: 0,
        explanation: 'fit()方法用于训练模型。'
      },
      {
        id: 'p5-q9',
        question: '以下哪个不是特征选择的方法？',
        options: ['相关性分析', '决策树特征重要性', '主成分分析(PCA)', 'K-means聚类'],
        correctAnswer: 3,
        explanation: 'K-means聚类是无监督学习算法，不是特征选择方法。'
      },
      {
        id: 'p5-q10',
        question: '在模型评估中，什么是混淆矩阵？',
        options: ['展示模型预测结果与实际结果的对比', '展示模型特征重要性', '展示模型训练过程', '以上都不对'],
        correctAnswer: 0,
        explanation: '混淆矩阵是展示模型预测结果与实际结果对比的矩阵。'
      }
    ]
  },
  // 项目6：销售数据分析仪表盘
  {
    projectId: 'project-6',
    questions: [
      {
        id: 'p6-q1',
        question: '以下哪个库不是Python中常用的数据可视化库？',
        options: ['Matplotlib', 'Seaborn', 'Plotly', 'NumPy'],
        correctAnswer: 3,
        explanation: 'NumPy是数值计算库，不是数据可视化库。'
      },
      {
        id: 'p6-q2',
        question: '在Matplotlib中，使用哪个方法创建子图？',
        options: ['subplot()', 'figure()', 'plot()', 'axes()'],
        correctAnswer: 0,
        explanation: 'subplot()方法用于创建子图。'
      },
      {
        id: 'p6-q3',
        question: '以下哪个图表类型适合展示数据的分布？',
        options: ['直方图', '折线图', '饼图', '散点图'],
        correctAnswer: 0,
        explanation: '直方图适合展示数据的分布。'
      },
      {
        id: 'p6-q4',
        question: '在Seaborn中，使用哪个函数创建热力图？',
        options: ['heatmap()', 'corrplot()', 'matrixplot()', 'heatmap_plot()'],
        correctAnswer: 0,
        explanation: 'heatmap()函数用于创建热力图。'
      },
      {
        id: 'p6-q5',
        question: '以下哪个不是数据可视化的最佳实践？',
        options: ['使用适当的图表类型', '使用过多的颜色', '添加清晰的标题和标签', '保持图表简洁'],
        correctAnswer: 1,
        explanation: '使用过多的颜色会使图表混乱，不是数据可视化的最佳实践。'
      },
      {
        id: 'p6-q6',
        question: '在Matplotlib中，使用哪个方法设置坐标轴标签？',
        options: ['xlabel()和ylabel()', 'xlable()和ylable()', 'x_axis()和y_axis()', 'axis_label()'],
        correctAnswer: 0,
        explanation: 'xlabel()和ylabel()方法用于设置坐标轴标签。'
      },
      {
        id: 'p6-q7',
        question: '以下哪个图表类型适合展示部分与整体的关系？',
        options: ['饼图', '柱状图', '折线图', '散点图'],
        correctAnswer: 0,
        explanation: '饼图适合展示部分与整体的关系。'
      },
      {
        id: 'p6-q8',
        question: '在数据可视化中，什么是颜色映射(Color Map)？',
        options: ['将数据值映射到颜色的规则', '图表中使用的颜色集合', '颜色的渐变效果', '以上都不对'],
        correctAnswer: 0,
        explanation: '颜色映射是将数据值映射到颜色的规则。'
      },
      {
        id: 'p6-q9',
        question: '以下哪个不是交互式数据可视化库？',
        options: ['Plotly', 'Bokeh', 'Matplotlib', 'Dash'],
        correctAnswer: 2,
        explanation: 'Matplotlib主要用于静态可视化，不是交互式数据可视化库。'
      },
      {
        id: 'p6-q10',
        question: '在数据可视化中，什么是仪表盘(Dashboard)？',
        options: ['多个相关图表的集合', '单个详细的图表', '数据的表格展示', '以上都不对'],
        correctAnswer: 0,
        explanation: '仪表盘是多个相关图表的集合，用于综合展示数据。'
      }
    ]
  },
  // 项目7：客户生命周期价值分析
  {
    projectId: 'project-7',
    questions: [
      {
        id: 'p7-q1',
        question: '客户生命周期价值(CLV)的定义是什么？',
        options: ['客户在整个生命周期内为企业带来的总价值', '客户的当前价值', '客户的未来价值', '以上都不对'],
        correctAnswer: 0,
        explanation: '客户生命周期价值(CLV)是指客户在整个生命周期内为企业带来的总价值。'
      },
      {
        id: 'p7-q2',
        question: '以下哪个不是计算CLV的方法？',
        options: ['历史CLV法', '预测CLV法', '分段CLV法', '线性回归法'],
        correctAnswer: 3,
        explanation: '线性回归法是预测方法，不是计算CLV的专用方法。'
      },
      {
        id: 'p7-q3',
        question: '在RFM分析中，R、F、M分别代表什么？',
        options: ['最近购买时间、购买频率、购买金额', '购买频率、最近购买时间、购买金额', '购买金额、最近购买时间、购买频率', '以上都不对'],
        correctAnswer: 0,
        explanation: '在RFM分析中，R代表最近购买时间(Recency)，F代表购买频率(Frequency)，M代表购买金额(Monetary)。'
      },
      {
        id: 'p7-q4',
        question: '以下哪个客户群体的CLV通常最高？',
        options: ['高价值、高忠诚度的客户', '低价值、高忠诚度的客户', '高价值、低忠诚度的客户', '低价值、低忠诚度的客户'],
        correctAnswer: 0,
        explanation: '高价值、高忠诚度的客户通常具有最高的CLV。'
      },
      {
        id: 'p7-q5',
        question: '以下哪个不是客户分群的维度？',
        options: ['人口统计特征', '消费行为', '地理位置', '股票价格'],
        correctAnswer: 3,
        explanation: '股票价格不属于客户分群的维度。'
      },
      {
        id: 'p7-q6',
        question: '在客户生命周期中，哪个阶段的客户获取成本最高？',
        options: ['获取阶段', '成长阶段', '成熟阶段', '衰退阶段'],
        correctAnswer: 0,
        explanation: '获取阶段的客户获取成本最高。'
      },
      {
        id: 'p7-q7',
        question: '以下哪个指标不是衡量客户忠诚度的指标？',
        options: ['复购率', '客户满意度', '客户流失率', '市场份额'],
        correctAnswer: 3,
        explanation: '市场份额是衡量企业在市场中地位的指标，不是衡量客户忠诚度的指标。'
      },
      {
        id: 'p7-q8',
        question: '在客户分群中，什么是VIP客户？',
        options: ['高价值、高忠诚度的客户', '低价值、高忠诚度的客户', '高价值、低忠诚度的客户', '低价值、低忠诚度的客户'],
        correctAnswer: 0,
        explanation: 'VIP客户通常是指高价值、高忠诚度的客户。'
      },
      {
        id: 'p7-q9',
        question: '以下哪个不是客户留存的策略？',
        options: ['个性化营销', '客户服务提升', '价格战', '忠诚度计划'],
        correctAnswer: 2,
        explanation: '价格战不是长期的客户留存策略，可能会损害企业利润。'
      },
      {
        id: 'p7-q10',
        question: '在计算CLV时，通常需要考虑哪些因素？',
        options: ['客户购买频率、平均购买金额、客户生命周期长度', '客户年龄、性别、地理位置', '产品价格、成本、利润率', '以上都不对'],
        correctAnswer: 0,
        explanation: '计算CLV时通常需要考虑客户购买频率、平均购买金额、客户生命周期长度等因素。'
      }
    ]
  },
  // 项目8：市场细分分析
  {
    projectId: 'project-8',
    questions: [
      {
        id: 'p8-q1',
        question: '以下哪个是聚类算法？',
        options: ['K-means', '逻辑回归', '决策树', '支持向量机'],
        correctAnswer: 0,
        explanation: 'K-means是聚类算法，其他选项是分类算法。'
      },
      {
        id: 'p8-q2',
        question: '在K-means聚类中，K代表什么？',
        options: ['聚类的数量', '迭代的次数', '距离的阈值', '以上都不对'],
        correctAnswer: 0,
        explanation: '在K-means聚类中，K代表聚类的数量。'
      },
      {
        id: 'p8-q3',
        question: '以下哪个不是聚类算法的评估指标？',
        options: ['轮廓系数(Silhouette Score)', ' Davies-Bouldin指数', 'Calinski-Harabasz指数', '准确率(Accuracy)'],
        correctAnswer: 3,
        explanation: '准确率(Accuracy)是分类算法的评估指标，不是聚类算法的评估指标。'
      },
      {
        id: 'p8-q4',
        question: '在聚类分析中，什么是特征选择？',
        options: ['选择对聚类有重要影响的特征', '选择聚类的数量', '选择聚类的初始中心点', '以上都不对'],
        correctAnswer: 0,
        explanation: '特征选择是选择对聚类有重要影响的特征。'
      },
      {
        id: 'p8-q5',
        question: '以下哪个不是降维技术？',
        options: ['主成分分析(PCA)', '线性判别分析(LDA)', 't-SNE', 'K-means'],
        correctAnswer: 3,
        explanation: 'K-means是聚类算法，不是降维技术。'
      },
      {
        id: 'p8-q6',
        question: '在K-means聚类中，如何选择初始中心点？',
        options: ['随机选择', '使用层次聚类的结果', '使用密度峰值', '以上都是'],
        correctAnswer: 3,
        explanation: 'K-means聚类中选择初始中心点的方法包括随机选择、使用层次聚类的结果、使用密度峰值等。'
      },
      {
        id: 'p8-q7',
        question: '以下哪个是层次聚类的方法？',
        options: ['凝聚式聚类', '分裂式聚类', '以上都是', '以上都不是'],
        correctAnswer: 2,
        explanation: '层次聚类包括凝聚式聚类（自底向上）和分裂式聚类（自顶向下）。'
      },
      {
        id: 'p8-q8',
        question: '在聚类分析中，什么是距离度量？',
        options: ['衡量数据点之间相似性的方法', '衡量聚类质量的方法', '衡量特征重要性的方法', '以上都不对'],
        correctAnswer: 0,
        explanation: '距离度量是衡量数据点之间相似性的方法。'
      },
      {
        id: 'p8-q9',
        question: '以下哪个距离度量方法不是常用的？',
        options: ['欧氏距离', '曼哈顿距离', '余弦相似度', '对数距离'],
        correctAnswer: 3,
        explanation: '对数距离不是常用的距离度量方法。'
      },
      {
        id: 'p8-q10',
        question: '在市场细分中，什么是细分市场？',
        options: ['具有相似需求和特征的客户群体', '不同产品的市场', '不同地区的市场', '以上都不对'],
        correctAnswer: 0,
        explanation: '细分市场是指具有相似需求和特征的客户群体。'
      }
    ]
  },
  // 项目9：价格优化分析
  {
    projectId: 'project-9',
    questions: [
      {
        id: 'p9-q1',
        question: '价格弹性的定义是什么？',
        options: ['需求量变化百分比与价格变化百分比的比值', '价格变化百分比与需求量变化百分比的比值', '销售额变化与价格变化的比值', '以上都不对'],
        correctAnswer: 0,
        explanation: '价格弹性是指需求量变化百分比与价格变化百分比的比值。'
      },
      {
        id: 'p9-q2',
        question: '如果价格弹性大于1，说明什么？',
        options: ['需求富有弹性', '需求缺乏弹性', '需求单位弹性', '以上都不对'],
        correctAnswer: 0,
        explanation: '如果价格弹性大于1，说明需求富有弹性，价格变化会导致需求量更大比例的变化。'
      },
      {
        id: 'p9-q3',
        question: '以下哪个不是定价策略？',
        options: ['成本加成定价', '竞争导向定价', '价值导向定价', '随机定价'],
        correctAnswer: 3,
        explanation: '随机定价不是常见的定价策略。'
      },
      {
        id: 'p9-q4',
        question: '在价格优化中，什么是需求曲线？',
        options: ['价格与需求量之间的关系', '价格与供给量之间的关系', '价格与成本之间的关系', '以上都不对'],
        correctAnswer: 0,
        explanation: '需求曲线是价格与需求量之间的关系曲线。'
      },
      {
        id: 'p9-q5',
        question: '以下哪个不是影响价格弹性的因素？',
        options: ['替代品的可得性', '产品的必要性', '消费者的收入水平', '产品的颜色'],
        correctAnswer: 3,
        explanation: '产品的颜色不是影响价格弹性的因素。'
      },
      {
        id: 'p9-q6',
        question: '在价格优化中，利润最大化的条件是什么？',
        options: ['边际收益等于边际成本', '边际收益大于边际成本', '边际收益小于边际成本', '以上都不对'],
        correctAnswer: 0,
        explanation: '利润最大化的条件是边际收益等于边际成本。'
      },
      {
        id: 'p9-q7',
        question: '以下哪个是动态定价的例子？',
        options: ['航空公司的票价随时间变化', '超市的固定价格', '政府的价格管制', '以上都不对'],
        correctAnswer: 0,
        explanation: '航空公司的票价随时间变化是动态定价的例子。'
      },
      {
        id: 'p9-q8',
        question: '在价格优化中，什么是价格歧视？',
        options: ['对不同客户收取不同价格', '对所有客户收取相同价格', '对同一客户收取不同价格', '以上都不对'],
        correctAnswer: 0,
        explanation: '价格歧视是指对不同客户收取不同价格。'
      },
      {
        id: 'p9-q9',
        question: '以下哪个不是价格优化的方法？',
        options: ['需求预测', '成本分析', '竞争分析', '员工培训'],
        correctAnswer: 3,
        explanation: '员工培训不是价格优化的方法。'
      },
      {
        id: 'p9-q10',
        question: '在价格弹性分析中，什么是交叉价格弹性？',
        options: ['一种产品的需求量变化与另一种产品价格变化的比值', '一种产品的价格变化与另一种产品需求量变化的比值', '一种产品的价格变化与另一种产品价格变化的比值', '以上都不对'],
        correctAnswer: 0,
        explanation: '交叉价格弹性是指一种产品的需求量变化与另一种产品价格变化的比值。'
      }
    ]
  },
  // 项目10：全渠道销售分析
  {
    projectId: 'project-10',
    questions: [
      {
        id: 'p10-q1',
        question: '全渠道销售的定义是什么？',
        options: ['通过多种渠道销售产品，提供一致的客户体验', '只通过线上渠道销售产品', '只通过线下渠道销售产品', '以上都不对'],
        correctAnswer: 0,
        explanation: '全渠道销售是指通过多种渠道销售产品，提供一致的客户体验。'
      },
      {
        id: 'p10-q2',
        question: '以下哪个不是销售渠道？',
        options: ['线上商城', '实体店', '电话销售', '产品研发'],
        correctAnswer: 3,
        explanation: '产品研发不是销售渠道。'
      },
      {
        id: 'p10-q3',
        question: '在全渠道销售中，什么是渠道整合？',
        options: ['将不同渠道的信息和流程整合，提供统一的客户体验', '将不同渠道的销售数据分开管理', '将不同渠道的产品分开销售', '以上都不对'],
        correctAnswer: 0,
        explanation: '渠道整合是指将不同渠道的信息和流程整合，提供统一的客户体验。'
      },
      {
        id: 'p10-q4',
        question: '以下哪个不是全渠道销售的挑战？',
        options: ['渠道数据整合', '库存管理', '客户体验一致性', '产品质量'],
        correctAnswer: 3,
        explanation: '产品质量不是全渠道销售特有的挑战。'
      },
      {
        id: 'p10-q5',
        question: '在归因模型中，什么是首次点击归因？',
        options: ['将转化归功于客户第一次接触的渠道', '将转化归功于客户最后一次接触的渠道', '将转化平均归功于所有接触的渠道', '以上都不对'],
        correctAnswer: 0,
        explanation: '首次点击归因是指将转化归功于客户第一次接触的渠道。'
      },
      {
        id: 'p10-q6',
        question: '以下哪个不是归因模型？',
        options: ['首次点击归因', '最后点击归因', '线性归因', '随机归因'],
        correctAnswer: 3,
        explanation: '随机归因不是常见的归因模型。'
      },
      {
        id: 'p10-q7',
        question: '在全渠道销售中，什么是O2O模式？',
        options: ['线上到线下(Online to Offline)模式', '线下到线上(Offline to Online)模式', '线上到线上(Online to Online)模式', '以上都不对'],
        correctAnswer: 0,
        explanation: 'O2O模式是指线上到线下(Online to Offline)模式。'
      },
      {
        id: 'p10-q8',
        question: '以下哪个指标不是衡量渠道性能的指标？',
        options: ['转化率', '客户获取成本', '客户满意度', '产品成本'],
        correctAnswer: 3,
        explanation: '产品成本不是衡量渠道性能的指标。'
      },
      {
        id: 'p10-q9',
        question: '在全渠道销售中，什么是库存可视化？',
        options: ['实时查看所有渠道的库存情况', '只查看线上渠道的库存情况', '只查看线下渠道的库存情况', '以上都不对'],
        correctAnswer: 0,
        explanation: '库存可视化是指实时查看所有渠道的库存情况。'
      },
      {
        id: 'p10-q10',
        question: '以下哪个不是全渠道销售的优势？',
        options: ['提高客户满意度', '增加销售机会', '降低运营成本', '提高客户忠诚度'],
        correctAnswer: 2,
        explanation: '全渠道销售可能会增加运营成本，而不是降低。'
      }
    ]
  }
];

// 获取项目的选择题
export const getQuestionsByProjectId = (projectId: string): Question[] => {
  const projectQuestions = practiceQuestions.find(pq => pq.projectId === projectId);
  return projectQuestions?.questions || [];
};
