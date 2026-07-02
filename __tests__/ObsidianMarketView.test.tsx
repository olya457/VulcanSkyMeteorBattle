import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import {ObsidianMarketView} from '../src/vulcanScenes/ObsidianMarketView';
import {AmmoKey, defaultEmberState, EmberState} from '../src/emberVault/emberState';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

function pressTestId(root: ReactTestRenderer.ReactTestInstance, testID: string) {
  const button = root.findByProps({testID});

  ReactTestRenderer.act(() => {
    button.props.onPress();
  });
}

const cases: {
  key: AmmoKey;
  nextPresses: number;
  expectedAmount: number;
  expectedCost: number;
}[] = [
  {key: 'gold', nextPresses: 0, expectedAmount: 10, expectedCost: 1},
  {key: 'obsidian', nextPresses: 1, expectedAmount: 5, expectedCost: 5},
  {key: 'chaos', nextPresses: 2, expectedAmount: 1, expectedCost: 9},
];

test.each(cases)(
  'credits $key ammunition after exchange',
  async ({key, nextPresses, expectedAmount, expectedCost}) => {
    const state: EmberState = {
      ...defaultEmberState,
      resources: {
        ...defaultEmberState.resources,
        magma: 100,
      },
      ammo: {
        gold: 0,
        obsidian: 0,
        chaos: 0,
      },
    };
    const updateState = jest.fn();
    let renderer: ReactTestRenderer.ReactTestRenderer | undefined;

    await ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <ObsidianMarketView state={state} updateState={updateState} onOpenTab={jest.fn()} />,
      );
    });

    if (!renderer) {
      throw new Error('Market screen was not rendered');
    }

    for (let index = 0; index < nextPresses; index += 1) {
      pressTestId(renderer.root, 'ammo-next');
    }

    pressTestId(renderer.root, 'ammo-increase');
    pressTestId(renderer.root, 'ammo-exchange');

    expect(updateState).toHaveBeenCalledTimes(1);

    const updater = updateState.mock.calls[0][0] as (current: EmberState) => EmberState;
    const next = updater(state);

    expect(next.ammo[key]).toBe(expectedAmount);
    expect(next.resources.magma).toBe(100 - expectedCost);

    ReactTestRenderer.act(() => {
      renderer?.unmount();
    });
  },
);
