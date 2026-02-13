/*
 * Copyright (C) Contributors to the Suwayomi project
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import React, { useState } from 'react';
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Box,
    Card,
    CardContent,
    CardMedia,
    Typography
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { ChapterGroup } from '@/features/chapter/Chapter.types.ts';
import { Mangas } from '@/features/manga/services/Mangas.ts';

interface SeriesChapterGroupCardProps<T> {
    chapterGroup: ChapterGroup<T>;
    renderChapterCard: (chapter: T, index: number) => React.ReactNode;
}

export const SeriesChapterGroupCard = <T extends { mangaId: number }>(
    { chapterGroup, renderChapterCard }: SeriesChapterGroupCardProps<T>
) => {
    const { isGroup, chapters, mangaId } = chapterGroup;
    const manga = Mangas.getFromCache(mangaId);
    const [expanded, setExpanded] = useState(false);

    if (!manga) {
        return null;
    }

    const handleAccordionChange = () => {
        setExpanded(!expanded);
    };

    if (!isGroup) {
        return <>{renderChapterCard(chapters[0], 0)}</>;
    }

    return (
        <Card>
            <Accordion expanded={expanded} onChange={handleAccordionChange}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <CardMedia
                            component="img"
                            image={Mangas.getThumbnailUrl(manga)}
                            alt={manga.title}
                            sx={{ width: 40, height: 60, marginRight: 2 }}
                        />
                        <Box>
                            <Typography variant="h6">{manga.title}</Typography>
                            <Typography variant="body2">{`${chapters.length} new chapters`}</Typography>
                        </Box>
                    </Box>
                </AccordionSummary>
                <AccordionDetails>
                    <CardContent>
                        {chapters.map((chapter, index) => renderChapterCard(chapter, index))}
                    </CardContent>
                </AccordionDetails>
            </Accordion>
        </Card>
    );
};
