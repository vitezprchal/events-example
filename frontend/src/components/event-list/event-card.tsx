import { Button, Card, CardActions, CardContent, Stack, Typography } from '@mui/material';
import dayjs from 'dayjs';
import type { ReactElement } from 'react';
import { EventModel } from '../../models/event.model';

const SOLD_OUT_LABEL = 'Sold Out';

interface EventCardProps {
    readonly event: EventModel;
    readonly onPurchase: (event: EventModel) => void;
}

export function EventCard({ event, onPurchase }: EventCardProps): ReactElement {
    const isSoldOut = event.ticketsRemaining <= 0;

    return (
        <Card variant="outlined">
            <CardContent>
                <Stack direction="column" spacing={1}>
                    <Typography variant="h6" component="div">
                        {event.name}
                    </Typography>
                    <Typography color="text.secondary">{dayjs(event.startDate).format('MMMM D, YYYY HH:mm')}</Typography>
                    <Typography color="text.secondary">{event.place}</Typography>
                    <Typography variant="body2">
                        Tickets Sold: {event.ticketsSold} / {event.ticketCount}
                    </Typography>
                    <Typography variant="body2">Remaining: {event.ticketsRemaining}</Typography>
                    <Typography variant="body2">Price: ${event.ticketPrice.toFixed(2)}</Typography>
                </Stack>
            </CardContent>
            <CardActions>
                <Button
                    size="small"
                    variant="contained"
                    disabled={isSoldOut}
                    onClick={() => onPurchase(event)}
                >
                    {isSoldOut ? SOLD_OUT_LABEL : 'Purchase Tickets'}
                </Button>
            </CardActions>
        </Card>
    );
}

