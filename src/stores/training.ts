import { defineStore } from 'pinia';
import { initLogs } from '@/mock/data';
import type { TrainingLog } from '@/types';

export const useTrainingStore = defineStore('training', {
  state: () => ({
    running: false,
    epoch: 0,
    totalEpoch: 120,
    trainLoss: 0.88,
    valLoss: 0.92,
    trainR2: 0.81,
    valR2: 0.79,
    bestR2: 0.79,
    lr: 0.001,
    logs: initLogs as TrainingLog[],
    timer: null as number | null
  }),
  actions: {
    start() {
      if (this.running) return;
      this.running = true;
      this.timer = window.setInterval(() => {
        if (this.epoch >= this.totalEpoch) return this.stop(true);
        this.epoch += 1;
        this.trainLoss = Math.max(0.12, this.trainLoss - Math.random() * 0.015);
        this.valLoss = Math.max(0.16, this.valLoss - Math.random() * 0.013);
        this.trainR2 = Math.min(0.98, this.trainR2 + Math.random() * 0.003);
        this.valR2 = Math.min(0.97, this.valR2 + Math.random() * 0.004);
        this.bestR2 = Math.max(this.bestR2, this.valR2);
        this.lr = Math.max(0.00002, this.lr * 0.992);
        this.logs.unshift({ time: new Date().toLocaleTimeString('zh-CN', { hour12: false }), level: 'INFO', message: `Epoch ${this.epoch}/${this.totalEpoch} train_loss=${this.trainLoss.toFixed(4)} val_R²=${this.valR2.toFixed(4)}` });
      }, 900);
    },
    stop(completed = false) {
      this.running = false;
      if (this.timer) clearInterval(this.timer);
      this.timer = null;
      this.logs.unshift({ time: new Date().toLocaleTimeString('zh-CN', { hour12: false }), level: completed ? 'SUCCESS' : 'WARN', message: completed ? '训练完成，最佳模型已入库。' : '训练已人工停止。' });
    },
    reset() {
      this.stop();
      this.epoch = 0; this.trainLoss = 0.88; this.valLoss = 0.92; this.trainR2 = 0.81; this.valR2 = 0.79; this.bestR2 = 0.79; this.lr = 0.001;
    }
  }
});
