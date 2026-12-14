import { useState } from "react";
// import { initialWords } from "../data/word";
import { WordItem } from "../components/word-item"
import type { Word } from "../types/word";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { useWordStore } from "../stores/word-store";

export function WordListPage() {
    const { query } = useSearch({from: "/"});
    const navigate = useNavigate({from: "/"});
    const words = useWordStore((state)=>state.words);
    const addWord = useWordStore((state)=>state.addWord);
    const removeWord = useWordStore((state)=>state.removeWord);

    // const [words, setWords] = useState<Word[]>(initialWords);
    const [english, setEnglish] = useState("");
    const [korean, setKorean] = useState("");

    function handleAdd() {
        if (english.trim() === "" || korean.trim() === "") {
            return;
        }
        addWord(english.trim(), korean.trim());
        /*
        const newWord: Word = {
            id: Date.now(),
            english: english.trim(),
            korean: korean.trim()
        };
        setWords([...words, newWord]);
        */
        setEnglish("");
        setKorean("");
    }
    /*
    function handleDelete(id: number) {
        setWords(words.filter((word) => word.id !== id));
    }
    */
    const shownWords = words.filter((word)=> word.english.includes(query ?? "") );

    return (
        <main>
            <h1>나만의 단어장</h1>
            <input value={english} onChange={(event) => setEnglish(event.target.value)} placeholder="영어"></input>
            <input value={korean} onChange={(event) => setKorean(event.target.value)} placeholder="뜻"></input>
            <button onClick={handleAdd}>추가</button>
            <p>단어 {words.length}개</p>
            <input value={query ?? ""} onChange={(event) => navigate({search : {query: event.target.value}})} placeholder="영어로 검색"></input>
            <ul>
                {shownWords.map((word) => (
                    <WordItem key={word.id} word={word} OnDelete={removeWord} />
                ))}
            </ul>
        </main>
    );
}