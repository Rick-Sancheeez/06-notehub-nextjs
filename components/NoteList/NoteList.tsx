import css from './NoteList.module.css'
import type {Note} from '../../types/note'
import {deleteNote} from '../../lib/api'
import Link from 'next/link'

import { useMutation, useQueryClient } from '@tanstack/react-query'

interface NoteListProps {
    notes: Note[];
    currentPage: number;
    query: string;
};

export default function NoteList({notes, currentPage, query}: NoteListProps) {
   
   const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: async (id: string) => deleteNote(id),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['notes', query, currentPage]});
        },
    });

    return (
        <ul className={css.list}>
           {notes.map((note) => 
            <li className={css.listItem} key={note.id}>
                <h2 className={css.title}>{note.title}</h2>
                <p className={css.content}>{note.content}</p>
                <div className={css.footer}>
                <span className={css.tag}>{note.tag}</span>
                <Link href={`/notes/${note.id}`}>View details</Link>
                <button className={css.button} onClick={() => mutation.mutate(note.id)}>Delete</button>
                </div>
            </li>
        )}
        </ul>
    );
}