import burgerConstructorReducer, {
  addIngredient,
  removeIngredient,
  moveIngredient,
  resetConstructor,
} from '../../constructorSlice';

import type { TConstructorIngredient } from '@utils-types';

describe('Тестирование редьюсера burgerConstructorSlice', () => {
  const mockIngredient: TConstructorIngredient = {
    _id: '643d69a513f7700027a1d977',
    id: '643d69a513f7700027a1d977',
    name: 'Булкa',
    type: 'bun',
    proteins: 80,
    fat: 24,
    carbohydrates: 53,
    calories: 420,
    price: 1255,
    image: '',
    image_mobile: '',
    image_large: '',
  };

  const mockFilling: TConstructorIngredient = {
    _id: '643d69a513f7700027a1d978',
    id: '643d69a513f7700027a1d978',
    name: 'Начинка',
    type: 'main',
    proteins: 10,
    fat: 5,
    carbohydrates: 20,
    calories: 100,
    price: 200,
    image: '',
    image_mobile: '',
    image_large: '',
  };

  describe('Тестирование начального состояния', () => {
    it('должен вернуть начальное состояние при неизвестном экшене', () => {
      const initialState = undefined;
      const action = { type: 'UNKNOWN' };
      const result = burgerConstructorReducer(initialState, action);

      expect(result).toEqual({
        bun: null,
        ingredients: [],
      });
    });
  });

  describe('Тестирование простых экшенов', () => {
    it('должен добавить булку', () => {
      const initialState = {
        bun: null,
        ingredients: [],
      };
      const action = addIngredient(mockIngredient);
      const result = burgerConstructorReducer(initialState, action);

      expect(result.bun).toEqual(mockIngredient);
    });

    it('должен добавить ингредиент в массив', () => {
      const initialState = {
        bun: null,
        ingredients: [],
      };
      const action = addIngredient(mockFilling);
      const result = burgerConstructorReducer(initialState, action);

      expect(result.ingredients).toContainEqual(mockFilling);
    });

    it('должен удалить ингредиент по id', () => {
      const fillingA = { ...mockFilling, id: 'filling-a' };
      const fillingB = { ...mockFilling, id: 'filling-b' };

      const initialState = {
        bun: null,
        ingredients: [fillingA, fillingB],
      };

      const action = removeIngredient(fillingA.id);
      const result = burgerConstructorReducer(initialState, action);

      expect(result.ingredients).toHaveLength(1);
      expect(result.ingredients).not.toContainEqual(fillingA);
      expect(result.ingredients[0]).toEqual(fillingB);
    });

    it('должен переместить ингредиент', () => {
      const filling2 = { ...mockFilling, id: 'id-2', _id: 'id-2' };
      const filling3 = { ...mockFilling, id: 'id-3', _id: 'id-3' };
      const initialState = {
        bun: null,
        ingredients: [mockFilling, filling2, filling3],
      };
      const action = moveIngredient({ from: 0, to: 2 });
      const result = burgerConstructorReducer(initialState, action);

      expect(result.ingredients).toEqual([filling2, filling3, mockFilling]);
    });

    it('должен сбросить конструктор', () => {
      const initialState = {
        bun: mockIngredient,
        ingredients: [mockFilling],
      };
      const action = resetConstructor();
      const result = burgerConstructorReducer(initialState, action);

      expect(result.bun).toBeNull();
      expect(result.ingredients).toEqual([]);
    });
  });
});
