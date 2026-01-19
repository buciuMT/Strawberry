import { mergeProps, Slider } from "@base-ui/react";
import React from "react";

export namespace SliderRoot {
  export interface Props extends Slider.Root.Props {}
}
export function SliderRoot({
  children,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: SliderRoot.Props) {
  const _values = React.useMemo(() => {
    if (value !== undefined) {
      return Array.isArray(value) ? value : [value];
    }
    if (defaultValue !== undefined) {
      return Array.isArray(defaultValue) ? defaultValue : [defaultValue];
    }
    return [min];
  }, [value, defaultValue, min]);

  return (
    <Slider.Root
      defaultValue={defaultValue}
      max={max}
      min={min}
      thumbAlignment="edge"
      value={value}
      {...mergeProps({ className: "strawberry-slider-root" }, props)}
    >
      {children}

      <Slider.Control className="strawberry-slider-control" data-slot="slider-control">
        <Slider.Track className="strawberry-slider-track" data-slot="slider-track">
          <Slider.Indicator
            className="strawberry-slider-indicator"
            data-slot="slider-indicator"
          />
          {Array.from({ length: _values.length }, (_, idx) => (
            <Slider.Thumb
              className="strawberry-slider-thumb"
              data-slot="slider-thumb"
              key={String(idx)}
            />
          ))}
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>
  );
}

export namespace SliderValue {
  export interface Props extends Slider.Value.Props {}
}
export function SliderValue(props: SliderValue.Props) {
  return <Slider.Value data-slot="slider-value" {...props} />;
}
