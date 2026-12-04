import * as yup from "yup";

export const noteSchema = yup.object({
  title: yup.string().required("title is required"),
  content: yup.string().max(1000),
});
