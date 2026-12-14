import { create } from "zustand";
import type { Word } from "../types/word";
import { initialWords } from "../data/word";
import { persist, createJSONStorage } from "zustand/middleware";
interface WordStore {
    words : Word[];
    addWord : (english:string, korean:string)=>void;
    removeWord : (id:number)=>void; 
}

export const useWordStore = create<WordStore>()(
    persist(
        (set)=>({
            words : initialWords,
            addWord : (english, korean) =>
                set((state)=> ({
                    words : [...state.words, {id:Date.now(), english, korean}]
                })),
            removeWord : (id)=>
                set((state)=>({
                    words : state.words.filter((word)=>word.id !== id),
                })),
        }),
        {
            name: "word-storage",
            storage : createJSONStorage(()=>localStorage),
            partialize : (state)=>({words : state.words,}),
        },
    ),
);    
    