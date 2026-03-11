import { defineStore } from 'pinia';

export const usePredictionStore = defineStore('prediction', {
  state: () => ({
    singleResult: null as null | { protein: number; confidence: string; quality: string; deviation: number },
    batchProgress: 0,
    batchRunning: false
  }),
  actions: {
    runSingle() { this.singleResult = { protein: Number((12 + Math.random() * 5).toFixed(2)), confidence: ['高', '中', '高'][Math.floor(Math.random() * 3)], quality: ['A', 'B'][Math.floor(Math.random() * 2)], deviation: Number((Math.random() * 0.8).toFixed(2)) }; },
    runBatch() {
      this.batchRunning = true; this.batchProgress = 0;
      const t = setInterval(() => { this.batchProgress += 8; if (this.batchProgress >= 100) { this.batchProgress = 100; this.batchRunning = false; clearInterval(t); } }, 250);
    }
  }
});
