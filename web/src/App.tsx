import { createResource, createSignal, type Component } from 'solid-js';
import init, { convert } from 'fortran-currency-converter'

const App: Component = () => {

  const [rate, setRate] = createSignal<number>(1.5);
  const [value, setValue] = createSignal<number>(100);

  const [result] = createResource(
    () => ({ value: value(), rate: rate() }),
    async ({ value, rate }) => {
      await init();
      return convert(value, rate);
    }
  );

  return (
    <div class="max-w-md mx-auto p-6">
      <h1 class="text-3xl font-bold text-center mb-8">Currency Converter</h1>
      
      <form class="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label class="block text-sm font-medium mb-1" for="value">
            Amount
          </label>
          <input
            id="value"
            type="number"
            step="0.01"
            value={value()}
            onInput={(e) => setValue(parseFloat(e.currentTarget.value) || 0)}
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label class="block text-sm font-medium mb-1" for="rate">
            Exchange Rate
          </label>
          <input
            id="rate"
            type="number"
            step="0.0001"
            value={rate()}
            onInput={(e) => setRate(parseFloat(e.currentTarget.value) || 0)}
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </form>

      <div class="mt-6 p-4 bg-gray-100 rounded-md text-center">
        <p class="text-sm text-gray-600">Result</p>
        <p class="text-2xl font-bold">
          {result.loading && 'Loading...'}
          {result.error && `Error: ${result.error}`}
          {!result.loading && !result.error && result()?.toFixed(2)}
        </p>
      </div>
    </div>
  );
};

export default App;
