import type { Word } from "../types/word"
import { Link } from '@tanstack/react-router'

interface WordItemProps {
    word : Word;
    OnDelete : (id : number)=>void;
}

export function WordItem({word, OnDelete} : WordItemProps){
    return(
        <li className="word-item">
            <Link to="/words/$wordId" params={{wordId: String(word.id)}} className="word-english">
                {word.english}
            </Link>
            <span className="word-korean">{word.korean}</span>
            <button className="delete-button" onClick={()=> OnDelete(word.id)}>삭제</button>
        </li>
    );
}
