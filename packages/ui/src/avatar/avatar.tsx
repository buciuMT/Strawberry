import { Avatar, mergeProps } from "@base-ui/react";

export namespace AvatarRoot {
  export interface Props extends Avatar.Root.Props {}
}
export function AvatarRoot(props: AvatarRoot.Props) {
  return (
    <Avatar.Root
      data-slot="avatar"
      {...mergeProps({ className: "strawberry-avatar-root" }, props)}
    />
  );
}

export namespace AvatarImage {
  export interface Props extends Avatar.Image.Props {}
}
export function AvatarImage(props: AvatarImage.Props) {
  return (
    <Avatar.Image
      data-slot="avatar-image"
      {...mergeProps({ className: "strawberry-avatar-image" }, props)}
    />
  );
}

export namespace AvatarFallback {
  export interface Props extends Avatar.Fallback.Props {}
}
export function AvatarFallback(props: AvatarFallback.Props) {
  return (
    <Avatar.Fallback
      data-slot="avatar-fallback"
      {...mergeProps({ className: "strawberry-avatar-fallback" }, props)}
    />
  );
}
