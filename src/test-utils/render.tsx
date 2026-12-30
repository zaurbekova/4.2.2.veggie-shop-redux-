import { render as testingLibraryRender } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../store/productsSlice';
import type { ReactNode } from 'react';

export function render(ui: ReactNode) {
  const store = configureStore({
    reducer: { products: productsReducer },
  });

  return testingLibraryRender(<>{ui}</>, {
    wrapper: ({ children }: { children: ReactNode }) => (
      <Provider store={store}>
        <MantineProvider env="test">{children}</MantineProvider>
      </Provider>
    ),
  });
}