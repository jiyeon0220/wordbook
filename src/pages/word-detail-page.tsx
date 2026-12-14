import { Link, useParams } from "@tanstack/react-router"
// import { initialWords } from "../data/word";
import { useWordStore } from "../stores/word-store";

export function WordDetailPage(){
    const {wordId} = useParams({from: "/words/$wordId"});
    const words = useWordStore((state)=>state.words);
    const word = words.find((item)=>item.id===Number(wordId));
    if(!word){
        return "단어를 찾을 수 없어요";
    }
    return(
        <>
            <Link to="/">←목록으로</Link>
            <h1>{word.english}</h1>
            <p>뜻: {word.korean}</p>
        </>
    );
}