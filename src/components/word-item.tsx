import type { Word } from "../types/word"
import { Link, } from '@tanstack/react-router'
interface WordItemProps {
    word : Word;
    OnDelete : (id : number)=>void;
}

export function WordItem({word, OnDelete} : WordItemProps){
    return(
        <article className="WordItem">
            <li>
                <Link to="/words/$wordId" params={{wordId: String(word.id)}}>{word.english}</Link> : {word.korean}
                <button onClick={()=> OnDelete(word.id)}>삭제</button>
            </li>
        </article>
    );
}