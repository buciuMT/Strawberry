import { mergeProps, Toolbar } from "@base-ui/react";

export namespace ToolbarRoot {
  export interface Props extends Toolbar.Root.Props {}
}
export function ToolbarRoot(props: ToolbarRoot.Props) {
  return (
    <Toolbar.Root
      data-slot="toolbar"
      {...mergeProps({ className: "strawberry-toolbar-root" }, props)}
    />
  );
}

export namespace ToolbarButton {
  export interface Props extends Toolbar.Button.Props {}
}
export function ToolbarButton(props: ToolbarButton.Props) {
  return <Toolbar.Button data-slot="toolbar-button" {...props} />;
}

export namespace ToolbarLink {
  export interface Props extends Toolbar.Link.Props {}
}
export function ToolbarLink(props: ToolbarLink.Props) {
  return <Toolbar.Link data-slot="toolbar-link" {...props} />;
}

export namespace ToolbarInput {
  export interface Props extends Toolbar.Input.Props {}
}
export function ToolbarInput(props: ToolbarInput.Props) {
  return <Toolbar.Input data-slot="toolbar-input" {...props} />;
}

export namespace ToolbarGroup {
  export interface Props extends Toolbar.Group.Props {}
}
export function ToolbarGroup(props: ToolbarGroup.Props) {
  return (
    <Toolbar.Group
      data-slot="toolbar-group"
      {...mergeProps({ className: "strawberry-toolbar-group" }, props)}
    />
  );
}

export namespace ToolbarSeparator {
  export interface Props extends Toolbar.Separator.Props {}
}
export function ToolbarSeparator(props: ToolbarSeparator.Props) {
  return (
    <Toolbar.Separator
      data-slot="toolbar-separator"
      {...mergeProps({ className: "strawberry-toolbar-separator" }, props)}
    />
  );
}
