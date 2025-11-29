import { Container } from "react-bootstrap";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { v4 as uuidV4 } from "uuid";
import { useMemo } from "react";

import NewNote from "./NewNote";
import { useLocalStorage } from "./useLocalStorage";
import NoteList from "./NoteList";
import NoteLayout from "./NoteLayout";
import Note from "./Note";
import EditNote from "./EditNote";

type RawNote = {
  id: string;
} & RawNoteData;

type RawNoteData = {
  title: string;
  markdown: string;
  tagIds: string[];
};

export type Note = {
  id: string;
} & NoteData;

export type NoteData = {
  title: string;
  markdown: string;
  tags: Tag[];
};

export type Tag = {
  id: string;
  label: string;
};

const App = () => {
  const [notes, setNotes] = useLocalStorage<RawNote[]>("NOTES", []);
  const [tags, setTags] = useLocalStorage<Tag[]>("TAGS", []);

  const noteWithTags = useMemo(() => {
    return notes.map((note) => {
      return {
        ...note,
        tags: tags.filter((tag) => note.tagIds.includes(tag.id)),
      };
    });
  }, [notes, tags]);

  const onCreateNote = ({ tags, ...data }: NoteData) => {
    setNotes((previousNote) => {
      return [
        ...previousNote,
        { ...data, id: uuidV4(), tagIds: tags.map((tag) => tag.id) },
      ];
    });
  };

  const onUpdateNote = (id: string, { tags, ...data }: NoteData) => {
    setNotes((previousNotes) => {
      return previousNotes.map((note) => {
        if (note.id === id) {
          return { ...note, ...data, tagIds: tags.map((tag) => tag.id) };
        } else {
          return note;
        }
      });
    });
  };

  const onDeleteNote = (id: string) => {
    setNotes((previousNotes) => {
      return previousNotes.filter((note) => note.id !== id);
    });
  };

  const onAddTag = (tag: Tag) => {
    setTags((prev) => [...prev, tag]);
  };

  const onUpdateTag = (id: string, label: string) => {
    setTags((previous) => {
      return previous.map((tag) => {
        if (tag.id === id) {
          return { ...tag, label };
        } else {
          return tag;
        }
      });
    });
  };

  const onDeleteTag = (id: string) => {
    setTags( previous => {
      return previous.filter( tag => tag.id !== id )
    } )
  }

  return (
    <>
      <BrowserRouter>
        <Container>
          <Routes>
            <Route
              path="/"
              element={
                <NoteList
                  notes={noteWithTags}
                  availableTags={tags}
                  onUpdateTag={onUpdateTag}
                  onDeleteTag={onDeleteTag}
                />
              }
            />
            <Route
              path="/new"
              element={
                <NewNote
                  onSubmit={onCreateNote}
                  onAddTag={onAddTag}
                  availableTags={tags}
                />
              }
            />
            <Route path="/:id" element={<NoteLayout notes={noteWithTags} />}>
              <Route index element={<Note onDelete={onDeleteNote} />} />
              <Route
                path="edit"
                element={
                  <EditNote
                    onUpdate={onUpdateNote}
                    onAddTag={onAddTag}
                    availableTags={tags}
                  />
                }
              />
            </Route>
          </Routes>
        </Container>
      </BrowserRouter>
    </>
  );
};

export default App;
