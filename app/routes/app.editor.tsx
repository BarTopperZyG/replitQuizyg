import { useNavigate } from '@remix-run/react';
import { useEffect, useState } from 'react';
import { LoadingSpinner } from '../components';
import { ROUTE_DASHBOARD } from '../constants/routes.constants';
import { QuizEditor } from '../editor-template';
import { getSelectedTemplateFromSession } from '../editor-template/core/utils/editor-state.utils';

export default function EditorRoute() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [hasTemplate, setHasTemplate] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Initializing editor...');
  const [loadingStage, setLoadingStage] = useState(0);

  // Loading stages for editor initialization
  const editorInitStages = [
    'Initializing editor...',
    'Validating selected template...',
    'Loading editor components...',
    'Preparing canvas interface...',
    'Setting up field assignments...',
    'Editor ready!',
  ];

  /**
   * Handles staged loading with progress messages
   */
  const handleStagedLoading = async (stages: string[], onComplete: () => void) => {
    for (let i = 0; i < stages.length; i++) {
      setLoadingMessage(stages[i]);
      setLoadingStage(i);

      // Different delays for different stages
      const delay = i === 0 ? 200 : i === stages.length - 1 ? 100 : 250;
      await new Promise(resolve => setTimeout(resolve, delay));
    }

    onComplete();
  };

  useEffect(() => {
    const loadEditor = async () => {
      try {
        await handleStagedLoading(editorInitStages, () => {
          // Check if there's a selected template from dashboard
          const selectedTemplate = getSelectedTemplateFromSession();
          if (!selectedTemplate) {
            // Redirect to dashboard if no template is selected
            navigate(ROUTE_DASHBOARD);
            return;
          }

          setHasTemplate(true);
          setIsLoading(false);
        });
      } catch (error) {
        console.error('Error loading editor:', error);
        navigate(ROUTE_DASHBOARD);
      }
    };

    loadEditor();
  }, [navigate]);

  // Show loading screen while editor is being prepared
  if (isLoading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f9fafb',
        }}
      >
        <LoadingSpinner
          size='large'
          message={loadingMessage}
          centered
          currentStage={loadingStage}
          totalStages={editorInitStages.length}
          showProgress={true}
        />
      </div>
    );
  }

  // Show editor if template is available
  if (hasTemplate) {
    return <QuizEditor />;
  }

  // This should not be reached due to redirect, but just in case
  return null;
}
