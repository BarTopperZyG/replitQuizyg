import { useEffect, useState } from 'react';
import { JsonRenderer, Text } from '~/components';
import { getUploadedJsonFromStorage } from '../../../../utils/localStorage.utils';
import { HtmlElement, TextVariant } from '../../../core/constants/editor-core.constants';
import { useFieldAssignment } from '../../../core/contexts/FieldAssignmentContext';
import { useFieldRenderer } from '../hooks';
import styles from '../styles/PageAwareJsonViewer.module.scss';

/**
 * Interface for a screen-aware JSON structure
 *
 * Terminology:
 * - Quiz: Full product with screen group + functionality
 * - Screen Group: Array of screens (questions array) with navigation rules
 * - Screen: Individual rendered question + design + template
 * - Question: JSON data (questions[i])
 */
interface ScreenGroupJsonData {
  /** Array of screens (questions) in the screen group */
  questions: Record<string, unknown>[];
  /** Other quiz-level data */
  [key: string]: unknown;
}

/**
 * Screen-aware JSON viewer component with collapsible screens
 *
 * Displays JSON with a "questions" array (screen group) as collapsible sections.
 * Each screen can be expanded/collapsed independently. Fields are automatically
 * transformed to use screen-specific paths like "questions[0].title", "questions[1].title", etc.
 *
 * Terminology:
 * - Screen Group: The questions array containing multiple screens
 * - Screen: Individual questions[i] with its own question data, template, and design
 *
 * @component
 * @returns {JSX.Element} Collapsible screen group viewer
 */
export function PageAwareJsonViewer() {
  const [uploadedJsonData, setUploadedJsonData] = useState<unknown>(null);
  const [isScreenGroupAware, setIsScreenGroupAware] = useState(false);
  const { currentQuestionIndex, totalQuestions } = useFieldAssignment();

  // Use shared field renderer hook - prevents duplication
  const handleFieldRender = useFieldRenderer();

  useEffect(() => {
    const uploadedFile = getUploadedJsonFromStorage();
    if (uploadedFile) {
      setUploadedJsonData(uploadedFile.content);

      // Check if this is screen-group-aware JSON (has questions array representing screens)
      if (isScreenGroupJson(uploadedFile.content)) {
        setIsScreenGroupAware(true);
        // Note: Not setting totalQuestions to avoid navigation state changes
      } else {
        setIsScreenGroupAware(false);
        // Note: Not setting totalQuestions to avoid navigation state changes
      }
    }
    // Note: Not setting totalQuestions to avoid navigation state changes
  }, [totalQuestions]);

  /**
   * Checks if the JSON data contains a screen group (questions array)
   */
  const isScreenGroupJson = (data: unknown): data is ScreenGroupJsonData => {
    return (
      typeof data === 'object' &&
      data !== null &&
      'questions' in data &&
      Array.isArray((data as ScreenGroupJsonData).questions) &&
      (data as ScreenGroupJsonData).questions.length > 0
    );
  };

  if (!isScreenGroupAware || !uploadedJsonData) {
    return (
      <div className={styles.regularJsonViewer}>
        <JsonRenderer
          title='Uploaded JSON Data'
          data={uploadedJsonData || {}}
          mode='interactive'
          onFieldRender={handleFieldRender}
        />
      </div>
    );
  }

  const screenGroupData = uploadedJsonData as ScreenGroupJsonData;
  const { questions, ...globalData } = screenGroupData;

  const currentScreenData = questions[currentQuestionIndex] || {};

  // Properties to exclude from individual field rendering since they're handled by the complete question object
  const QUESTION_FIELD_BLACKLIST = [
    'question', // Main question text - handled by the complete question object
    'type', // Question type - handled by the complete question object for routing
    'fields', // Fields array for MULTI_INPUT questions - handled internally by MultiInputQuestionRenderer
    // Add more properties here if needed in the future
  ];

  return (
    <div className={styles.screenGroupViewer}>
      {Object.keys(globalData).length > 0 && (
        <div className={styles.globalFields}>
          <Text variant={TextVariant.HEADING_MD} as={HtmlElement.HEADING_4}>
            Quiz Settings
          </Text>
          <JsonRenderer
            title=''
            data={globalData}
            mode='interactive'
            onFieldRender={handleFieldRender}
          />
        </div>
      )}

      <div className={styles.currentScreenFields}>
        <Text variant={TextVariant.HEADING_MD} as={HtmlElement.HEADING_4}>
          Question {currentQuestionIndex + 1} Fields
        </Text>
        <Text variant={TextVariant.BODY_MD} as={HtmlElement.PARAGRAPH}>
          questions[{currentQuestionIndex}]
        </Text>
        <JsonRenderer
          title=''
          data={{
            // Include the complete question object for question input rendering
            [`questions[${currentQuestionIndex}]`]: currentScreenData,
            // Also include individual properties for field-specific rendering
            // Blacklist 'question' property since it's handled by the complete question object
            ...Object.fromEntries(
              Object.entries(currentScreenData)
                .filter(([key]) => !QUESTION_FIELD_BLACKLIST.includes(key)) // Filter out blacklisted properties
                .map(([key, value]) => [`questions[${currentQuestionIndex}].${key}`, value])
            ),
          }}
          mode='interactive'
          onFieldRender={handleFieldRender}
        />
      </div>
    </div>
  );
}
