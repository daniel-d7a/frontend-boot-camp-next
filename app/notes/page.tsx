import { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import CreateNoteForm from "../_components/notes/CreateNoteForm";
import { cookies } from "next/headers";

export const metadata: Metadata = {
  title: "Next app notes",
};

export default async function NotesPage({
  searchParams,
}: {
  searchParams: Promise<{ q: string }>;
}) {
  const search = await searchParams;

  return (
    <>
      <div className="m-20 ">
        <h1 className="text-3xl mb-6">Notes</h1>

        <form className="w-full flex gap-4">
          <input className="border-2 rounded-md px-2 py-1" name="q" />
          <button className="border-2 px-2 py-1 rounded-md cursor-pointer">
            search
          </button>
        </form>

        <Suspense fallback="loading notes list ...">
          <NotesList search={search.q ?? ""} />
        </Suspense>
        <CreateNoteForm />
      </div>
    </>
  );
}

// function NotesList() {

//   const [notesData, setNotesData] = useState<{ notes: Note[] }>({ notes: [] });
//   useEffect(() => {
//     getNotes().then((data) => setNotesData(data));
//   }, []);

//   // const notesData = getNotes();

//   return (
//     <ul>
//       {notesData.notes.map((n) => (
//         <li key={n.id}>{n.title}</li>
//       ))}
//     </ul>
//   );
// }
async function NotesList({ search }: { search: string }) {
  const notesData = await getNotes(search);

  return (
    <ul>
      {notesData.notes.map((n) => (
        <li className="py-3 px-1 hover:underline cursor-pointer" key={n.id}>
          <Link prefetch href={`/notes/${n.id}`}>{n.title}</Link>
        </li>
      ))}
    </ul>
  );
}

type Note = {
  id: number;
  user_id: number;
  title: string;
  category_id?: number;
  category_name?: string;
  created_at: string;
  updated_at: string;
};

async function getNotes(search: string) {

  const url = search.trim()
    ? `http://localhost:3000/api/notes?q=${search}`
    : "http://localhost:3000/api/notes";

  const token = (await cookies()).get("user_token")?.value
  
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  
  const data = await res.json();

  return data as { notes: Note[] };
}
