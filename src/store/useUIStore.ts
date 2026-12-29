import { create } from 'zustand';
import { ViewType, ToastMessage, Task, Reminder } from '../types';
import { generateUUID } from '../utils/id';

interface UIState {
  activeView: ViewType;
  mobileSidebarOpen: boolean;
  fullScreenMode: boolean;
  zenMode: boolean; // Alias
  taskModalOpen: boolean;
  editingTask: Task | null;
  initialTaskDueDate: string | null;
  taskViewModalOpen: boolean;
  viewingTask: Task | null;
  reminderModalOpen: boolean;
  editingReminder: Reminder | null;
  authModalOpen: boolean;
  authMode: 'signin' | 'signup';
  intentionModalOpen: boolean;
  profileModalOpen: boolean;
  shortcutsModalOpen: boolean;
  helpModalOpen: boolean;
  firstSessionTourOpen: boolean;
  commandPaletteOpen: boolean;
  eveningWrapUpModalOpen: boolean;
  toasts: ToastMessage[];

  setActiveView: (view: ViewType) => void;
  setMobileSidebarOpen: (open: boolean) => void;
  setFullScreenMode: (fullScreen: boolean) => void;
  toggleFullScreenMode: () => void;
  setZenMode: (zen: boolean) => void;
  toggleZenMode: () => void;
  openTaskModal: (task?: Task | null, initialDueDate?: string | null) => void;
  closeTaskModal: () => void;
  openViewTaskModal: (task: Task) => void;
  closeViewTaskModal: () => void;
  openReminderModal: (reminder?: Reminder | null) => void;
  closeReminderModal: () => void;
  openAuthModal: (mode?: 'signin' | 'signup') => void;
  closeAuthModal: () => void;
  openIntentionModal: () => void;
  closeIntentionModal: () => void;
  openProfileModal: () => void;
  closeProfileModal: () => void;
  openShortcutsModal: () => void;
  closeShortcutsModal: () => void;
  openHelpModal: () => void;
  closeHelpModal: () => void;
  openFirstSessionTour: () => void;
  closeFirstSessionTour: () => void;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  openEveningWrapUpModal: () => void;
  closeEveningWrapUpModal: () => void;

  showToast: (
    msg: string,
    type?: 'success' | 'error' | 'info',
    actionText?: string,
    onAction?: () => void,
    secondaryActionText?: string,
    onSecondaryAction?: () => void
  ) => void;
  dismissToast: (id: string) => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  activeView: 'landing',
  mobileSidebarOpen: false,
  fullScreenMode: false,
  zenMode: false,
  taskModalOpen: false,
  editingTask: null,
  initialTaskDueDate: null,
  taskViewModalOpen: false,
  viewingTask: null,
  reminderModalOpen: false,
  editingReminder: null,
  authModalOpen: false,
  authMode: 'signin',
  intentionModalOpen: false,
  profileModalOpen: false,
  shortcutsModalOpen: false,
  helpModalOpen: false,
  firstSessionTourOpen: false,
  commandPaletteOpen: false,
  eveningWrapUpModalOpen: false,
  toasts: [],

  setActiveView: (activeView) => {
    set({ activeView });
    // Do not overwrite window.location.hash if it contains active Supabase auth tokens
    const currentHash = window.location.hash;
    const hasAuthTokens =
      currentHash.includes('access_token=') ||
      currentHash.includes('type=recovery') ||
      currentHash.includes('error_description=');

    if (!hasAuthTokens) {
      window.location.hash = activeView;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  },

  setMobileSidebarOpen: (mobileSidebarOpen) => set({ mobileSidebarOpen }),
  setFullScreenMode: (fullScreenMode) => set({ fullScreenMode, zenMode: fullScreenMode }),
  toggleFullScreenMode: () => {
    const next = !get().fullScreenMode;
    set({ fullScreenMode: next, zenMode: next });
    get().showToast(next ? 'Full Screen Mode activated (Press F to exit)' : 'Full Screen Mode deactivated');
  },
  setZenMode: (zen) => get().setFullScreenMode(zen),
  toggleZenMode: () => get().toggleFullScreenMode(),

  openTaskModal: (editingTask = null, initialTaskDueDate = null) =>
    set({ taskModalOpen: true, editingTask, initialTaskDueDate }),
  closeTaskModal: () =>
    set({ taskModalOpen: false, editingTask: null, initialTaskDueDate: null }),

  openViewTaskModal: (viewingTask) =>
    set({ taskViewModalOpen: true, viewingTask }),
  closeViewTaskModal: () =>
    set({ taskViewModalOpen: false, viewingTask: null }),

  openReminderModal: (editingReminder = null) => set({ reminderModalOpen: true, editingReminder }),
  closeReminderModal: () => set({ reminderModalOpen: false, editingReminder: null }),

  openAuthModal: (authMode = 'signin') => set({ authModalOpen: true, authMode }),
  closeAuthModal: () => set({ authModalOpen: false }),

  openIntentionModal: () => set({ intentionModalOpen: true }),
  closeIntentionModal: () => set({ intentionModalOpen: false }),

  openProfileModal: () => set({ profileModalOpen: true }),
  closeProfileModal: () => set({ profileModalOpen: false }),

  openShortcutsModal: () => set({ shortcutsModalOpen: true }),
  closeShortcutsModal: () => set({ shortcutsModalOpen: false }),
  openHelpModal: () => set({ helpModalOpen: true }),
  closeHelpModal: () => set({ helpModalOpen: false }),

  openFirstSessionTour: () => set({ firstSessionTourOpen: true }),
  closeFirstSessionTour: () => set({ firstSessionTourOpen: false }),

  openCommandPalette: () => set({ commandPaletteOpen: true }),
  closeCommandPalette: () => set({ commandPaletteOpen: false }),

  openEveningWrapUpModal: () => set({ eveningWrapUpModalOpen: true }),
  closeEveningWrapUpModal: () => set({ eveningWrapUpModalOpen: false }),

  showToast: (message, type = 'success', actionText, onAction, secondaryActionText, onSecondaryAction) => {
    const id = generateUUID('toast');
    const newToast: ToastMessage = {
      id,
      message,
      type,
      actionText,
      onAction,
      secondaryActionText,
      onSecondaryAction
    };

    set((state) => ({ toasts: [...state.toasts, newToast] }));

    setTimeout(() => {
      get().dismissToast(id);
    }, 4500);
  },

  dismissToast: (id) => {
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
  }
}));
