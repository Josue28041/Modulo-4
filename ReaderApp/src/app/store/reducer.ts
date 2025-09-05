import { createReducer, on, createAction } from '@ngrx/store';

export const addItem = createAction('[List] Add Item', (item: string) => ({ item }));

export interface State { items: string[]; }
export const initialState: State = { items: [] };

export const listReducer = createReducer(
  initialState,
  on(addItem, (state, { item }) => ({ ...state, items: [...state.items, item] }))
);