type TransitionStage = "initial" | "animate" | "exit";
type TransitionStageObject = Record<string, string | number>;
type TransitionObject = Record<TransitionStage, TransitionStageObject>;

type UseTransitionReturn = (
  transition: TransitionObject,
) => (node: HTMLElement | null) => (() => void) | undefined;

type UseTransitionOptions = {
  duration: number;
};

export type {
  TransitionObject,
  TransitionStage,
  TransitionStageObject,
  UseTransitionOptions,
  UseTransitionReturn,
};
