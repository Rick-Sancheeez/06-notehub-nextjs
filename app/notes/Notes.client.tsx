"use client";

import { useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { fetchNotes } from "@/lib/api";

import NoteList from "@/components/NoteList/NoteList";
import Pagination from "@/components/Pagination/Pagination";
import SearchBox from "@/components/SearchBox/SearchBox";
import Modal from "@/components/Modal/Modal";
import NoteForm from "@/components/NoteForm/NoteForm";
import css from './NotesPage.module.css'

interface Props {
  initialPage: number;
  initialQuery: string;
}

export default function NotesPageClient({
  initialPage,
  initialQuery,
}: Props) {
  const [page, setPage] = useState(initialPage);
  const [query, setQuery] = useState(initialQuery);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data } = useQuery({
    queryKey: ["notes", query, page],
    queryFn: () => fetchNotes(query, page),
    refetchOnMount: false,
    placeholderData: keepPreviousData,
  });

const handleSearch = useDebouncedCallback(
  (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setPage(1);
  },
  300
);

  return (
   <div className={css.app}>
  <div className={css.toolbar}>
    <SearchBox getQuery={handleSearch} />
    <button className={css.button} onClick={() => setIsModalOpen(true)}>
      Create note +
    </button>
    { data && data.totalPages > 1 && (<Pagination
      currentPage={page}
      totalPages={data.totalPages ?? 1}
      setPage={setPage}
    /> )} 
  </div>

  {data && data.notes.length >= 1 && (<NoteList notes={data.notes} query={query} currentPage={page} />) }


  {isModalOpen && (
    <Modal onClose={() => setIsModalOpen(false)}>
      <NoteForm
        onClose={() => setIsModalOpen(false)}
        currentPage={page}
        query={query}
      />
    </Modal>
  )}
</div>

  );
}
