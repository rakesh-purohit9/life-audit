'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export type AuditModule =
  | 'wardrobe'
  | 'skincare'
  | 'diet'
  | 'fitness'
  | 'spending'
  | 'subscriptions'
  | 'hobbies'
  | 'home';

export type AuditDepth = 'quick' | 'standard' | 'deep';

export type OutputPreference = 'science' | 'minimalism' | 'budget' | 'luxury';

export interface ModuleData {
  items: Record<string, unknown>[];
  notes: string;
  completeness: number;
}

export interface AuditState {
  selectedModules: AuditModule[];
  depth: AuditDepth;
  preferences: OutputPreference[];
  moduleData: Partial<Record<AuditModule, ModuleData>>;
  currentStep: 'builder' | 'intake' | 'report' | 'plan';
}

interface AuditContextType {
  state: AuditState;
  selectModule: (module: AuditModule) => void;
  deselectModule: (module: AuditModule) => void;
  setDepth: (depth: AuditDepth) => void;
  togglePreference: (pref: OutputPreference) => void;
  setCurrentStep: (step: AuditState['currentStep']) => void;
  updateModuleData: (module: AuditModule, data: Partial<ModuleData>) => void;
  getModuleCompleteness: (module: AuditModule) => number;
  getTotalCompleteness: () => number;
  resetAudit: () => void;
}

const initialState: AuditState = {
  selectedModules: [],
  depth: 'standard',
  preferences: [],
  moduleData: {},
  currentStep: 'builder',
};

const AuditContext = createContext<AuditContextType | undefined>(undefined);

export function AuditProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuditState>(initialState);

  const selectModule = (module: AuditModule) => {
    setState((prev) => ({
      ...prev,
      selectedModules: [...prev.selectedModules, module],
    }));
  };

  const deselectModule = (module: AuditModule) => {
    setState((prev) => ({
      ...prev,
      selectedModules: prev.selectedModules.filter((m) => m !== module),
    }));
  };

  const setDepth = (depth: AuditDepth) => {
    setState((prev) => ({ ...prev, depth }));
  };

  const togglePreference = (pref: OutputPreference) => {
    setState((prev) => ({
      ...prev,
      preferences: prev.preferences.includes(pref)
        ? prev.preferences.filter((p) => p !== pref)
        : [...prev.preferences, pref],
    }));
  };

  const setCurrentStep = (step: AuditState['currentStep']) => {
    setState((prev) => ({ ...prev, currentStep: step }));
  };

  const updateModuleData = (module: AuditModule, data: Partial<ModuleData>) => {
    setState((prev) => ({
      ...prev,
      moduleData: {
        ...prev.moduleData,
        [module]: {
          items: [],
          notes: '',
          completeness: 0,
          ...prev.moduleData[module],
          ...data,
        },
      },
    }));
  };

  const getModuleCompleteness = (module: AuditModule): number => {
    return state.moduleData[module]?.completeness ?? 0;
  };

  const getTotalCompleteness = (): number => {
    if (state.selectedModules.length === 0) return 0;
    const total = state.selectedModules.reduce(
      (acc, module) => acc + getModuleCompleteness(module),
      0
    );
    return Math.round(total / state.selectedModules.length);
  };

  const resetAudit = () => {
    setState(initialState);
  };

  return (
    <AuditContext.Provider
      value={{
        state,
        selectModule,
        deselectModule,
        setDepth,
        togglePreference,
        setCurrentStep,
        updateModuleData,
        getModuleCompleteness,
        getTotalCompleteness,
        resetAudit,
      }}
    >
      {children}
    </AuditContext.Provider>
  );
}

export function useAudit() {
  const context = useContext(AuditContext);
  if (context === undefined) {
    throw new Error('useAudit must be used within an AuditProvider');
  }
  return context;
}
