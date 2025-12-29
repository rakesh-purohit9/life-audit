'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shirt,
  Apple,
  Droplets,
  Dumbbell,
  CreditCard,
  Clock,
  Home,
  Upload,
  Camera,
  List,
  FileText,
  Plus,
  X,
  Check,
  ChevronRight,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { AuditNav } from '@/components/layout';
import {
  Button,
  Badge,
  Card,
  Progress,
  CircularProgress,
  Modal,
} from '@/components/ui';
import { useAudit, AuditModule } from '@/stores/audit';
import { cn } from '@/lib/utils';

const moduleData: Record<
  AuditModule,
  {
    title: string;
    icon: typeof Shirt;
    uploadTypes: { id: string; label: string; icon: typeof Camera; hint: string }[];
  }
> = {
  wardrobe: {
    title: 'Wardrobe',
    icon: Shirt,
    uploadTypes: [
      { id: 'photos', label: 'Closet photos', icon: Camera, hint: 'Take photos of your closet sections' },
      { id: 'items', label: 'Item list', icon: List, hint: 'Add individual pieces with details' },
    ],
  },
  skincare: {
    title: 'Skincare',
    icon: Droplets,
    uploadTypes: [
      { id: 'products', label: 'Product photos', icon: Camera, hint: 'Photo your current products' },
      { id: 'routine', label: 'Routine builder', icon: List, hint: 'Map out your AM/PM routine' },
    ],
  },
  diet: {
    title: 'Diet',
    icon: Apple,
    uploadTypes: [
      { id: 'meals', label: 'Meal snapshots', icon: Camera, hint: 'Photo your meals for 3-7 days' },
      { id: 'preferences', label: 'Preferences', icon: List, hint: 'Dietary restrictions and goals' },
    ],
  },
  fitness: {
    title: 'Fitness',
    icon: Dumbbell,
    uploadTypes: [
      { id: 'schedule', label: 'Workout schedule', icon: List, hint: 'Your current training split' },
      { id: 'goals', label: 'Goals & history', icon: FileText, hint: 'Fitness goals and past injuries' },
    ],
  },
  spending: {
    title: 'Spending',
    icon: CreditCard,
    uploadTypes: [
      { id: 'transactions', label: 'Transaction export', icon: FileText, hint: 'Export from your bank' },
      { id: 'budget', label: 'Budget goals', icon: List, hint: 'Monthly targets by category' },
    ],
  },
  subscriptions: {
    title: 'Subscriptions',
    icon: CreditCard,
    uploadTypes: [
      { id: 'list', label: 'Subscription list', icon: List, hint: 'All recurring charges' },
      { id: 'usage', label: 'Usage notes', icon: FileText, hint: 'How often you use each' },
    ],
  },
  hobbies: {
    title: 'Hobbies & Time',
    icon: Clock,
    uploadTypes: [
      { id: 'activities', label: 'Activity list', icon: List, hint: 'Current hobbies and interests' },
      { id: 'schedule', label: 'Weekly schedule', icon: List, hint: 'How you spend your time' },
    ],
  },
  home: {
    title: 'Home Essentials',
    icon: Home,
    uploadTypes: [
      { id: 'inventory', label: 'Inventory photos', icon: Camera, hint: 'Key areas of your home' },
      { id: 'list', label: 'Essentials list', icon: List, hint: 'Household items and supplies' },
    ],
  },
};

interface UploadItem {
  id: string;
  name: string;
  type: string;
  status: 'uploading' | 'complete' | 'error';
  progress: number;
}

export default function IntakePage() {
  const router = useRouter();
  const { state, setCurrentStep, updateModuleData, getModuleCompleteness, getTotalCompleteness } = useAudit();
  const [activeModule, setActiveModule] = useState<AuditModule | null>(null);
  const [uploads, setUploads] = useState<Record<string, UploadItem[]>>({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeUploadType, setActiveUploadType] = useState<string | null>(null);

  useEffect(() => {
    setCurrentStep('intake');
    if (state.selectedModules.length > 0 && !activeModule) {
      setActiveModule(state.selectedModules[0]);
    }
  }, [setCurrentStep, state.selectedModules, activeModule]);

  const getModuleStatus = (moduleId: AuditModule): 'not-started' | 'in-progress' | 'complete' => {
    const completeness = getModuleCompleteness(moduleId);
    if (completeness === 0) return 'not-started';
    if (completeness >= 100) return 'complete';
    return 'in-progress';
  };

  const simulateUpload = useCallback((moduleId: AuditModule, fileName: string) => {
    const uploadId = Math.random().toString(36).substr(2, 9);
    const key = `${moduleId}-${activeUploadType}`;

    setUploads((prev) => ({
      ...prev,
      [key]: [
        ...(prev[key] || []),
        { id: uploadId, name: fileName, type: activeUploadType || '', status: 'uploading', progress: 0 },
      ],
    }));

    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setUploads((prev) => ({
          ...prev,
          [key]: prev[key].map((u) =>
            u.id === uploadId ? { ...u, status: 'complete' as const, progress: 100 } : u
          ),
        }));
        // Update module completeness
        const currentUploads = Object.keys(uploads).filter((k) => k.startsWith(moduleId)).length;
        const newCompleteness = Math.min(100, (currentUploads + 1) * 25);
        updateModuleData(moduleId, { completeness: newCompleteness });
      } else {
        setUploads((prev) => ({
          ...prev,
          [key]: prev[key].map((u) => (u.id === uploadId ? { ...u, progress } : u)),
        }));
      }
    }, 200);
  }, [activeUploadType, updateModuleData, uploads]);

  const handleFileSelect = (moduleId: AuditModule) => {
    // Simulate file selection
    const fakeFiles = ['photo_1.jpg', 'photo_2.jpg', 'list.csv'];
    const randomFile = fakeFiles[Math.floor(Math.random() * fakeFiles.length)];
    simulateUpload(moduleId, randomFile);
    setShowAddModal(false);
  };

  const canGenerateReport = getTotalCompleteness() >= 50;

  if (state.selectedModules.length === 0) {
    return (
      <>
        <AuditNav />
        <main className="min-h-screen pt-20 flex items-center justify-center bg-background">
          <div className="text-center p-8">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-surface-hover flex items-center justify-center mb-4">
              <AlertCircle className="w-8 h-8 text-text-muted" />
            </div>
            <h1 className="text-xl font-semibold text-text-primary mb-2">
              No modules selected
            </h1>
            <p className="text-text-secondary mb-6">
              Please go back and select at least 2 modules to audit.
            </p>
            <Link href="/builder">
              <Button>Go to Builder</Button>
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <AuditNav />
      <main className="min-h-screen pt-20 pb-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            {/* Left Rail - Module Navigation */}
            <div className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-24 space-y-2">
                <h2 className="text-sm font-medium text-text-muted mb-4 px-3">
                  Modules
                </h2>
                {state.selectedModules.map((moduleId) => {
                  const module = moduleData[moduleId];
                  const status = getModuleStatus(moduleId);
                  const completeness = getModuleCompleteness(moduleId);

                  return (
                    <button
                      key={moduleId}
                      onClick={() => setActiveModule(moduleId)}
                      className={cn(
                        'w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left',
                        activeModule === moduleId
                          ? 'bg-surface border border-accent-mint'
                          : 'hover:bg-surface-hover'
                      )}
                    >
                      <div
                        className={cn(
                          'w-10 h-10 rounded-lg flex items-center justify-center shrink-0',
                          status === 'complete'
                            ? 'bg-status-success-muted'
                            : status === 'in-progress'
                            ? 'bg-accent-mint-muted'
                            : 'bg-surface-hover'
                        )}
                      >
                        {status === 'complete' ? (
                          <Check className="w-5 h-5 text-status-success" />
                        ) : (
                          <module.icon
                            className={cn(
                              'w-5 h-5',
                              status === 'in-progress'
                                ? 'text-accent-mint'
                                : 'text-text-muted'
                            )}
                          />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-text-primary truncate">
                          {module.title}
                        </div>
                        <div className="text-xs text-text-muted">
                          {status === 'not-started' && 'Not started'}
                          {status === 'in-progress' && `${completeness}% complete`}
                          {status === 'complete' && 'Complete'}
                        </div>
                      </div>
                      <ChevronRight
                        className={cn(
                          'w-4 h-4 shrink-0',
                          activeModule === moduleId
                            ? 'text-accent-mint'
                            : 'text-text-muted'
                        )}
                      />
                    </button>
                  );
                })}

                <div className="mt-6 pt-6 border-t border-border">
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={() => {
                      const currentIndex = state.selectedModules.indexOf(activeModule!);
                      const incompleteModule = state.selectedModules.find(
                        (m, i) => i > currentIndex && getModuleCompleteness(m) < 100
                      );
                      if (incompleteModule) setActiveModule(incompleteModule);
                    }}
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Resume where you left off
                  </Button>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 min-w-0">
              {activeModule && (
                <motion.div
                  key={activeModule}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="mb-8">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-accent-mint-muted flex items-center justify-center">
                        {(() => {
                          const Icon = moduleData[activeModule].icon;
                          return <Icon className="w-6 h-6 text-accent-mint" />;
                        })()}
                      </div>
                      <div>
                        <h1 className="text-2xl font-bold text-text-primary">
                          {moduleData[activeModule].title}
                        </h1>
                        <p className="text-text-secondary">
                          Add your data using the options below
                        </p>
                      </div>
                      <div className="ml-auto">
                        <CircularProgress
                          value={getModuleCompleteness(activeModule)}
                          size={60}
                        />
                      </div>
                    </div>
                    <Progress
                      value={getModuleCompleteness(activeModule)}
                      variant="gradient"
                      size="sm"
                    />
                  </div>

                  {/* Upload Type Cards */}
                  <div className="grid sm:grid-cols-2 gap-4 mb-8">
                    {moduleData[activeModule].uploadTypes.map((uploadType) => {
                      const key = `${activeModule}-${uploadType.id}`;
                      const typeUploads = uploads[key] || [];

                      return (
                        <Card
                          key={uploadType.id}
                          variant="upload"
                          hoverable
                          className="cursor-pointer"
                          onClick={() => {
                            setActiveUploadType(uploadType.id);
                            setShowAddModal(true);
                          }}
                        >
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-xl bg-surface-hover flex items-center justify-center shrink-0">
                              <uploadType.icon className="w-6 h-6 text-text-muted" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-medium text-text-primary">
                                {uploadType.label}
                              </h3>
                              <p className="mt-1 text-sm text-text-secondary">
                                {uploadType.hint}
                              </p>
                              {typeUploads.length > 0 && (
                                <div className="mt-3 flex items-center gap-2">
                                  <Badge variant="quickWin">
                                    {typeUploads.filter((u) => u.status === 'complete').length} items
                                  </Badge>
                                </div>
                              )}
                            </div>
                            <Plus className="w-5 h-5 text-text-muted shrink-0" />
                          </div>
                        </Card>
                      );
                    })}
                  </div>

                  {/* Uploaded Items */}
                  {Object.entries(uploads)
                    .filter(([key]) => key.startsWith(activeModule))
                    .map(([key, items]) => (
                      <div key={key} className="mb-6">
                        <h3 className="text-sm font-medium text-text-muted mb-3">
                          {key.split('-')[1]}
                        </h3>
                        <div className="space-y-2">
                          <AnimatePresence>
                            {items.map((item) => (
                              <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="flex items-center gap-3 p-3 rounded-xl bg-surface border border-border"
                              >
                                <div
                                  className={cn(
                                    'w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
                                    item.status === 'complete'
                                      ? 'bg-status-success-muted'
                                      : item.status === 'error'
                                      ? 'bg-status-risk-muted'
                                      : 'bg-accent-mint-muted'
                                  )}
                                >
                                  {item.status === 'complete' && (
                                    <Check className="w-4 h-4 text-status-success" />
                                  )}
                                  {item.status === 'error' && (
                                    <X className="w-4 h-4 text-status-risk" />
                                  )}
                                  {item.status === 'uploading' && (
                                    <Upload className="w-4 h-4 text-accent-mint animate-pulse" />
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="text-sm text-text-primary truncate">
                                    {item.name}
                                  </div>
                                  {item.status === 'uploading' && (
                                    <Progress
                                      value={item.progress}
                                      size="sm"
                                      className="mt-1"
                                    />
                                  )}
                                </div>
                                <button className="p-1 text-text-muted hover:text-status-risk transition-colors">
                                  <X className="w-4 h-4" />
                                </button>
                              </motion.div>
                            ))}
                          </AnimatePresence>
                        </div>
                      </div>
                    ))}

                  {/* Confidence Meter */}
                  <Card className="mt-8 p-4">
                    <div className="flex items-center gap-4">
                      <CircularProgress
                        value={getModuleCompleteness(activeModule)}
                        size={48}
                        strokeWidth={4}
                        variant={
                          getModuleCompleteness(activeModule) >= 75
                            ? 'success'
                            : getModuleCompleteness(activeModule) >= 50
                            ? 'warning'
                            : 'default'
                        }
                      />
                      <div>
                        <h4 className="text-sm font-medium text-text-primary">
                          Confidence meter
                        </h4>
                        <p className="text-xs text-text-muted mt-0.5">
                          {getModuleCompleteness(activeModule) < 25 &&
                            'Add more data for better analysis'}
                          {getModuleCompleteness(activeModule) >= 25 &&
                            getModuleCompleteness(activeModule) < 50 &&
                            'Good start! A bit more data will help'}
                          {getModuleCompleteness(activeModule) >= 50 &&
                            getModuleCompleteness(activeModule) < 75 &&
                            'Nice! Almost ready for great insights'}
                          {getModuleCompleteness(activeModule) >= 75 &&
                            'Excellent! Ready for comprehensive analysis'}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border p-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            <Link href="/builder">
              <Button variant="ghost">Back to Builder</Button>
            </Link>
            <div className="flex items-center gap-4">
              <div className="hidden sm:block text-sm text-text-muted">
                {getTotalCompleteness()}% complete
              </div>
              <Button
                onClick={() => router.push('/report')}
                disabled={!canGenerateReport}
              >
                Generate report
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </main>

      {/* Add Item Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title={`Add ${activeUploadType}`}
      >
        <div className="space-y-4">
          <Card
            variant="upload"
            hoverable
            className="cursor-pointer"
            onClick={() => activeModule && handleFileSelect(activeModule)}
          >
            <div className="flex flex-col items-center py-8">
              <div className="w-16 h-16 rounded-2xl bg-accent-mint-muted flex items-center justify-center mb-4">
                <Upload className="w-8 h-8 text-accent-mint" />
              </div>
              <p className="text-text-primary font-medium">
                Drop files here or click to upload
              </p>
              <p className="text-sm text-text-muted mt-1">
                Supports JPG, PNG, CSV, PDF
              </p>
            </div>
          </Card>
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-border" />
            <span className="text-sm text-text-muted">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => activeModule && handleFileSelect(activeModule)}
          >
            <Camera className="w-4 h-4 mr-2" />
            Take a photo
          </Button>
        </div>
      </Modal>
    </>
  );
}
