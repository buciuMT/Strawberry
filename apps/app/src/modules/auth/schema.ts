import * as v from "valibot";
import { field } from "~/lib/field";

export const email = v.pipe(field, v.email("Please provide a valid email address."));
export const password = v.pipe(
  field,
  v.minLength(8, "Must be at least 8 characters long."),
  v.regex(/[a-z]/, "Must contain a lowercase letter (a-z)."),
  v.regex(/[A-Z]/, "Must contain an uppercase letter (A-Z)."),
  v.regex(/[0-9]/, "Must contain a number (0-9)."),
  v.regex(/[\W_]/, "Must contain a special character (e.g., !, @, #, ?)."),
);
