import { Button } from "@strawberry/ui";

import Moon from "~icons/iconoir/half-moon";
import Laptop from "~icons/iconoir/laptop";
import Sun from "~icons/iconoir/sun-light";

import { theme } from ".";

export function ThemeToggle() {
  const ctx = theme.use();

  return (
    <Button
      type="button"
      square
      onClick={(evt) => {
        evt.preventDefault();
        evt.stopPropagation();
        ctx.toggle();
      }}
    >
      <Moon className="hidden dark:not-auto:block" />
      <Sun className="light:not-auto:block hidden" />
      <Laptop className="auto:block hidden" />
    </Button>
  );
}
