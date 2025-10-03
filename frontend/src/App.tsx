import { Alert, Box, Button, CircularProgress, Container, CssBaseline, Snackbar, Typography } from '@mui/material';
import { AxiosError } from 'axios';
import { type ReactElement, useCallback, useEffect, useState } from 'react';
import { eventApiClient } from './api/event.api';
import { EventModel, PurchaseResultModel } from './models/event.model';
import { EventGrid } from './components/event-list/event-grid';
import { PurchaseModal } from './components/purchase/purchase-modal';

type AsyncState = 'idle' | 'loading' | 'success' | 'error';

export default function App(): ReactElement {
  const [events, setEvents] = useState<EventModel[]>([]);
  const [eventsState, setEventsState] = useState<AsyncState>('idle');
  const [selectedEvent, setSelectedEvent] = useState<EventModel | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [purchaseState, setPurchaseState] = useState<AsyncState>('idle');
  const [purchaseResult, setPurchaseResult] = useState<PurchaseResultModel | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [purchaseError, setPurchaseError] = useState<string | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const loadEvents = useCallback(async (showRefreshing: boolean): Promise<void> => {
    try {
      if (showRefreshing) {
        setIsRefreshing(true);
      } else {
        setEventsState('loading');
      }
      const data = await eventApiClient.fetchEvents();
      setEvents(data);
      setEventsState('success');
      setLoadError(null);
    } catch (error) {
      setEventsState('error');
      setLoadError(resolveErrorMessage(error, 'Failed to load events'));
    } finally {
      if (showRefreshing) {
        setIsRefreshing(false);
      }
      setEventsState((current) => (current === 'idle' ? 'success' : current));
    }
  }, []);

  useEffect(() => {
    void loadEvents(false);
  }, [loadEvents]);

  const handleOpenPurchase = (event: EventModel): void => {
    setSelectedEvent(event);
    setPurchaseResult(null);
    setPurchaseError(null);
    setPurchaseState('idle');
  };

  const handleClosePurchase = (): void => {
    setSelectedEvent(null);
    setPurchaseResult(null);
    setPurchaseError(null);
    setPurchaseState('idle');
  };

  const handlePurchase = async (eventId: string, quantity: number): Promise<void> => {
    try {
      setPurchaseState('loading');
      const result = await eventApiClient.purchaseTickets(eventId, quantity);
      setPurchaseResult(result);
      setPurchaseState('success');
      setNotification('Purchase successful');
      await loadEvents(true);
    } catch (error) {
      setPurchaseState('error');
      setPurchaseError(resolveErrorMessage(error, 'Purchase failed'));
    }
  };

  return (
    <>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Eventlook
        </Typography>
        <Box display="flex" justifyContent="flex-end" mb={2}>
          <Button
            variant="outlined"
            onClick={() => void loadEvents(true)}
            disabled={eventsState === 'loading' || isRefreshing}
          >
            {isRefreshing ? 'Refreshing...' : 'Refresh'}
          </Button>
        </Box>
        {eventsState === 'loading' && (
          <Box display="flex" justifyContent="center" py={4}>
            <CircularProgress />
          </Box>
        )}
        {eventsState === 'error' && <Alert severity="error">{loadError}</Alert>}
        {eventsState === 'success' && events.length === 0 && (
          <Alert severity="info">No events available.</Alert>
        )}
        {eventsState === 'success' && events.length > 0 && <EventGrid events={events} onPurchase={handleOpenPurchase} />}
      </Container>
      <PurchaseModal
        open={selectedEvent !== null}
        event={selectedEvent}
        isSubmitting={purchaseState === 'loading'}
        purchaseResult={purchaseResult}
        onClose={handleClosePurchase}
        onSubmit={handlePurchase}
        errorMessage={purchaseState === 'error' ? purchaseError : null}
      />
      <Snackbar
        open={notification !== null}
        autoHideDuration={3000}
        onClose={() => setNotification(null)}
        message={notification ?? ''}
      />
    </>
  );
}

function resolveErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof AxiosError) {
    const apiMessage = error.response?.data?.message;
    if (typeof apiMessage === 'string') {
      return apiMessage;
    }
    if (Array.isArray(apiMessage) && apiMessage.length > 0) {
      const firstMessage = apiMessage[0];
      if (typeof firstMessage === 'string') {
        return firstMessage;
      }
    }
  }
  if (error instanceof Error) {
    return error.message;
  }
  return fallback;
}
