import { loadPyodide } from 'pyodide';

// 全局Pyodide实例
let pyodide: any = null;

// 初始化Pyodide，预装所需库
export async function initPyodide() {
  if (pyodide) return pyodide;
  pyodide = await loadPyodide({
    indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/'
  });
  // 预装核心库
  await pyodide.loadPackage([
    'pandas', 'numpy', 'matplotlib', 'seaborn', 'scikit-learn', 'mlxtend'
  ]);
  // 配置matplotlib，使其在前端渲染
  pyodide.runPython(`
    import matplotlib.pyplot as plt
    plt.rcParams['font.sans-serif'] = ['WenQuanYi Zen Hei']
    plt.ioff()
  `);
  return pyodide;
}

// 运行Python代码
export async function runPythonCode(code: string) {
  const py = await initPyodide();
  try {
    const result = await py.runPythonAsync(code);
    return { success: true, result };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

// 生成数据集示例
export async function generateDataset(datasetType: string) {
  const py = await initPyodide();
  try {
    let datasetCode = '';
    
    switch (datasetType) {
      case 'sales':
        datasetCode = `
import pandas as pd
import numpy as np
import random

# 生成销售数据集
np.random.seed(42)
dates = pd.date_range('2023-01-01', '2023-12-31', freq='D')
product_categories = ['电子产品', '服装', '食品', '家居用品', '办公用品']

# 生成数据
data = {
    '日期': dates,
    '产品类别': [random.choice(product_categories) for _ in range(len(dates))],
    '销售额': np.random.normal(1000, 200, len(dates)),
    '订单数': np.random.randint(10, 50, len(dates)),
    '客单价': np.random.normal(25, 5, len(dates))
}

df = pd.DataFrame(data)
df['销售额'] = df['销售额'].round(2)
df['客单价'] = df['客单价'].round(2)
print(df.head(20).to_string())
print('\n数据基本统计信息:')
print(df.describe().to_string())
`;
        break;
      case 'customer':
        datasetCode = `
import pandas as pd
import numpy as np
import random

# 生成客户行为数据集
np.random.seed(42)
customer_ids = range(1, 101)

# 生成数据
data = {
    '客户ID': [f'C{id:03d}' for id in customer_ids],
    '年龄': np.random.randint(18, 65, len(customer_ids)),
    '性别': [random.choice(['男', '女']) for _ in customer_ids],
    '会员等级': [random.choice(['普通', '银卡', '金卡', '钻石']) for _ in customer_ids],
    '消费次数': np.random.randint(1, 50, len(customer_ids)),
    '总消费金额': np.random.normal(5000, 2000, len(customer_ids)),
    '最近消费日期': pd.date_range('2023-01-01', '2023-12-31', periods=len(customer_ids))
}

df = pd.DataFrame(data)
df['总消费金额'] = df['总消费金额'].round(2)
print(df.head(20).to_string())
print('\n数据基本统计信息:')
print(df.describe().to_string())
`;
        break;
      default:
        datasetCode = `
import pandas as pd
import numpy as np

# 生成示例数据集
np.random.seed(42)
data = {
    'x': np.random.randn(100),
    'y': np.random.randn(100),
    'category': np.random.choice(['A', 'B', 'C'], 100)
}

df = pd.DataFrame(data)
print(df.head(20).to_string())
print('\n数据基本统计信息:')
print(df.describe().to_string())
`;
    }
    
    const result = await py.runPythonAsync(datasetCode);
    return { success: true, result };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
