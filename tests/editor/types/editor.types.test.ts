/**
 * Tests for editor types
 * Tests TypeScript interfaces and type definitions
 */

import { describe, expect, it } from 'vitest';
import {
  DEFAULT_CONTAINER_HEIGHT,
  DEFAULT_CONTAINER_WIDTH,
  PIXEL_UNIT,
} from '../../../app/editor-template/constants/container.constants';
import {
  QUIZ_CONTAINER_ANSWER,
  QUIZ_CONTAINER_NAVIGATION,
  QUIZ_CONTAINER_QUESTION,
  QUIZ_CONTAINER_RESULT,
  type EditorProps,
  type EditorState,
  type QuizContainer,
  type QuizContainerType,
} from '../../../app/editor-template/types/editor.types';
import {
  FUNCTION_TYPE_STRING,
  SAMPLE_CONTAINER_ID,
  SAMPLE_CONTAINER_ID_1,
  SAMPLE_OPTIONS_ARRAY,
  SAMPLE_QUESTION_TEXT,
  TEST_POSITION_100,
  TEST_POSITION_200,
} from '../constants/test.constants';

describe('Editor Types', () => {
  describe('QuizContainer interface', () => {
    it('should allow valid container types', () => {
      const validTypes = [
        QUIZ_CONTAINER_QUESTION,
        QUIZ_CONTAINER_ANSWER,
        QUIZ_CONTAINER_RESULT,
        QUIZ_CONTAINER_NAVIGATION,
      ];

      validTypes.forEach(type => {
        const container: QuizContainer = {
          id: SAMPLE_CONTAINER_ID,
          type: type as QuizContainerType,
          position: { x: 0, y: 0 },
          size: {
            width: DEFAULT_CONTAINER_WIDTH,
            height: DEFAULT_CONTAINER_HEIGHT,
            widthUnit: PIXEL_UNIT,
            heightUnit: PIXEL_UNIT,
          },
          properties: {},
        };

        expect(container.type).toBe(type);
        expect(container.id).toBe(SAMPLE_CONTAINER_ID);
        expect(container.position).toEqual({ x: 0, y: 0 });
        expect(container.properties).toEqual({});
      });
    });

    it('should allow custom properties', () => {
      const container: QuizContainer = {
        id: SAMPLE_CONTAINER_ID,
        type: QUIZ_CONTAINER_QUESTION as QuizContainerType,
        position: { x: TEST_POSITION_100, y: TEST_POSITION_200 },
        size: {
          width: DEFAULT_CONTAINER_WIDTH,
          height: DEFAULT_CONTAINER_HEIGHT,
          widthUnit: PIXEL_UNIT,
          heightUnit: PIXEL_UNIT,
        },
        properties: {
          text: SAMPLE_QUESTION_TEXT,
          options: SAMPLE_OPTIONS_ARRAY,
          required: true,
        },
      };

      expect(container.properties.text).toBe(SAMPLE_QUESTION_TEXT);
      expect(container.properties.options).toEqual(SAMPLE_OPTIONS_ARRAY);
      expect(container.properties.required).toBe(true);
    });
  });

  describe('EditorState interface', () => {
    it('should allow empty state', () => {
      const state: EditorState = {
        containers: [],
        selectedContainerId: null,
        isDragging: false,
      };

      expect(state.containers).toEqual([]);
      expect(state.selectedContainerId).toBeNull();
      expect(state.isDragging).toBe(false);
    });

    it('should allow populated state', () => {
      const state: EditorState = {
        containers: [
          {
            id: SAMPLE_CONTAINER_ID_1,
            type: QUIZ_CONTAINER_QUESTION as QuizContainerType,
            position: { x: 0, y: 0 },
            size: {
              width: DEFAULT_CONTAINER_WIDTH,
              height: DEFAULT_CONTAINER_HEIGHT,
              widthUnit: PIXEL_UNIT,
              heightUnit: PIXEL_UNIT,
            },
            properties: {},
          },
        ],
        selectedContainerId: SAMPLE_CONTAINER_ID_1,
        isDragging: true,
      };

      expect(state.containers).toHaveLength(1);
      expect(state.selectedContainerId).toBe(SAMPLE_CONTAINER_ID_1);
      expect(state.isDragging).toBe(true);
    });
  });

  describe('EditorProps interface', () => {
    it('should allow optional props', () => {
      const props: EditorProps = {};

      expect(props).toEqual({});
    });

    it('should allow all props', () => {
      const props: EditorProps = {
        quizId: 'quiz-123',
        onSave: () => {},
      };

      expect(props.quizId).toBe('quiz-123');
      expect(typeof props.onSave).toBe(FUNCTION_TYPE_STRING);
    });
  });
});
