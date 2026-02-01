import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { GenerateOptions, Mode } from "../types";
import { generateImg2Img, generateText2Img } from "../services/api";

interface GenerateTask {
  id: string;
  prompt: string;
  mode: Mode;
  options: GenerateOptions;
  status: "pending" | "running" | "done" | "error";
  images: string[];
  error?: string;
  createdAt: number;
  duration?: number;
  tokens?: number;
  uploadUrl?: string;
  styleMode?: string;
}

interface GenerateStore {
  tasks: GenerateTask[];
  currentTaskId: string | null;
  editingTaskId: string | null;
  
  // Actions
  startGenerate: (
    prompt: string,
    mode: Mode,
    options: GenerateOptions,
    uploadUrl?: string,
    styleMode?: string
  ) => Promise<void>;
  
  getCurrentTask: () => GenerateTask | undefined;
  setCurrentTaskId: (id: string) => void;
  setEditingTaskId: (id: string | null) => void;
  clearTasks: () => void;
}

export const useGenerateStore = create<GenerateStore>()(
  persist(
    (set, get) => ({
      tasks: [],
      currentTaskId: null,
      editingTaskId: null,

      startGenerate: async (prompt, mode, options, uploadUrl, styleMode) => {
    if (get().tasks.some((t) => t.status === "running")) {
      return;
    }
    const taskId = `task-${Date.now()}`;
    const task: GenerateTask = {
      id: taskId,
      prompt,
      mode,
      options,
      status: "running",
      images: [],
      createdAt: Date.now(),
      uploadUrl,
      styleMode,
    };

    set((state) => ({
      tasks: [task, ...state.tasks].slice(0, 20), // 保留最近20个任务
      currentTaskId: taskId,
    }));

    try {
      const promptText = prompt;
      const result =
        mode === "text2img"
          ? await generateText2Img(promptText, options)
          : await generateImg2Img(promptText, uploadUrl!, options, styleMode);

      set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === taskId
            ? { ...t, status: "done" as const, images: result.images, duration: result.duration, tokens: result.tokens }
            : t
        ),
      }));
    } catch (e: any) {
      set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === taskId
            ? { ...t, status: "error" as const, error: e?.message || "生成失败" }
            : t
        ),
      }));
      throw e;
    }
  },

  getCurrentTask: () => {
    const { tasks, currentTaskId } = get();
    return tasks.find((t) => t.id === currentTaskId);
  },

  setCurrentTaskId: (id: string) => set({ currentTaskId: id }),

  setEditingTaskId: (id: string | null) => set({ editingTaskId: id }),

      clearTasks: () => set({ tasks: [], currentTaskId: null }),
    }),
    {
      name: "generate-store",
    }
  )
);
