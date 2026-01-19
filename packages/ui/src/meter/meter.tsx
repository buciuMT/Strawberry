import { Meter, mergeProps } from "@base-ui/react";

export namespace MeterRoot {
  export interface Props extends Meter.Root.Props {}
}
export function MeterRoot({ children, value, ...props }: Meter.Root.Props) {
  return (
    <Meter.Root
      value={value}
      {...mergeProps({ className: "strawberry-meter-root" }, props)}
    >
      {children ? (
        children
      ) : (
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      )}
    </Meter.Root>
  );
}

export namespace MeterLabel {
  export interface Props extends Meter.Label.Props {}
}
export function MeterLabel(props: MeterLabel.Props) {
  return (
    <Meter.Label
      data-slot="meter-label"
      {...mergeProps({ className: "strawberry-meter-label" }, props)}
    />
  );
}

export namespace MeterTrack {
  export interface Props extends Meter.Track.Props {}
}
export function MeterTrack(props: MeterTrack.Props) {
  return (
    <Meter.Track
      data-slot="meter-track"
      {...mergeProps({ className: "strawberry-meter-track" }, props)}
    />
  );
}

export namespace MeterIndicator {
  export interface Props extends Meter.Indicator.Props {}
}
export function MeterIndicator(props: MeterIndicator.Props) {
  return (
    <Meter.Indicator
      data-slot="meter-indicator"
      {...mergeProps({ className: "strawberry-meter-indicator" }, props)}
    />
  );
}

export namespace MeterValue {
  export interface Props extends Meter.Value.Props {}
}
export function MeterValue(props: MeterValue.Props) {
  return (
    <Meter.Value
      data-slot="meter-value"
      {...mergeProps({ className: "strawberry-meter-value" }, props)}
    />
  );
}
