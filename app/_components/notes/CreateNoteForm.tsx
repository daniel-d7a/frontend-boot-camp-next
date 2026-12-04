"use client";

import { createNoteFromObject } from "@/app/_lib/createNote";
import { noteSchema } from "@/app/_lib/schemas/noteSchema";
import { Field, Form, Formik } from "formik";

export default function CreateNoteForm() {
  /// loading state ✅
  // error state

  // const [state, action, isPending] = useActionState<any, FormData>(
  //   createNoteFromFormData,
  //   {},
  // );

  return (
    <>
      <div className="bg-slate-800 p-4">
        <Formik
          validationSchema={noteSchema}
          initialValues={{ title: "", content: "", main: "" }}
          onSubmit={async (values, { setErrors, resetForm }) => {
            const result = await createNoteFromObject(values);
            if (!result.success) {
              setErrors(result.errors);
            }
            resetForm();
          }}
        >
          {({ errors, isSubmitting }) => (
            <>
              <Form className="flex flex-col gap-4 items-start">
                <label className="flex flex-col gap-2 w-full">
                  Title
                  <Field
                    className="bg-slate-600 px-2 py-1 rounded-md"
                    name="title"
                    id="title"
                  />
                  {errors?.title && <span>{errors.title}</span>}
                </label>
                <label className="flex flex-col gap-2 w-full">
                  Content
                  <Field
                    as="textarea"
                    className="bg-slate-600 px-2 py-1 rounded-md"
                    id="content"
                    name="content"
                    rows={4}
                  />
                  {errors?.content && <span>{errors.content}</span>}
                </label>
                <button
                  type="submit"
                  className="px-2 py-1 rounded-md bg-slate-700 cursor-pointer"
                >
                  {isSubmitting ? "creating..." : "create"}
                </button>
                {/* <CreateNoteButton /> */}
              </Form>
              {typeof errors?.main == "string" && <span>{errors?.main}</span>}
            </>
          )}
        </Formik>
      </div>
    </>
  );
}
