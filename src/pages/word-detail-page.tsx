import { Link, useParams } from "@tanstack/react-router"
import { useWordStore } from "../stores/word-store";

export function WordDetailPage(){
    const {wordId} = useParams({from: "/words/$wordId"});
    const words = useWordStore((state)=>state.words);
    const word = words.find((item)=>item.id===Number(wordId));

    if(!word){
        return (
            <main className="container">
                <Link to="/" className="back-link">← 목록으로</Link>
                <p className="empty">단어를 찾을 수 없어요</p>
            </main>
        );
    }

    return(
        <main className="container">
            <Link to="/" className="back-link">← 목록으로</Link>
            <section className="card detail-card">
                <h1>{word.english}</h1>
                <p>뜻: {word.korean}</p>
            </section>
        </main>
    );
}
