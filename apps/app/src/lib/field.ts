import * as v from "valibot";

export const field = v.pipe(v.string(), v.nonEmpty("Please fill out this field"));
