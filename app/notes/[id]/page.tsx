import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const note = await getNote(id);

  return {
    title: `note ${note.title}`,
  };
}

export async function generateStaticParams() {
  const data = await getNotes();
  return data.notes.map((n) => ({ id: String(n.id) }));
}

export default async function SingleNotesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const note = await getNote(id);

  console.log("note", note);

  return (
    <>
      <div className="m-20 ">
        <h1 className="text-3xl mb-6">title: {note.title}</h1>
        <p>content: {note.content ?? "-- no content --"}</p>
      </div>
    </>
  );
}

type Note = {
  id: number;
  user_id: number;
  title: string;
  content: string;
  category_id?: number;
  category_name?: string;
  created_at: string;
  updated_at: string;
};

async function getNote(id: string) {
  const url = `http://localhost:3000/api/notes/${id}`;

  const res = await fetch(url);
  const data = await res.json();

  return data.note as Note;
}

async function getNotes() {
  const url = "http://localhost:3000/api/notes";

  const res = await fetch(url);
  const data = await res.json();

  return data as { notes: Note[] };
}
