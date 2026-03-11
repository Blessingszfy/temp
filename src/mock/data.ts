import type { DatasetSample, ExperimentRecord, ModelCardData, StatMetric, TrainingLog } from '@/types';

export const dashboardStats: StatMetric[] = [
  { key: 'samples', label: '总样本数', value: '12,840', trend: '+8.2%' },
  { key: 'bestR2', label: '最佳 R²', value: '0.963', trend: '+0.007', status: 'success' },
  { key: 'rmse', label: '最低 RMSE', value: '0.214', trend: '-3.1%', status: 'success' },
  { key: 'training', label: '训练状态', value: 'RUNNING', trend: 'Epoch 76/120', status: 'warning' },
  { key: 'models', label: '模型数量', value: '26', trend: '+2' },
  { key: 'recent', label: '近7日实验', value: '11', trend: '+4' }
];

export const experiments: ExperimentRecord[] = [
  { id: 'exp-01', name: 'SkipSymNet_SNV_SG_v3', model: 'SkipSymNet', preprocess: 'Baseline+SNV+SG', r2: 0.963, rmse: 0.214, mae: 0.171, createdAt: '2026-03-09 18:23', note: '关键吸收区间增强后性能显著提升。' },
  { id: 'exp-02', name: 'MultiFeatureCNN_Derivative2', model: 'MultiFeatureCNN', preprocess: 'SNV+SG+2ndDer', r2: 0.944, rmse: 0.249, mae: 0.194, createdAt: '2026-03-08 11:05', note: '二阶导提升弱峰识别。' },
  { id: 'exp-03', name: 'SkipSymNet_PHYSEL_ablation', model: 'SkipSymNet', preprocess: 'SNV+FeatureSelect', r2: 0.931, rmse: 0.273, mae: 0.212, createdAt: '2026-03-06 09:40', note: '去掉 attention 性能下降。' }
];

export const datasetSamples: DatasetSample[] = Array.from({ length: 18 }).map((_, i) => ({
  id: `S-${1000 + i}`,
  crop: ['小麦', '玉米', '大豆'][i % 3],
  protein: Number((11 + Math.random() * 7).toFixed(2)),
  moisture: Number((8 + Math.random() * 4).toFixed(2)),
  quality: ['A', 'B', 'C'][i % 3],
  split: ['train', 'val', 'test'][i % 3] as 'train' | 'val' | 'test'
}));

export const modelRepo: ModelCardData[] = [
  { id: 'm1', name: 'SkipSymNet_v3.2', params: '1.84M', flops: '3.7G', trainTime: '42m', r2: 0.963, status: 'best' },
  { id: 'm2', name: 'MultiFeatureCNN_v2.7', params: '2.15M', flops: '4.2G', trainTime: '58m', r2: 0.952, status: 'candidate' },
  { id: 'm3', name: 'BaselineSVR_v1', params: '0.12M', flops: '0.4G', trainTime: '11m', r2: 0.891, status: 'archived' }
];

export const initLogs: TrainingLog[] = [
  { time: '10:23:01', level: 'INFO', message: '加载数据集 WheatNIR_2026.csv，样本 12840。' },
  { time: '10:23:03', level: 'INFO', message: '预处理管线：Baseline→SNV→SG(window=11, poly=3)。' },
  { time: '10:23:06', level: 'SUCCESS', message: '模型 SkipSymNet 初始化完成，参数 1.84M。' }
];
