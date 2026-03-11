export interface StatMetric { key: string; label: string; value: string; trend: string; status?: 'success' | 'warning' | 'danger'; }
export interface ExperimentRecord { id: string; name: string; model: string; preprocess: string; r2: number; rmse: number; mae: number; createdAt: string; note: string; }
export interface ModelCardData { id: string; name: string; params: string; flops: string; trainTime: string; r2: number; status: 'best' | 'archived' | 'candidate'; }
export interface DatasetSample { id: string; crop: string; protein: number; moisture: number; quality: string; split: 'train' | 'val' | 'test'; }
export interface TrainingLog { time: string; level: 'INFO' | 'WARN' | 'SUCCESS'; message: string; }
