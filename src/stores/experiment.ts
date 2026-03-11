import { defineStore } from 'pinia';
import { experiments } from '@/mock/data';

export const useExperimentStore = defineStore('experiment', { state: () => ({ records: experiments, selected: [] as string[] }) });
