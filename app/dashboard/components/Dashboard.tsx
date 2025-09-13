import { useNavigate } from '@remix-run/react';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Banner, Button, Card, Icon, LoadingSpinner, SearchBar } from '../../components';
import type { ScreenTemplate } from '../../editor-template/core/types/screen-template.types';
import {
  createQuiz,
  getQuizzes,
  getUploadedJsonFromStorage,
  initializeStorageCleanup,
  saveQuiz,
  type Quiz,
} from '../../utils/localStorage.utils';
import {
  ACTIONS_CSS_CLASS,
  BANNER_TITLE_UPLOAD_ERROR,
  BANNER_TONE_CRITICAL,
  BRAND_LABEL_PREFIX,
  CARD_BODY_CSS_CLASS,
  CARD_HEADER_CSS_CLASS,
  CHECKMARK_CIRCLE_CSS_CLASS,
  CONTAINERS_LABEL_PREFIX,
  CREATE_QUIZ_BUTTON_TEXT_DASHBOARD,
  CREATED_LABEL_PREFIX,
  DISPLAY_NONE_STYLE,
  EMPTY_STATE_CONTENT_CSS_CLASS,
  EMPTY_STATE_CSS_CLASS,
  EMPTY_STATE_DESCRIPTION,
  EMPTY_STATE_TITLE,
  FILE_INPUT_ACCEPT_JSON,
  FILE_INPUT_TYPE,
  FIRST_FILE_INDEX,
  GRID_CSS_CLASS,
  HEADER_ROW_CSS_CLASS,
  ICON_CALENDAR,
  ICON_FILE_TEXT,
  ICON_LAYOUT,
  ICON_TAG,
  KEYBOARD_EVENT_ENTER,
  KEYBOARD_EVENT_SPACE,
  NAVIGATION_PATH_EDITOR,
  PAGE_CSS_CLASS,
  PAGE_TITLE_DASHBOARD,
  PILL_CSS_CLASS,
  POPUP_TEXT_CSS_CLASS,
  ROLE_BUTTON,
  SEARCH_PLACEHOLDER_TEXT,
  SEARCH_ROW_CSS_CLASS,
  SESSION_STORAGE_SELECTED_TEMPLATE,
  SUCCESS_POPUP_CSS_CLASS,
  SUCCESS_POPUP_DURATION_MS,
  SVG_FILL_NONE,
  SVG_PATH_CHECKMARK,
  SVG_STROKE_CURRENT_COLOR,
  SVG_STROKE_LINECAP_ROUND,
  SVG_STROKE_LINEJOIN_ROUND,
  SVG_VIEWBOX_CHECKMARK,
  TAB_INDEX_FOCUSABLE,
  TEMPLATE_CARD_CSS_CLASS,
  TEMPLATE_CREATED_MESSAGE,
  TITLE_CSS_CLASS,
  UPLOAD_JSON_BUTTON_TEXT,
  UPLOADING_BUTTON_TEXT,
  WRAP_CSS_CLASS,
} from '../constants/dashboard.constants';
import { useFileUpload } from '../hooks/useFileUpload';
import '../styles/modern-dashboard.scss';
import type { DashboardProps } from '../types/dashboard.types';
import { formatDate } from '../utils/dashboard.utils';
import { AddTemplateModal } from './AddTemplateModal';

/**
 * Modern dashboard component for quiz template management
 *
 * Provides a comprehensive interface for managing quiz templates featuring:
 * - Template creation with modal form (title, brand, quiz type)
 * - File upload functionality for JSON template import
 * - Search and filtering capabilities across templates
 * - Responsive grid layout for template cards
 * - Template navigation to editor interface
 * - Success feedback with animated popups
 * - Error handling with dismissible banners
 * - Accessibility support with proper ARIA labels
 *
 * The dashboard follows modern design principles with:
 * - Tailwind-inspired SCSS styling
 * - shadcn/ui aesthetic patterns
 * - Lucide icon system integration
 * - Responsive grid layout (1/2/4 columns)
 * - Modern card design with hover states
 * - Smooth animations and transitions
 *
 * Template data is persisted in browser storage and supports both
 * legacy template formats and the new unified template structure.
 *
 * @component
 * @param {DashboardProps} props - The component props
 * @returns {JSX.Element} Complete dashboard interface for template management
 *
 * @example
 * ```tsx
 * <Dashboard className="custom-dashboard-styles" />
 * ```
 */
export const Dashboard: React.FC<DashboardProps> = () => {
  const navigate = useNavigate();
  const { isUploading, error, uploadFile, clearError } = useFileUpload();

  // State for search functionality
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showAddTemplateModal, setShowAddTemplateModal] = useState(false);
  const [templates, setTemplates] = useState<Quiz[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingMessage, setLoadingMessage] = useState('Initializing dashboard...');
  const [loadingStage, setLoadingStage] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Loading stages for dashboard
  const dashboardStages = [
    'Initializing dashboard...',
    'Fetching templates from storage...',
    'Processing template data...',
    'Preparing dashboard interface...',
    'Dashboard ready!',
  ];

  // Loading stages for editor navigation
  const editorStages = [
    'Opening editor...',
    'Validating selected template...',
    'Preparing editor interface...',
    'Loading editor components...',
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
      const delay = i === 0 ? 200 : i === stages.length - 1 ? 100 : 300;
      await new Promise(resolve => setTimeout(resolve, delay));
    }

    onComplete();
  };

  // Load quizzes from storage on client side only
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Initialize storage cleanup to remove old storage keys
      initializeStorageCleanup();

      const loadTemplates = async () => {
        setIsLoading(true);
        setLoadingStage(0);

        try {
          await handleStagedLoading(dashboardStages, () => {
            const quizzes = getQuizzes();
            setTemplates(quizzes);
            setIsLoading(false);
          });
        } catch (error) {
          console.error('Error loading templates:', error);
          setIsLoading(false);
        }
      };

      loadTemplates();
    }
  }, []);

  /**
   * Handles file selection from the FileList
   */
  const handleFileUpload = useCallback(
    async (files: FileList) => {
      const file = files[FIRST_FILE_INDEX];
      if (file) {
        try {
          await uploadFile(file);
          showSuccessMessage();
        } catch (err) {
          console.error('File upload failed:', err);
        }
      }
    },
    [uploadFile]
  );

  /**
   * Shows success popup with automatic dismissal
   */
  const showSuccessMessage = useCallback(() => {
    setShowSuccessPopup(true);
    setTimeout(() => setShowSuccessPopup(false), SUCCESS_POPUP_DURATION_MS);
  }, []);

  /**
   * Handles file input change
   */
  const handleFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      handleFileUpload(event.target.files);
    }
  };

  /**
   * Triggers file input click
   */
  const handleUploadClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleAddTemplateClick = useCallback(() => {
    setShowAddTemplateModal(true);
  }, []);

  /**
   * Creates a new quiz with the provided configuration
   */
  const handleCreateTemplate = useCallback((title: string, brand: string, isMultiPage: boolean) => {
    // Create a Quiz directly using the new storage system
    const newQuiz = createQuizWithScreens(title, brand, isMultiPage);

    setTemplates(prev => [newQuiz, ...prev]);
    closeModalAndShowSuccess();
  }, []);

  /**
   * Creates a Quiz with screens from uploaded JSON data
   */
  const createQuizWithScreens = (title: string, brand: string, isMultiPage: boolean): Quiz => {
    try {
      // Create a new quiz
      const quiz = createQuiz(title, brand);

      // Get uploaded JSON data if available
      const uploadedJson = getUploadedJsonFromStorage();

      if (uploadedJson?.content) {
        // Detect questions and create screens
        const detectedQuestions = detectQuestionsFromJson(uploadedJson.content);

        if (detectedQuestions.length > 0 && isMultiPage) {
          // Update quiz with detected screens for multi-page quizzes
          quiz.layout.totalScreens = Math.max(1, detectedQuestions.length);

          // Create individual screen objects for each detected question
          quiz.screens = detectedQuestions.map(
            (question, index): ScreenTemplate => ({
              screenIndex: index,
              name: `Screen ${index + 1}`,
              containers: [],
              styles: { backgroundColor: '#ffffff' },
              active: index === 0, // First screen is active
              createdAt: quiz.createdAt,
              updatedAt: Date.now(),
              layoutSource: index === 0 ? null : 0, // Screen 1 is master, others inherit from it
              isCustomLayout: index === 0, // Screen 1 is custom, others are shared
              questionDataPath: `questions[${index}]`,
            })
          );

          console.log(
            `[Quiz Creation] Created multi-page quiz "${quiz.name}" with ${detectedQuestions.length} screens`
          );
        } else if (detectedQuestions.length > 0) {
          // For single-page quizzes, still log the detected questions
          console.log(
            `[Quiz Creation] Created single-page quiz "${quiz.name}" with ${detectedQuestions.length} questions detected`
          );
        }
      }

      // Ensure we have at least one screen
      if (quiz.screens.length === 0) {
        quiz.screens = [
          {
            screenIndex: 0,
            name: 'Screen 1',
            containers: [],
            styles: { backgroundColor: '#ffffff' },
            active: true,
            createdAt: quiz.createdAt,
            updatedAt: Date.now(),
            layoutSource: null,
            isCustomLayout: true,
            questionDataPath: 'questions[0]',
          },
        ];
      }

      // Save the quiz
      saveQuiz(quiz);
      console.log(`[Quiz Creation] Saved quiz "${quiz.name}" to quizyg_quizzes storage`);

      return quiz;
    } catch (error) {
      console.error('[Quiz Creation] Error creating quiz with screens:', error);
      throw error;
    }
  };

  /**
   * Detects questions from uploaded JSON data
   */
  const detectQuestionsFromJson = (jsonData: unknown): Array<{ index: number; data: unknown }> => {
    const questions: Array<{ index: number; data: unknown }> = [];

    try {
      // Check if data has a questions array
      if (typeof jsonData === 'object' && jsonData !== null && 'questions' in jsonData) {
        const questionsArray = (jsonData as { questions: unknown[] }).questions;

        if (Array.isArray(questionsArray)) {
          questionsArray.forEach((item, index) => {
            // Check if item looks like a question object
            if (typeof item === 'object' && item !== null) {
              const obj = item as Record<string, unknown>;
              const isQuestionObject = 'type' in obj && ('question' in obj || 'title' in obj);

              if (isQuestionObject) {
                questions.push({ index, data: item });
              }
            }
          });
        }
      }
    } catch (error) {
      console.error('[Question Detection] Error detecting questions:', error);
    }

    return questions;
  };

  /**
   * Closes the modal and shows success message
   */
  const closeModalAndShowSuccess = useCallback(() => {
    setShowAddTemplateModal(false);
    showSuccessMessage();
  }, [showSuccessMessage]);

  /**
   * Handles template card click and navigation to editor
   */
  const handleCardClick = useCallback(
    async (template: Quiz) => {
      // Show loading state immediately when card is clicked
      setIsLoading(true);
      setLoadingStage(0);
      storeSelectedQuiz(template);

      // Run staged loading for editor navigation
      await handleStagedLoading(editorStages, () => {
        navigate(NAVIGATION_PATH_EDITOR);
      });
    },
    [navigate]
  );

  /**
   * Stores the selected template in session storage
   */
  const storeSelectedQuiz = (quiz: Quiz): void => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(SESSION_STORAGE_SELECTED_TEMPLATE, JSON.stringify(quiz));
    }
  };

  /**
   * Filters templates based on search query
   */
  const filteredTemplates = useMemo(() => {
    if (!searchQuery.trim()) return templates;
    return filterTemplatesByQuery(templates, searchQuery);
  }, [templates, searchQuery]);

  /**
   * Filters templates array by search query across multiple fields
   */
  const filterTemplatesByQuery = (templates: Quiz[], query: string): Quiz[] => {
    const normalizedQuery = query.toLowerCase().trim();
    return templates.filter(template => templateMatchesQuery(template, normalizedQuery));
  };

  /**
   * Checks if a template matches the search query
   */
  const templateMatchesQuery = (template: Quiz, query: string): boolean => {
    const titleMatch = template.name.toLowerCase().includes(query);
    const brandMatch = template.brand.toLowerCase().includes(query);
    const dateMatch = formatDate(new Date(template.createdAt).toISOString())
      .toLowerCase()
      .includes(query);
    return titleMatch || brandMatch || dateMatch;
  };

  /**
   * Handles search button click
   */
  const handleSearch = useCallback(() => {
    // Search is handled automatically by filteredTemplates memo
    // This function exists for explicit search button functionality
  }, []);

  /**
   * Clears search query
   */
  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  /**
   * Handles keyboard events for template cards
   */
  const handleCardKeyDown = useCallback(
    (e: React.KeyboardEvent, template: Quiz) => {
      if (e.key === KEYBOARD_EVENT_ENTER || e.key === KEYBOARD_EVENT_SPACE) {
        e.preventDefault();
        handleCardClick(template);
      }
    },
    [handleCardClick]
  );

  // Show loading screen while templates are being loaded
  if (isLoading) {
    return (
      <div className={PAGE_CSS_CLASS}>
        <div className={WRAP_CSS_CLASS}>
          <LoadingSpinner
            size='large'
            message={loadingMessage}
            centered
            currentStage={loadingStage}
            totalStages={
              loadingMessage.includes('editor') ? editorStages.length : dashboardStages.length
            }
            showProgress={true}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={PAGE_CSS_CLASS}>
      <div className={WRAP_CSS_CLASS}>
        {/* Header Row */}
        <div className={HEADER_ROW_CSS_CLASS}>
          <h1 className={TITLE_CSS_CLASS}>{PAGE_TITLE_DASHBOARD}</h1>
          <div className={ACTIONS_CSS_CLASS}>
            <Button onClick={handleAddTemplateClick} disabled={isUploading}>
              {CREATE_QUIZ_BUTTON_TEXT_DASHBOARD}
            </Button>
            <Button onClick={handleUploadClick} disabled={isUploading}>
              {isUploading ? UPLOADING_BUTTON_TEXT : UPLOAD_JSON_BUTTON_TEXT}
            </Button>
          </div>
        </div>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type={FILE_INPUT_TYPE}
          accept={FILE_INPUT_ACCEPT_JSON}
          onChange={handleFileInputChange}
          style={{ display: DISPLAY_NONE_STYLE }}
        />

        {/* Error Banner */}
        {error && (
          <Banner
            tone={BANNER_TONE_CRITICAL}
            title={BANNER_TITLE_UPLOAD_ERROR}
            onDismiss={clearError}
          >
            <p>{error}</p>
          </Banner>
        )}

        {/* Success Popup */}
        {showSuccessPopup && (
          <div className={SUCCESS_POPUP_CSS_CLASS}>
            <div className={CHECKMARK_CIRCLE_CSS_CLASS}>
              <svg viewBox={SVG_VIEWBOX_CHECKMARK} fill={SVG_FILL_NONE}>
                <path
                  d={SVG_PATH_CHECKMARK}
                  stroke={SVG_STROKE_CURRENT_COLOR}
                  strokeLinecap={SVG_STROKE_LINECAP_ROUND}
                  strokeLinejoin={SVG_STROKE_LINEJOIN_ROUND}
                />
              </svg>
            </div>
            <span className={POPUP_TEXT_CSS_CLASS}>{TEMPLATE_CREATED_MESSAGE}</span>
          </div>
        )}

        {/* Add Template Modal */}
        {showAddTemplateModal && (
          <AddTemplateModal
            onCreateTemplate={handleCreateTemplate}
            onClose={() => setShowAddTemplateModal(false)}
          />
        )}

        {/* Search Row */}
        <div className={SEARCH_ROW_CSS_CLASS}>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder={SEARCH_PLACEHOLDER_TEXT}
            onSearch={handleSearch}
            onClear={handleClearSearch}
            searchDisabled={!searchQuery.trim()}
          />
        </div>

        {/* Templates Grid */}
        <div className={GRID_CSS_CLASS}>
          {filteredTemplates.length > 0 ? (
            filteredTemplates.map(template => (
              <Card key={template.id}>
                <div
                  className={TEMPLATE_CARD_CSS_CLASS}
                  onClick={() => handleCardClick(template)}
                  role={ROLE_BUTTON}
                  tabIndex={TAB_INDEX_FOCUSABLE}
                  onKeyDown={e => handleCardKeyDown(e, template)}
                >
                  <div className={CARD_HEADER_CSS_CLASS}>
                    <Icon source={ICON_FILE_TEXT} />
                    {template.name}
                  </div>
                  <div className={CARD_BODY_CSS_CLASS}>
                    <div className={PILL_CSS_CLASS}>
                      <Icon source={ICON_CALENDAR} />
                      <span>
                        {CREATED_LABEL_PREFIX}
                        {formatDate(new Date(template.createdAt).toISOString())}
                      </span>
                    </div>
                    <div className={PILL_CSS_CLASS}>
                      <Icon source={ICON_TAG} />
                      <span>
                        {BRAND_LABEL_PREFIX}
                        <strong>{template.brand}</strong>
                      </span>
                    </div>
                    {template.screens.length > 0 && (
                      <div className={PILL_CSS_CLASS}>
                        <Icon source={ICON_LAYOUT} />
                        <span>
                          {CONTAINERS_LABEL_PREFIX}
                          <strong>{template.screens.length}</strong>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <div className={EMPTY_STATE_CSS_CLASS}>
              <div className={EMPTY_STATE_CONTENT_CSS_CLASS}>
                <Icon source={ICON_FILE_TEXT} />
                <h3>{EMPTY_STATE_TITLE}</h3>
                <p>{EMPTY_STATE_DESCRIPTION}</p>
                <Button onClick={handleAddTemplateClick}>
                  {CREATE_QUIZ_BUTTON_TEXT_DASHBOARD}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
