import { createFileRoute } from '@tanstack/react-router'
import { WordListPage } from '../pages/word-list-page'

export const Route = createFileRoute('/')({
    validateSearch: (search): { query?: string } => ({
        query: typeof search.query === "string" ? search.query : undefined,
    }),
    component: WordListPage,
});

