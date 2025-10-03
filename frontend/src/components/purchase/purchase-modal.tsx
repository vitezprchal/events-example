import { type ReactElement, useEffect, useMemo, useState } from 'react';
import {
    Alert,
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    List,
    ListItem,
    ListItemText,
    MenuItem,
    TextField,
    Typography,
} from '@mui/material';
import dayjs from 'dayjs';
import { EventModel, PurchaseResultModel } from '../../models/event.model';

const MIN_TICKETS = 1;
const MAX_TICKETS = 10;

interface PurchaseModalProps {
    readonly open: boolean;
    readonly event: EventModel | null;
    readonly isSubmitting: boolean;
    readonly purchaseResult: PurchaseResultModel | null;
    readonly onClose: () => void;
    readonly onSubmit: (eventId: string, quantity: number) => void;
    readonly errorMessage: string | null;
}

export function PurchaseModal({
    open,
    event,
    isSubmitting,
    purchaseResult,
    onClose,
    onSubmit,
    errorMessage,
}: PurchaseModalProps): ReactElement {
    const [quantity, setQuantity] = useState<number>(MIN_TICKETS);
    const maxSelectable = useMemo<number>(
        () => (event ? Math.min(MAX_TICKETS, event.ticketsRemaining) : MIN_TICKETS),
        [event]
    );
    const isSoldOut = maxSelectable < MIN_TICKETS;
    const ticketOptions = useMemo<number[]>(() => Array.from({ length: MAX_TICKETS }, (_, index) => index + 1), []);

    useEffect(() => {
        if (!open) {
            setQuantity(MIN_TICKETS);
            return;
        }
        setQuantity((current) => {
            if (current > maxSelectable) {
                return Math.max(maxSelectable, MIN_TICKETS);
            }
            if (current < MIN_TICKETS) {
                return MIN_TICKETS;
            }
            return current;
        });
    }, [event, open, maxSelectable]);

    if (!event) {
        return <></>;
    }

    const handleSubmit = (): void => {
        if (!event || isSoldOut) {
            return;
        }
        onSubmit(event.id, quantity);
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Purchase Tickets</DialogTitle>
            <DialogContent>
                <Box display="flex" flexDirection="column" gap={2}>
                    <Typography variant="h6">{event.name}</Typography>
                    <Typography color="text.secondary">{dayjs(event.startDate).format('MMMM D, YYYY HH:mm')}</Typography>
                    <Typography color="text.secondary">{event.place}</Typography>
                    <Typography variant="body2">Price per ticket: ${event.ticketPrice.toFixed(2)}</Typography>
                    <TextField
                        select
                        label="Quantity"
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        disabled={isSubmitting || isSoldOut}
                    >
                        {ticketOptions.map((option: number) => (
                            <MenuItem key={option} value={option} disabled={option > maxSelectable}>
                                {option}
                            </MenuItem>
                        ))}
                    </TextField>
                    {isSoldOut && <Alert severity="info">This event is sold out.</Alert>}
                    {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
                    {purchaseResult && (
                        <Box>
                            <Alert severity="success">Purchase successful! Order {purchaseResult.orderNumber}</Alert>
                            <Typography variant="subtitle1" gutterBottom>
                                Tickets
                            </Typography>
                            <List>
                                {purchaseResult.tickets.map((ticket) => (
                                    <ListItem key={ticket.id} disableGutters>
                                        <ListItemText primary={ticket.ticketNumber} />
                                    </ListItem>
                                ))}
                            </List>
                        </Box>
                    )}
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} disabled={isSubmitting}>
                    Close
                </Button>
                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    disabled={isSubmitting || quantity < MIN_TICKETS || isSoldOut}
                >
                    {isSubmitting ? 'Purchasing...' : 'Purchase'}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

