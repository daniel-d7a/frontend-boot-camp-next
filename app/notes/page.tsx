import { cacheLife, cacheTag } from "next/cache";
import { Suspense } from "react";
import CreateNoteForm from "../_components/notes/CreateNoteForm";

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
        <li key={n.id}>{n.title}</li>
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
  "use cache";
  cacheLife("seconds");
  cacheTag("notes");

  await new Promise((res) => setTimeout(res, 3000));

  const url = search.trim()
    ? `http://localhost:3000/api/notes?q=${search}`
    : "http://localhost:3000/api/notes";

  const res = await fetch(url);
  const data = await res.json();

  return data as { notes: Note[] };
}
