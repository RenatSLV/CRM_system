import React, { useEffect, useState } from "react";
import SideBar from "../components/SideBar.jsx";
import { useTranslation } from "react-i18next";
import { Plus, Search, EllipsisVertical, Trash2, Pen } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { fetchNotes, addNote, updateNote, deleteNote } from "../app/slices/NoteSlice.js";
import { fetchClients } from "../app/slices/ClientSlice.js";
import Modal from "../components/ui/Modal.jsx";
import CreateNoteForm from "../components/forms/CreateNoteForm.jsx";
import UpdateNoteForm from "../components/forms/UpdateNoteForm.jsx";

function Notes() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { notes, status } = useSelector(state => state.notes);
  const { clients } = useSelector(state => state.clients);

  const [search, setSearch] = useState("");
  const [menuNoteId, setMenuNoteId] = useState(null);
  const [selectedNote, setSelectedNote] = useState(null);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchNotes());
    dispatch(fetchClients());
  }, [dispatch]);

  // закрытие popup меню
  useEffect(() => {
    const close = (e) => {
      if (!e.target.closest("#note-popup")) {
        setMenuNoteId(null);
      }
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  // Добавление заметки
  const handleCreate = async (data) => {
    const result = await dispatch(addNote(data));
    if (!result.error) {
      setIsCreateModalOpen(false);
    }
  };

  // Редактирование заметки
  const handleUpdate = async (data, id) => {
    const result = await dispatch(updateNote({ id, noteData: data }));
    if (!result.error) {
      setIsUpdateModalOpen(false);
      setSelectedNote(null);
    }
  };

  // Удаление заметки
  const handleDelete = async (id) => {
    if (window.confirm(t("Are you sure you want to delete this note?"))) {
      const result = await dispatch(deleteNote(id));
      if (!result.error) {
        setMenuNoteId(null);
      }
    }
  };

  // Фильтрация
  const filteredNotes = notes.filter(n => {
    const q = search.toLowerCase();
    return (
      n.content.toLowerCase().includes(q) ||
      n.client?.full_name?.toLowerCase().includes(q) ||
      n.note_type.toLowerCase().includes(q)
    );
  });

  if (status === "loading") return <p>Loading...</p>;

  return (
    <>
      <SideBar />
      <div className="flex ml-[300px] relative">
        <div className="w-full min-h-screen bg-gray-100 p-6 overflow-visible">

          {/* HEADER */}
          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-2">
              <p className="text-[30px] font-semibold">{t("My notes")}</p>
              <p className="text-[16px] text-[#4A5565]">{t("Manage your notes")}</p>
            </div>

            <div
              className="flex justify-center items-center gap-2 px-[20px] py-[10px] rounded-[15px]
                       text-white bg-gradient-to-r from-blue-500 to-purple-500 cursor-pointer"
              onClick={() => setIsCreateModalOpen(true)}
            >
              <Plus className="w-4" /> {t("Add note")}
            </div>
          </div>

          {/* SEARCH + TABLE */}
          <div className="bg-white rounded-[15px] border p-[22px] mt-[40px] relative">
            <Search className="absolute left-[30px] top-[33px] w-5 h-5 text-gray-400 z-40" />
            <input
              type="text"
              placeholder={t("Search by content, client or type...")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border p-2 pl-[35px] rounded mb-4 w-full"
            />

            <table className="min-w-full text-sm">
              <thead>
                <tr>
                  <th className="border-b px-4 py-2 text-left">{t("Content")}</th>
                  <th className="border-b px-4 py-2 text-left">{t("Client")}</th>
                  {/* <th className="border-b px-4 py-2 text-left">{t("Created at")}</th> */}
                  <th className="border-b px-4 py-2 text-left">{t("Type")}</th>
                  <th className="border-b px-4 py-2"></th>
                </tr>
              </thead>

              <tbody>
                {filteredNotes.length > 0 ? (
                  filteredNotes.map(note => (
                    <tr key={note.id} className="hover:bg-gray-50">
                      <td className="border-b px-4 py-2 max-w-[250px] truncate">
                        {note.content}
                      </td>
                      <td className="border-b px-4 py-2">{note.client?.full_name}</td>
                      {/* <td className="border-b px-4 py-2">
                        {note.created_at
                        ? new Date(note.created_at).toLocaleString()
                        : "—"}
                      </td> */}
                      <td className="border-b px-4 py-2">
                        {t(note.note_type)}
                      </td>

                      {/* MENU */}
                      <td className="border-b px-4 py-2 relative">
                        <EllipsisVertical
                          className="cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            setMenuNoteId(note.id);
                          }}
                        />

                        {menuNoteId === note.id && (
                          <div
                            id="note-popup"
                            className="absolute top-full right-0 bg-white border rounded-lg shadow-lg p-2 w-40 z-50"
                          >
                            <button
                              className="flex items-center gap-2 px-3 py-2 w-full hover:bg-gray-100"
                              onClick={() => {
                                setSelectedNote(note);
                                setIsUpdateModalOpen(true);
                                setMenuNoteId(null);
                              }}
                            >
                              <Pen className="w-4" /> {t("Edit")}
                            </button>

                            <button
                              className="flex items-center gap-2 px-3 py-2 text-red-600 w-full hover:bg-gray-100"
                              onClick={() => handleDelete(note.id)}
                            >
                              <Trash2 className="w-4" /> {t("Delete")}
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="text-center py-12 text-gray-500" colSpan={5}>
                      {t("Notes not found")}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* CREATE MODAL */}
        {isCreateModalOpen && (
          <Modal
            isOpen={isCreateModalOpen}
            title={t("Create Note")}
            width="max-w-xl"
            onClose={() => setIsCreateModalOpen(false)}
          >
            <CreateNoteForm
              onSubmit={handleCreate}
              onCancel={() => setIsCreateModalOpen(false)}
            />
          </Modal>
        )}

        {/* UPDATE MODAL */}
        {isUpdateModalOpen && selectedNote && (
          <Modal
            isOpen={isUpdateModalOpen}
            title={t("Update Note")}
            width="max-w-xl"
            onClose={() => {
              setIsUpdateModalOpen(false);
              setSelectedNote(null);
            }}
          >
            <UpdateNoteForm
              note={selectedNote}
              onSubmit={(data) => handleUpdate(data, selectedNote.id)}
              onCancel={() => {
                setIsUpdateModalOpen(false);
                setSelectedNote(null);
              }}
            />
          </Modal>
        )}
      </div>
    </>
  );
}

export default Notes;
