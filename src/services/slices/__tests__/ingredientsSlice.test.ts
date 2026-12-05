import ingredientsReducer, { fetchIngredients } from '../../ingredientsSlice';

import type { TIngredient } from '@utils-types';

describe('Тестирование редьюсера ingredientsSlice', () => {
  const mockIngredients: TIngredient[] = [
    {
      _id: '643d69a513f7700027a1d977',
      name: 'Булка',
      type: 'bun',
      proteins: 80,
      fat: 24,
      carbohydrates: 53,
      calories: 420,
      price: 1255,
      image: '',
      image_mobile: '',
      image_large: '',
    },
  ];

  describe('Тестирование начального состояния', () => {
    it('должен вернуть начальное состояние при неизвестном экшене', () => {
      const initialState = undefined;
      const action = { type: 'UNKNOWN' };
      const result = ingredientsReducer(initialState, action);

      expect(result).toEqual({
        ingredients: [],
        isLoading: false,
        error: null,
      });
    });
  });

  describe('Тестирование асинхронных экшенов fetchIngredients', () => {
    it('должен установить isLoading в true при pending', () => {
      const initialState = {
        ingredients: [],
        isLoading: false,
        error: null,
      };
      const action = { type: fetchIngredients.pending.type };
      const result = ingredientsReducer(initialState, action);

      expect(result.isLoading).toBe(true);
      expect(result.error).toBeNull();
    });

    it('должен установить ингредиенты при fulfilled', () => {
      const initialState = {
        ingredients: [],
        isLoading: true,
        error: null,
      };
      const action = {
        type: fetchIngredients.fulfilled.type,
        payload: mockIngredients,
      };
      const result = ingredientsReducer(initialState, action);

      expect(result.ingredients).toEqual(mockIngredients);
      expect(result.isLoading).toBe(false);
      expect(result.error).toBeNull();
    });

    it('должен установить ошибку при rejected', () => {
      const initialState = {
        ingredients: [],
        isLoading: true,
        error: null,
      };
      const action = {
        type: fetchIngredients.rejected.type,
        error: { message: 'Ошибка загрузки' },
      };
      const result = ingredientsReducer(initialState, action);

      expect(result.isLoading).toBe(false);
      expect(result.error).toEqual({ message: 'Ошибка загрузки' });
    });
  });
});
