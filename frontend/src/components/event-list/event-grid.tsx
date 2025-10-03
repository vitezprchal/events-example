import Grid2 from '@mui/material/Grid2';
import type { ReactElement } from 'react';
import { EventModel } from '../../models/event.model';
import { EventCard } from './event-card';

interface EventGridProps {
    readonly events: EventModel[];
    readonly onPurchase: (event: EventModel) => void;
}

export function EventGrid({ events, onPurchase }: EventGridProps): ReactElement {
    return (
        <Grid2 container spacing={2} columns={{ xs: 1, sm: 2, md: 3 }}>
            {events.map((event: EventModel) => (
                <Grid2 key={event.id} size={{ xs: 1, sm: 1, md: 1 }}>
                    <EventCard event={event} onPurchase={onPurchase} />
                </Grid2>
            ))}
        </Grid2>
    );
}

