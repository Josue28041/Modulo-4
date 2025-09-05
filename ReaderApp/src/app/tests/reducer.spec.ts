import { listReducer, initialState, addItem } from '../store/reducer';

describe('ListReducer', () => {
  it('debe agregar un item al array', () => {
    const state = listReducer(initialState, addItem("nuevo"));
    expect(state.items.length).toBe(1);
    expect(state.items[0]).toBe("nuevo");
  });
});