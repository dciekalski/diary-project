// App.jsx — the top of your component tree, and yours to write.
//
// The markers below name requirements from README.md. They are here so the
// brief, your Issues, the agent and this file all use the same words for the
// same thing — nothing reads them, and you can move or delete them once the
// code they name exists.
//
// What lives here is your decision. The suggested tree in the README puts the
// entries, the selected entry and the modal flags in this file; that is one
// answer, not the answer.

// FR006 — Add Entry button.
// Something on the page opens the entry-creation modal, and whether that modal
// is open is held in state rather than in the DOM.

// FR012 — Load entries on startup.
// When the app first mounts, the entries already in localStorage are read and
// rendered. A refresh should show the same diary, not an empty one.
import { useState } from 'react'
import EntryList from "./components/EntryList";
import AddEntryModal from "./components/AddEntryModal";
import ViewEntryModal from "./components/ViewEntryModal";

const startEntries = [
  {
    id: 3,
    title: 'Day inside',
    date: '2026-11-28',
    imageUrl: 'https://picsum.photos/id/300/640/360',
    text: 'learning code'
  },

  {
    id: 1,
    title: 'Day outside',
    date: '2026-11-30',
    imageUrl: 'https://picsum.photos/id/100/640/360',
    text: 'yo whats up'
  },

  {
    id: 2,
    title: 'Day somewhere',
    date: '2026-11-29',
    imageUrl: 'https://picsum.photos/id/200/640/360',
    text: 'woop woop'
  },


]


export default function App() {

  const [entries, setEntries] = useState(startEntries)

  const [isAddOpen, setIsAddOpen] = useState(false);

  const [selectedEntry, setSelectedEntry] = useState(null);

  const sortedEntries = [...entries].sort((a, b) => b.date.localeCompare(a.date))




  return (
    <main>
      <h1>Personal Diary</h1>
      <div>
        <button onClick={() => setIsAddOpen(true)}>
          Add Entry
        </button>
      </div>
      {isAddOpen && <AddEntryModal setIsAddOpen={setIsAddOpen} setEntries={setEntries} />}
      {selectedEntry && <ViewEntryModal setSelectedEntry={setSelectedEntry} entry={selectedEntry} />}
      <EntryList entries={sortedEntries} setSelectedEntry={setSelectedEntry} />
    </main>
  )
}
