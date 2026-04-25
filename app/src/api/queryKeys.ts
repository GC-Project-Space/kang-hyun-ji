export const keys = {
  me: {
    detail: () => ['me'] as const,
  },
  diaries: {
    all: () => ['diaries'] as const,
    list: () => ['diaries', 'list'] as const,
    detail: (id: number) => ['diaries', id] as const,
  },
  creatures: {
    all: () => ['creatures'] as const,
    list: () => ['creatures', 'list'] as const,
  },
  collection: {
    all: () => ['collection'] as const,
    list: () => ['collection', 'list'] as const,
  },
  achievements: {
    all: () => ['achievements'] as const,
    list: () => ['achievements', 'list'] as const,
  },
}
