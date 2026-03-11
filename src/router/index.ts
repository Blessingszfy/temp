import { createRouter, createWebHistory } from 'vue-router';
import MainLayout from '@/layouts/MainLayout.vue';

const routes = [{ path: '/', component: MainLayout, children: [
  { path: '', component: () => import('@/views/DashboardView.vue'), meta: { title: '总览驾驶舱' } },
  { path: 'dataset', component: () => import('@/views/DatasetCenterView.vue'), meta: { title: '数据集中心' } },
  { path: 'preprocessing', component: () => import('@/views/PreprocessingStudioView.vue'), meta: { title: '预处理工坊' } },
  { path: 'training', component: () => import('@/views/TrainingCenterView.vue'), meta: { title: '模型训练中心' } },
  { path: 'experiments', component: () => import('@/views/ExperimentComparisonView.vue'), meta: { title: '实验对比中心' } },
  { path: 'prediction', component: () => import('@/views/PredictionCenterView.vue'), meta: { title: '在线预测中心' } },
  { path: 'explainability', component: () => import('@/views/ExplainabilityView.vue'), meta: { title: '光谱解释分析' } },
  { path: 'models', component: () => import('@/views/ModelRepositoryView.vue'), meta: { title: '模型仓库' } },
  { path: 'settings', component: () => import('@/views/SettingsView.vue'), meta: { title: '系统设置' } }
]}];

export default createRouter({ history: createWebHistory(), routes });
