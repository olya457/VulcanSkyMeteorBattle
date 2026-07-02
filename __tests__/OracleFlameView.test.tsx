import React from 'react';
import {Text} from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import {OracleFlameView} from '../src/vulcanScenes/OracleFlameView';
import {defaultEmberState} from '../src/emberVault/emberState';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

function pressTestId(root: ReactTestRenderer.ReactTestInstance, testID: string) {
  const button = root.findByProps({testID});

  ReactTestRenderer.act(() => {
    button.props.onPress();
  });
}

function hasText(root: ReactTestRenderer.ReactTestInstance, value: string) {
  return root.findAllByType(Text).some(node => node.props.children === value);
}

test('uses custom oracle keyboard for question input', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer | undefined;

  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(
      <OracleFlameView
        state={defaultEmberState}
        updateState={jest.fn()}
        onOpenTab={jest.fn()}
      />,
    );
  });

  if (!renderer) {
    throw new Error('Oracle screen was not rendered');
  }

  expect(() => renderer?.root.findByProps({testID: 'oracle-key-H'})).toThrow();

  pressTestId(renderer.root, 'oracle-question-input');
  pressTestId(renderer.root, 'oracle-key-H');
  pressTestId(renderer.root, 'oracle-key-I');

  expect(hasText(renderer.root, 'HI')).toBe(true);

  pressTestId(renderer.root, 'oracle-key-delete');

  expect(hasText(renderer.root, 'H')).toBe(true);

  pressTestId(renderer.root, 'oracle-key-done');

  expect(() => renderer?.root.findByProps({testID: 'oracle-key-H'})).toThrow();

  ReactTestRenderer.act(() => {
    renderer?.unmount();
  });
});
