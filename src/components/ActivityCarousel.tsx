import { useState, useEffect, useCallback } from 'react';
import { Card, Tag, Spinner, Progress, Container } from 'octagon-ui';
import 'octagon-ui/dist/index.css';

interface Activity {
  id: string;
  type: 'announcement' | 'guide' | 'event' | 'course';
  title: string;
  context: string;
  publishedDate: string;
}

const API_URL = 'https://pnfi.alwaysdata.net/api/activities';
const ROTATION_INTERVAL = 5000; // 5 seconds
const FETCH_INTERVAL = 30000; // 30 seconds

const typeColors: Record<string, 'orange' | 'cyan' | 'magenta' | 'moss'> = {
  announcement: 'orange',
  guide: 'moss',
  event: 'magenta',
  course: 'cyan',
};

const typeLabels: Record<string, string> = {
  announcement: 'Anuncio',
  guide: 'Guía',
  event: 'Evento',
  course: 'Curso',
};

function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateString;
  }
}

export default function ActivityCarousel() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const fetchActivities = useCallback(async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = (await response.json()) as Activity[];

      if (Array.isArray(data) && data.length > 0) {
        setActivities(data);
        setError(null);
      } else if (activities.length === 0) {
        setError('No hay actividades disponibles');
      }
    } catch (err) {
      console.error('Error fetching activities:', err);
      if (activities.length === 0) {
        setError('Error al cargar las actividades');
      }
    } finally {
      setIsLoading(false);
    }
  }, [activities.length]);

  // Initial fetch and periodic refresh
  useEffect(() => {
    fetchActivities();
    const interval = setInterval(fetchActivities, FETCH_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchActivities]);

  // Auto-rotation
  useEffect(() => {
    if (activities.length === 0) return;

    const rotationInterval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activities.length);
      setProgress(0);
    }, ROTATION_INTERVAL);

    return () => clearInterval(rotationInterval);
  }, [activities.length]);

  // Progress bar animation
  useEffect(() => {
    if (activities.length === 0) return;

    const step = 100 / (ROTATION_INTERVAL / 100);
    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.min(prev + step, 100));
    }, 100);

    return () => clearInterval(progressInterval);
  }, [activities.length, currentIndex]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setProgress(0);
  };

  if (isLoading) {
    return (
      <Container center align="center" className="loading-container">
        <Spinner />
        <p>Cargando actividades...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container center align="center" className="error-container">
        <p className="error-message">{error}</p>
      </Container>
    );
  }

  const currentActivity = activities[currentIndex];
  if (!currentActivity) return null;

  return (
    <div className="carousel-wrapper">
      <Container center align="center" display className="activity-container">
        <Card hover={false} className="activity-card">
          <Tag 
            label={typeLabels[currentActivity.type] ?? currentActivity.type} 
            color={typeColors[currentActivity.type] ?? 'orange'}
            className="activity-type"
          />
          <h1 className="activity-title">{currentActivity.title}</h1>
          <p className="activity-description">{currentActivity.context}</p>
          <time className="activity-date">{formatDate(currentActivity.publishedDate)}</time>
        </Card>
      </Container>

      <div className="carousel-nav">
        <div className="indicator-dots">
          {activities.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Ir a actividad ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <Progress 
        label="Progreso" 
        hideLabel 
        size="small" 
        value={progress} 
        max={100} 
        className="carousel-progress"
      />
    </div>
  );
}
