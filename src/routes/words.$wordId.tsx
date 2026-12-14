import { createFileRoute } from '@tanstack/react-router'
import { WordDetailPage } from '../pages/word-detail-page';

export const Route = createFileRoute('/words/$wordId')({
  component: WordDetailPage,
});