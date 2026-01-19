import { mergeProps, Progress } from "@base-ui/react";

export namespace ProgressRoot {
  export interface Props extends Progress.Root.Props {}
}
export function ProgressRoot({ children, value, ...props }: ProgressRoot.Props) {
  return (
    <Progress.Root
      data-slot="progress"
      value={value}
      {...mergeProps({ className: "strawberry-progress-root" }, props)}
    >
      {children ? (
        children
      ) : (
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      )}
    </Progress.Root>
  );
}

export namespace ProgressLabel {
  export interface Props extends Progress.Label.Props {}
}
export function ProgressLabel(props: ProgressLabel.Props) {
  return (
    <Progress.Label
      data-slot="progress-label"
      {...mergeProps({ className: "strawberry-progress-label" }, props)}
    />
  );
}

export namespace ProgressTrack {
  export interface Props extends Progress.Track.Props {}
}
export function ProgressTrack(props: ProgressTrack.Props) {
  return (
    <Progress.Track
      data-slot="progress-track"
      {...mergeProps({ className: "strawberry-progress-track" }, props)}
    />
  );
}

export namespace ProgressIndicator {
  export interface Props extends Progress.Indicator.Props {}
}
export function ProgressIndicator(props: ProgressIndicator.Props) {
  return (
    <Progress.Indicator
      data-slot="progress-indicator"
      {...mergeProps({ className: "strawberry-progress-indicator" }, props)}
    />
  );
}

export namespace ProgressValue {
  export interface Props extends Progress.Value.Props {}
}
export function ProgressValue(props: ProgressValue.Props) {
  return (
    <Progress.Value
      data-slot="progress-value"
      {...mergeProps({ className: "strawberry-progress-value" }, props)}
    />
  );
}
