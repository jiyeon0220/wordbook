import { useState } from "react";
import { WordItem } from "../components/word-item"
import { useNavigate, useSearch } from "@tanstack/react-router";
import { useWordStore } from "../stores/word-store";

export function WordListPage() {
    const { query } = useSearch({from: "/"});
    const navigate = useNavigate({from: "/"});
    const words = useWordStore((state)=>state.words);
    const addWord = useWordStore((state)=>state.addWord);
    const removeWord = useWordStore((state)=>state.removeWord);

    const [english, setEnglish] = useState("");
    const [korean, setKorean] = useState("");

    function handleAdd() {
        if (english.trim() === "" || korean.trim() === "") {
            return;
        }
        addWord(english.trim(), korean.trim());
        setEnglish("");
        setKorean("");
    }

    const shownWords = words.filter((word)=> word.english.includes(query ?? "") );

    return (
        <main className="container">
            <h1>나만의 단어장</h1>

            <section className="card">
                <h2>단어 추가</h2>
                <div className="add-row">
                    <input value={english} onChange={(event) => setEnglish(event.target.value)} placeholder="영어"></input>
                    <input value={korean} onChange={(event) => setKorean(event.target.value)} placeholder="뜻"></input>
                    <button onClick={handleAdd}>추가</button>
                </div>
            </section>

            <section className="card">
                <div className="list-header">
                    <p className="count">단어 {words.length}개</p>
                    <input className="search" value={query ?? ""} onChange={(event) => navigate({search : {query: event.target.value}})} placeholder="영어로 검색"></input>
                </div>
                <ul className="word-list">
                    {shownWords.map((word) => (
                        <WordItem key={word.id} word={word} OnDelete={removeWord} />
                    ))}
                </ul>
                {shownWords.length === 0 && <p className="empty">찾는 단어가 없어요</p>}
            </section>
        </main>
    );
}
