import React from 'react';
import { useUIStore } from '../../store/useUIStore';
import { Modal } from '../common/Modal';
import { BookOpen, CalendarDays, CheckSquare, Bell, Timer, Settings } from 'lucide-react';

const helpSections = [
  {
    title: 'Plan your day',
    text: 'Add a task from Daily Overview or Tasks. Set its due date to today for it to appear in today’s plan.',
    view: 'daily' as const,
    action: 'Open Daily Overview',
    icon: CalendarDays
  },
  {
    title: 'Manage tasks',
    text: 'Use quick add for a fast entry, or New Task for the full task form. Search, sort, filter, and switch between list and calendar views.',
    view: 'tasks' as const,
    action: 'Open Tasks',
    icon: CheckSquare
  },
  {
    title: 'Set reminders',
    text: 'Create a reminder, choose when it should alert you, and set a repeat schedule if needed.',
    view: 'reminders' as const,
    action: 'Open Reminders',
    icon: Bell
  },
  {
    title: 'Start a focus session',
    text: 'Choose a duration, optionally select a task, then start the timer. Soundscapes are optional.',
    view: 'focus' as const,
    action: 'Open Focus Timer',
    icon: Timer
  }
];

export const HelpGuideModal: React.FC = () => {
  const isOpen = useUIStore((state) => state.helpModalOpen);
  const close = useUIStore((state) => state.closeHelpModal);
  const setActiveView = useUIStore((state) => state.setActiveView);

  return (
    <Modal
      isOpen={isOpen}
      onClose={close}
      title="How Planr works"
      titleId="help-guide-title"
      ariaDescribedById="help-guide-intro"
      maxWidthClass="max-w-2xl"
      icon={<BookOpen className="w-5 h-5 text-tertiary" aria-hidden="true" />}
    >
      <div className="space-y-5">
        <p id="help-guide-intro" className="text-sm text-secondary">
          A quick guide to the main parts of your planner.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {helpSections.map(({ title, text, view, action, icon: Icon }) => (
            <section key={view} className="rounded-xl border border-outline-subtle bg-surface-low p-4 space-y-3">
              <div className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-tertiary" aria-hidden="true" />
                <h3 className="font-serif text-base font-semibold text-on-surface">{title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-secondary">{text}</p>
              <button
                type="button"
                onClick={() => {
                  close();
                  setActiveView(view);
                }}
                className="min-h-10 text-sm font-semibold text-primary underline underline-offset-2 hover:text-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container rounded"
              >
                {action}
              </button>
            </section>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            close();
            setActiveView('settings');
          }}
          className="inline-flex items-center gap-2 min-h-10 text-sm font-semibold text-primary underline underline-offset-2 hover:text-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container rounded"
        >
          <Settings className="w-4 h-4" aria-hidden="true" />
          Open Settings
        </button>
      </div>
    </Modal>
  );
};
