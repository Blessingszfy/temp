import { defineStore } from 'pinia';
import { datasetSamples } from '@/mock/data';

export const useDatasetStore = defineStore('dataset', {
  state: () => ({
    loading: false,
    samples: datasetSamples,
    healthScore: 91
  })
});
